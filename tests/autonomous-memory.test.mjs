import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { buildProjectMemory, PROJECT_MEMORY_SOURCES } from "../autonomous/memory/project-memory.mjs";

const languageManager = `
(function (root) {
    const LANGUAGES = Object.freeze({
        'pt-BR': Object.freeze({ code: 'pt-BR', available: true }),
        en: Object.freeze({ code: 'en', available: true }),
        it: Object.freeze({ code: 'it', available: false }),
        fr: Object.freeze({ code: 'fr', available: false }),
        id: Object.freeze({ code: 'id', available: true })
    });
})(globalThis);
`;
const tick = String.fromCharCode(96);
const agents = [
  "## Reglas fijas",
  "- Gratuita, local, sin cuentas, sin backend, sin costos para el dueño.",
  "- Debe funcionar offline.",
  "- Sin agentes de IA externos dentro de la app por ahora.",
  "",
  "La secuencia obligatoria es:",
  "1. Portugués brasileño (" + tick + "pt-BR" + tick + ")",
  "2. Inglés (" + tick + "en" + tick + ")",
  "3. Italiano (" + tick + "it" + tick + ")",
  "4. Francés (" + tick + "fr" + tick + ")"
].join("\\n");

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-memory-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const path of PROJECT_MEMORY_SOURCES) {
    const target = join(root, path);
    await mkdir(join(target, ".."), { recursive: true });
    let content = "fixture source for " + path;
    if (path === "AGENTS.md") content = agents;
    if (path === "language-manager.js") content = languageManager;
    await writeFile(target, content);
  }
  return root;
}

function githubSnapshot(overrides = {}) {
  return {
    schemaVersion: 1,
    repository: "owner/repo",
    defaultBranch: "main",
    headSha: "a".repeat(40),
    openPullRequests: [],
    checks: [],
    ...overrides
  };
}

test("builds a read-only snapshot with source hashes and runtime language availability", async (t) => {
  const root = await fixture(t);
  const memory = await buildProjectMemory({
    root,
    branch: "main",
    commitSha: "a".repeat(40),
    capturedAt: "2026-11-29T12:00:00.000Z"
  });
  assert.equal(memory.mode, "read_only");
  assert.equal(memory.integrity.status, "partial");
  assert.deepEqual(memory.facts.languageCatalog.available, ["pt-BR", "en", "id"]);
  assert.deepEqual(memory.facts.languageCatalog.unavailable, ["it", "fr"]);
  assert.deepEqual(memory.facts.approvedLanguageQueue.codes, ["pt-BR", "en", "it", "fr"]);
  assert.equal(memory.facts.projectConstraints.zeroCost, true);
  assert.equal(memory.facts.projectConstraints.offline, true);
  assert.equal(memory.sources.length, PROJECT_MEMORY_SOURCES.length);
  assert.match(memory.sources[0].sha256, /^[a-f0-9]{64}$/);
});

test("records SHA-256 evidence for every required source", async (t) => {
  const root = await fixture(t);
  const memory = await buildProjectMemory({ root });
  for (const source of memory.sources) {
    const expected = createHash("sha256").update(await (await import("node:fs/promises")).readFile(join(root, source.path))).digest("hex");
    assert.equal(source.sha256, expected);
  }
  assert.equal(memory.facts.languageCatalog.evidence[0].sha256,
    memory.sources.find((source) => source.path === "language-manager.js").sha256);
});

test("marks a supplied GitHub snapshot as unverified input and detects SHA conflicts", async (t) => {
  const root = await fixture(t);
  const memory = await buildProjectMemory({
    root,
    branch: "main",
    commitSha: "b".repeat(40),
    githubSnapshot: githubSnapshot()
  });
  assert.equal(memory.github.status, "provided_unverified");
  assert.equal(memory.integrity.status, "partial");
  assert.equal(memory.conflicts[0].code, "default_branch_sha_mismatch");
});

test("flags more than one open pull request and checks from another commit", async (t) => {
  const root = await fixture(t);
  const memory = await buildProjectMemory({
    root,
    githubSnapshot: githubSnapshot({
      openPullRequests: [{ number: 1 }, { number: 2 }],
      checks: [{ name: "test", headSha: "b".repeat(40) }]
    })
  });
  assert.deepEqual(memory.conflicts.map((item) => item.code), [
    "multiple_open_pull_requests", "check_sha_mismatch"
  ]);
});

test("rejects malformed GitHub snapshots and invalid commit SHAs", async (t) => {
  const root = await fixture(t);
  await assert.rejects(() => buildProjectMemory({ root, githubSnapshot: {} }), /schemaVersion/);
  await assert.rejects(() => buildProjectMemory({ root, commitSha: "not-a-sha" }), /commitSha/);
});

test("reports missing optional source files and fails when an authoritative source is missing", async (t) => {
  const root = await fixture(t);
  await rm(join(root, "SKILL.md"));
  const memory = await buildProjectMemory({ root });
  assert.equal(memory.integrity.status, "partial");
  assert.deepEqual(memory.integrity.missingSources, ["SKILL.md"]);
  await rm(join(root, "language-manager.js"));
  await assert.rejects(() => buildProjectMemory({ root }), /Required project memory source/);
});
