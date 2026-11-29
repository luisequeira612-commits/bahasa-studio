import test from "node:test";
import assert from "node:assert/strict";
import { buildGitHubSnapshot } from "../scripts/autonomous-github-snapshot.mjs";

function response(data, link = null) {
  return {
    ok: true,
    headers: { get: (name) => name === "link" ? link : null },
    async json() { return data; }
  };
}

test("builds a read-only GitHub snapshot from repository, default branch, PRs and checks", async () => {
  const calls = [];
  const fetchImpl = async (url, options) => {
    calls.push({ url, options });
    if (url.endsWith("/repos/owner/repo")) return response({ default_branch: "main" });
    if (url.endsWith("/commits/main")) return response({ sha: "a".repeat(40) });
    if (url.includes("/pulls?")) return response([{
      number: 1045, title: "Autonomous Loop", state: "open", draft: true,
      head: { sha: "b".repeat(40) }, base: { ref: "main" },
      updated_at: "2026-11-29T12:00:00Z", html_url: "https://github.com/owner/repo/pull/1045"
    }], ""); 
    if (url.includes("/check-runs?")) return response({ check_runs: [{
      name: "typecheck", head_sha: "a".repeat(40), status: "completed",
      conclusion: "success", details_url: "https://github.com/owner/repo/actions"
    }]});
    throw new Error("Unexpected URL " + url);
  };
  const snapshot = await buildGitHubSnapshot({
    repository: "owner/repo", token: "test-token", fetchImpl
  });
  assert.equal(snapshot.repository, "owner/repo");
  assert.equal(snapshot.defaultBranch, "main");
  assert.equal(snapshot.headSha, "a".repeat(40));
  assert.equal(snapshot.openPullRequests[0].number, 1045);
  assert.equal(snapshot.openPullRequests[0].draft, true);
  assert.equal(snapshot.checks[0].conclusion, "success");
  assert.equal(calls.length, 4);
  for (const call of calls) {
    assert.equal(call.options.method, "GET");
    assert.equal(call.options.headers.authorization, "Bearer test-token");
    assert.equal(call.options.redirect, "error");
  }
});

test("rejects a GitHub branch head that differs from the workflow checkout", async () => {
  const fetchImpl = async (url) => {
    if (url.endsWith("/repos/owner/repo")) return response({ default_branch: "main" });
    if (url.endsWith("/commits/main")) return response({ sha: "a".repeat(40) });
    if (url.includes("/pulls?")) return response([]);
    if (url.includes("/check-runs?")) return response({ check_runs: [] });
    throw new Error("Unexpected URL " + url);
  };
  await assert.rejects(() => buildGitHubSnapshot({
    repository: "owner/repo", token: "x", expectedHeadSha: "b".repeat(40), fetchImpl
  }), /advanced after this workflow checkout/);
});

test("follows GitHub pagination for pull requests and checks", async () => {
  const calls = [];
  const fetchImpl = async (url) => {
    calls.push(url);
    if (url.endsWith("/repos/owner/repo")) return response({ default_branch: "main" });
    if (url.endsWith("/commits/main")) return response({ sha: "a".repeat(40) });
    if (url.includes("/pulls?")) {
      if (url.endsWith("page=2")) return response([{ number: 2 }]);
      return response([{ number: 1 }], '<https://api.github.com/repos/owner/repo/pulls?state=open&per_page=100&page=2>; rel="next"');
    }
    if (url.includes("/check-runs?")) return response({ check_runs: [] });
    throw new Error("Unexpected URL " + url);
  };
  const snapshot = await buildGitHubSnapshot({ repository: "owner/repo", token: "x", fetchImpl });
  assert.deepEqual(snapshot.openPullRequests.map((item) => item.number), [1, 2]);
  assert.ok(calls.some((url) => url.endsWith("page=2")));
});

test("rejects missing credentials, malformed repository and failed API responses", async () => {
  await assert.rejects(() => buildGitHubSnapshot({ repository: "owner/repo" }), /GITHUB_TOKEN is required/);
  await assert.rejects(() => buildGitHubSnapshot({ repository: "not-a-repo", token: "x" }), /owner\/repository/);
  await assert.rejects(() => buildGitHubSnapshot({
    repository: "owner/repo", token: "x",
    fetchImpl: async () => ({ ok: false, status: 403 })
  }), /HTTP 403/);
  await assert.rejects(() => buildGitHubSnapshot({
    repository: "owner/repo", token: "x", apiBaseUrl: "http://api.github.com",
    fetchImpl: async () => response({ default_branch: "main" })
  }), /HTTPS/);
  await assert.rejects(() => buildGitHubSnapshot({
    repository: "owner/repo", token: "x",
    fetchImpl: async (url) => {
      if (url.endsWith("/repos/owner/repo")) return response({ default_branch: "main" });
      if (url.endsWith("/commits/main")) return response({ sha: "a".repeat(40) });
      if (url.includes("/pulls?")) return response([], '<https://attacker.example/steal>; rel="next"');
      if (url.includes("/check-runs?")) return response({ check_runs: [] });
      throw new Error("Unexpected URL " + url);
    }
  }), /escaped the repository API scope/);
});
