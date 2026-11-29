import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { basename, resolve } from "node:path";

export const PROJECT_MEMORY_SOURCES = Object.freeze([
  "AGENTS.md",
  "SKILL.md",
  "MEMORY.md",
  "docs/WORK_STATE.md",
  "docs/AUTONOMOUS_SYSTEM.md",
  "README.md",
  "language-manager.js",
  "package.json"
]);

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

function evidenceFor(path, sources, locator) {
  const source = sources.find((item) => item.path === path);
  return source ? [{ path, sha256: source.sha256, locator }] : [];
}

function parseLanguageCatalog(source) {
  const starts = [...source.matchAll(/^\s{8}((?:'[^']+'|[A-Za-z][\w-]*)):\s*Object\.freeze\(\{/gm)];
  const languages = [];
  for (let index = 0; index < starts.length; index += 1) {
    const current = starts[index];
    const end = starts[index + 1]?.index ?? source.length;
    const body = source.slice(current.index, end);
    const available = body.match(/\bavailable:\s*(true|false)\b/);
    if (!available) continue;
    const code = current[1].replace(/^['"]|['"]$/g, "");
    languages.push({ code, available: available[1] === "true" });
  }
  if (!languages.length) throw new Error("Could not parse LanguageManager language availability");
  return languages;
}

function parseLanguageQueue(source) {
  const heading = source.indexOf("La secuencia obligatoria es:");
  if (heading < 0) return [];
  const tail = source.slice(heading).split(/\n\s*\n/, 1)[0];
  return [...tail.matchAll(/\x60([^\x60]+)\x60/g)].map((match) => match[1]);
}

function validateGithubSnapshot(snapshot) {
  if (!snapshot || typeof snapshot !== "object" || Array.isArray(snapshot)) {
    throw new TypeError("GitHub snapshot must be an object");
  }
  if (snapshot.schemaVersion !== 1) throw new TypeError("GitHub snapshot schemaVersion must be 1");
  if (typeof snapshot.repository !== "string" || !snapshot.repository.trim()) {
    throw new TypeError("GitHub snapshot repository is required");
  }
  if (typeof snapshot.defaultBranch !== "string" || !snapshot.defaultBranch.trim()) {
    throw new TypeError("GitHub snapshot defaultBranch is required");
  }
  if (typeof snapshot.headSha !== "string" || !/^[a-f0-9]{40}$/i.test(snapshot.headSha)) {
    throw new TypeError("GitHub snapshot headSha must be a 40-character SHA");
  }
  for (const key of ["openPullRequests", "checks"]) {
    if (snapshot[key] !== undefined && !Array.isArray(snapshot[key])) {
      throw new TypeError("GitHub snapshot " + key + " must be an array");
    }
  }
  return snapshot;
}

export async function buildProjectMemory({
  root,
  branch = null,
  commitSha = null,
  capturedAt = new Date().toISOString(),
  githubSnapshot = null
}) {
  if (typeof root !== "string" || !root.trim()) throw new TypeError("root is required");
  if (Number.isNaN(Date.parse(capturedAt))) throw new TypeError("capturedAt must be a valid date");
  if (commitSha !== null && !/^[a-f0-9]{7,40}$/i.test(commitSha)) {
    throw new TypeError("commitSha must be a hexadecimal Git SHA");
  }

  const sources = [];
  const missingSources = [];
  const contents = new Map();
  for (const path of PROJECT_MEMORY_SOURCES) {
    try {
      const buffer = await readFile(resolve(root, path));
      contents.set(path, buffer.toString("utf8"));
      sources.push({
        path,
        sha256: sha256(buffer),
        bytes: buffer.byteLength,
        status: "read"
      });
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
      missingSources.push(path);
      sources.push({ path, sha256: null, bytes: null, status: "missing" });
    }
  }

  const required = (path) => {
    if (!contents.has(path)) throw new Error("Required project memory source is missing: " + path);
    return contents.get(path);
  };
  const languageSource = required("language-manager.js");
  const agentSource = required("AGENTS.md");
  const languages = parseLanguageCatalog(languageSource);
  const queue = parseLanguageQueue(agentSource);
  const availableLanguages = languages.filter((item) => item.available).map((item) => item.code);
  const catalogLanguages = languages.map((item) => item.code);
  const constraints = {
    zeroCost: /Gratuita, local, sin cuentas, sin backend, sin costos/i.test(agentSource),
    offline: /Debe funcionar offline/i.test(agentSource),
    noExternalAiInsideApp: /Sin agentes de IA externos dentro de la app por ahora/i.test(agentSource)
  };

  let github = { status: "not_provided", provenance: null, snapshot: null };
  const conflicts = [];
  if (githubSnapshot !== null) {
    const validated = validateGithubSnapshot(githubSnapshot);
    github = {
      status: "provided_unverified",
      provenance: "caller_supplied_json_not_cryptographically_verified",
      snapshot: validated
    };
    if (branch === validated.defaultBranch && commitSha &&
        commitSha.toLowerCase() !== validated.headSha.toLowerCase()) {
      conflicts.push({
        severity: "warning",
        code: "default_branch_sha_mismatch",
        message: "The supplied GitHub snapshot headSha differs from the supplied local commitSha."
      });
    }
    const open = validated.openPullRequests ?? [];
    if (open.length > 1) {
      conflicts.push({
        severity: "warning",
        code: "multiple_open_pull_requests",
        message: "The supplied GitHub snapshot reports more than one open pull request."
      });
    }
    for (const check of validated.checks ?? []) {
      if (check.headSha && check.headSha.toLowerCase() !== validated.headSha.toLowerCase()) {
        conflicts.push({
          severity: "warning",
          code: "check_sha_mismatch",
          message: "A supplied check is associated with a different commit than the GitHub snapshot head."
        });
      }
    }
  }

  const sourcesPresent = sources.filter((item) => item.status === "read").length;
  const allSourcesPresent = missingSources.length === 0;
  return {
    schemaVersion: 1,
    system: "BS-ADS",
    kind: "project_memory_snapshot",
    capturedAt,
    mode: "read_only",
    repository: {
      name: basename(resolve(root)),
      branch,
      commitSha
    },
    integrity: {
      status: allSourcesPresent && github.status !== "not_provided" && conflicts.length === 0
        ? "complete" : "partial",
      sourceHashesRecorded: true,
      sourceCount: sourcesPresent,
      expectedSourceCount: PROJECT_MEMORY_SOURCES.length,
      missingSources,
      githubSnapshotStatus: github.status
    },
    sources,
    facts: {
      languageCatalog: {
        codes: catalogLanguages,
        available: availableLanguages,
        unavailable: languages.filter((item) => !item.available).map((item) => item.code),
        authority: "language-manager.js",
        evidence: evidenceFor("language-manager.js", sources, "LanguageManager.LANGUAGES[*].available")
      },
      approvedLanguageQueue: {
        codes: queue,
        authority: "AGENTS.md owner-approved project rule",
        evidence: evidenceFor("AGENTS.md", sources, "La secuencia obligatoria es")
      },
      projectConstraints: {
        ...constraints,
        evidence: evidenceFor("AGENTS.md", sources, "Reglas fijas")
      }
    },
    github,
    conflicts
  };
}
