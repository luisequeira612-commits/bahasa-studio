import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { reserveProviderRequest } from "../autonomous/orchestration/request-budget.mjs";

const policy = {
  executionMode: "provider_assisted",
  provider: {
    default: "openrouter-free", allowPaid: false,
    openrouterFree: { enabled: true, dataCollection: "deny", requireZeroDataRetention: true }
  },
  permissions: { networkAccess: true, sendExternalPrompts: true },
  orchestration: {
    maxProviderRequestsPerMinute: 10,
    maxProviderRequestsPerDay: 40,
    maxProviderRequestsPerRun: 8
  }
};
async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), "bs-ads-budget-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  return root;
}
function at(second) { return new Date("2026-11-29T12:00:" + String(second).padStart(2, "0") + ".000Z"); }

test("reserves requests persistently and enforces the per-run limit", async (t) => {
  const root = await fixture(t);
  let last;
  for (let i = 0; i < 8; i += 1) {
    last = await reserveProviderRequest({ root, runId: "run-1", policy, now: at(i) });
  }
  assert.equal(last.runUsed, 8);
  await assert.rejects(
    () => reserveProviderRequest({ root, runId: "run-1", policy, now: at(9) }),
    /Per-run/
  );
  const ledger = JSON.parse(await readFile(join(root, "artifacts/autonomous/provider-budget.json"), "utf8"));
  assert.equal(ledger.requests.length, 8);
});

test("applies daily and rolling per-minute ceilings below provider maximums", async (t) => {
  const root = await fixture(t);
  for (let i = 0; i < 10; i += 1) {
    await reserveProviderRequest({ root, runId: "run-" + i, policy, now: at(i) });
  }
  await assert.rejects(
    () => reserveProviderRequest({ root, runId: "run-10", policy, now: at(11) }),
    /Per-minute/
  );
  const nextMinute = new Date("2026-11-29T12:01:01.000Z");
  for (let i = 10; i < 40; i += 1) {
    await reserveProviderRequest({ root, runId: "daily-" + i, policy, now: new Date(nextMinute.getTime() + (i - 10) * 61_000) });
  }
  await assert.rejects(
    () => reserveProviderRequest({ root, runId: "daily-40", policy, now: new Date("2026-11-29T23:59:00.000Z") }),
    /Daily/
  );
});

test("resets the daily ledger at UTC midnight and refuses paid or over-limit policies", async (t) => {
  const root = await fixture(t);
  await reserveProviderRequest({ root, runId: "yesterday", policy, now: new Date("2026-11-29T23:59:00.000Z") });
  const next = await reserveProviderRequest({ root, runId: "today", policy, now: new Date("2026-11-30T00:01:00.000Z") });
  assert.equal(next.dailyUsed, 1);
  const paid = structuredClone(policy);
  paid.provider.allowPaid = true;
  await assert.rejects(
    () => reserveProviderRequest({ root, runId: "paid", policy: paid, now: new Date("2026-11-30T00:02:00.000Z") }),
    /explicit OpenRouter Free opt-in/
  );
  const excessive = structuredClone(policy);
  excessive.orchestration.maxProviderRequestsPerDay = 51;
  await assert.rejects(
    () => reserveProviderRequest({ root, runId: "excess", policy: excessive, now: new Date("2026-11-30T00:03:00.000Z") }),
    /safety ceiling/
  );
});
