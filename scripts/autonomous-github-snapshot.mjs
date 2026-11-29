#!/usr/bin/env node
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const ROOT = process.cwd();
const OUTPUT = resolve(ROOT, "artifacts/autonomous/github-snapshot.json");

function requireValue(value, label) {
  if (typeof value !== "string" || !value.trim()) throw new TypeError(label + " is required");
  return value.trim();
}

async function fetchJson(url, token, fetchImpl) {
  const response = await fetchImpl(url, {
    method: "GET",
    headers: {
      authorization: "Bearer " + token,
      accept: "application/vnd.github+json",
      "x-github-api-version": "2022-11-28"
    },
    redirect: "error"
  });
  if (!response.ok) throw new Error("GitHub read request failed with HTTP " + response.status);
  return { data: await response.json(), link: response.headers?.get?.("link") ?? null };
}

async function fetchAll(url, token, fetchImpl, field) {
  const values = [];
  let next = url;
  const initialUrl = new URL(url);
  const allowedPathPrefix = initialUrl.pathname.split("/").slice(0, 4).join("/") + "/";
  let pages = 0;
  while (next) {
    pages += 1;
    if (pages > 10) throw new RangeError("GitHub pagination exceeded 10 pages");
    const result = await fetchJson(next, token, fetchImpl);
    const pageValues = field === null ? result.data : result.data?.[field];
    if (!Array.isArray(pageValues)) {
      throw new TypeError(field === null
        ? "GitHub response must be an array"
        : "GitHub response is missing " + field);
    }
    values.push(...pageValues);
    const match = result.link?.match(/<([^>]+)>;\s*rel="next"/);
    if (match?.[1]) {
      const nextUrl = new URL(match[1]);
      if (nextUrl.origin !== initialUrl.origin || !nextUrl.pathname.startsWith(allowedPathPrefix)) {
        throw new Error("GitHub pagination link escaped the repository API scope");
      }
      next = nextUrl.toString();
    } else {
      next = null;
    }
  }
  return values;
}

export async function buildGitHubSnapshot({
  repository,
  token,
  apiBaseUrl = "https://api.github.com",
  expectedHeadSha = null,
  fetchImpl = globalThis.fetch
} = {}) {
  repository = requireValue(repository, "GITHUB_REPOSITORY");
  token = requireValue(token, "GITHUB_TOKEN");
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository)) {
    throw new TypeError("GITHUB_REPOSITORY must use owner/repository format");
  }
  if (typeof fetchImpl !== "function") throw new TypeError("A fetch implementation is required");
  const parsedApiBase = new URL(apiBaseUrl);
  if (parsedApiBase.protocol !== "https:") throw new TypeError("GitHub API base URL must use HTTPS");
  const base = parsedApiBase.toString().replace(/\/$/, "");
  const repoUrl = base + "/repos/" + repository;
  const repoResult = await fetchJson(repoUrl, token, fetchImpl);
  const defaultBranch = requireValue(repoResult.data.default_branch, "default branch");
  const branchResult = await fetchJson(
    repoUrl + "/commits/" + encodeURIComponent(defaultBranch), token, fetchImpl
  );
  const headSha = requireValue(branchResult.data.sha, "default branch SHA");
  if (!/^[a-f0-9]{40}$/i.test(headSha)) throw new TypeError("GitHub returned an invalid default branch SHA");
  if (expectedHeadSha !== null) {
    if (typeof expectedHeadSha !== "string" || !/^[a-f0-9]{40}$/i.test(expectedHeadSha)) {
      throw new TypeError("expectedHeadSha must be a 40-character Git SHA");
    }
    if (headSha.toLowerCase() !== expectedHeadSha.toLowerCase()) {
      throw new Error("GitHub default branch advanced after this workflow checkout; rerun to capture a consistent snapshot");
    }
  }

  const [pullRequests, checks] = await Promise.all([
    fetchAll(repoUrl + "/pulls?state=open&per_page=100", token, fetchImpl, null),
    fetchAll(repoUrl + "/commits/" + headSha + "/check-runs?per_page=100", token, fetchImpl, "check_runs")
  ]);

  return {
    schemaVersion: 1,
    repository,
    defaultBranch,
    headSha,
    capturedAt: new Date().toISOString(),
    openPullRequests: pullRequests.map((item) => ({
      number: item.number,
      title: item.title,
      state: item.state,
      draft: item.draft === true,
      headSha: item.head?.sha ?? null,
      baseRef: item.base?.ref ?? null,
      updatedAt: item.updated_at ?? null,
      url: item.html_url ?? null
    })),
    checks: checks.map((item) => ({
      name: item.name,
      headSha: item.head_sha ?? null,
      status: item.status,
      conclusion: item.conclusion ?? null,
      detailsUrl: item.details_url ?? null
    }))
  };
}

async function main() {
  const snapshot = await buildGitHubSnapshot({
    repository: process.env.GITHUB_REPOSITORY,
    token: process.env.GITHUB_TOKEN,
    apiBaseUrl: process.env.GITHUB_API_URL ?? "https://api.github.com",
    expectedHeadSha: process.env.GITHUB_SHA ?? null
  });
  await mkdir(resolve(ROOT, "artifacts/autonomous"), { recursive: true });
  await writeFile(OUTPUT, JSON.stringify(snapshot, null, 2) + "\n", "utf8");
  process.stdout.write(JSON.stringify({
    repository: snapshot.repository,
    defaultBranch: snapshot.defaultBranch,
    headSha: snapshot.headSha,
    openPullRequests: snapshot.openPullRequests.length,
    checks: snapshot.checks.length,
    output: "artifacts/autonomous/github-snapshot.json",
    access: "read_only"
  }) + "\n");
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname)) {
  main().catch((error) => {
    process.stderr.write(error.message + "\n");
    process.exitCode = 1;
  });
}
