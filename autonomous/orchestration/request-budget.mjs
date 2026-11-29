import { mkdir, open, readFile, rename, unlink, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const MAX_PROVIDER_DAILY = 50;
const MAX_PROVIDER_PER_MINUTE = 20;
const MAX_PROVIDER_PER_RUN = 8;

function validatePolicy(policy) {
  if (policy?.executionMode !== "provider_assisted" ||
      policy?.provider?.default !== "openrouter-free" ||
      policy?.provider?.openrouterFree?.enabled !== true ||
      policy?.provider?.openrouterFree?.dataCollection !== "deny" ||
      policy?.provider?.openrouterFree?.requireZeroDataRetention !== true ||
      policy?.provider?.allowPaid !== false ||
      policy?.permissions?.networkAccess !== true ||
      policy?.permissions?.sendExternalPrompts !== true) {
    throw new Error("Provider budget requires explicit OpenRouter Free opt-in and network permissions");
  }
  const limits = policy.orchestration ?? {};
  const daily = limits.maxProviderRequestsPerDay;
  const minute = limits.maxProviderRequestsPerMinute;
  const perRun = limits.maxProviderRequestsPerRun;
  if (!Number.isInteger(daily) || daily < 1 || daily > MAX_PROVIDER_DAILY ||
      !Number.isInteger(minute) || minute < 1 || minute > MAX_PROVIDER_PER_MINUTE ||
      !Number.isInteger(perRun) || perRun < 1 || perRun > MAX_PROVIDER_PER_RUN) {
    throw new RangeError("Provider request limits exceed the free-provider safety ceiling");
  }
  return { daily, minute, perRun };
}

function emptyLedger(day) {
  return { schemaVersion: 1, utcDay: day, requests: [] };
}

export async function reserveProviderRequest({ root, runId, policy, now = new Date() }) {
  if (typeof root !== "string" || !root.trim()) throw new TypeError("root is required");
  if (typeof runId !== "string" || !runId.trim() || runId.length > 100) {
    throw new TypeError("runId must be a non-empty string of at most 100 characters");
  }
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) throw new TypeError("now must be a valid Date");
  const limits = validatePolicy(policy);
  const day = now.toISOString().slice(0, 10);
  const nowMs = now.getTime();
  const directory = resolve(root, "artifacts", "autonomous");
  const ledgerPath = resolve(directory, "provider-budget.json");
  const lockPath = ledgerPath + ".lock";
  await mkdir(directory, { recursive: true });

  let lock;
  try {
    lock = await open(lockPath, "wx");
  } catch (error) {
    if (error?.code === "EEXIST") throw new Error("Provider budget is locked by another process; no request was reserved");
    throw error;
  }

  try {
    let ledger;
    try {
      ledger = JSON.parse(await readFile(ledgerPath, "utf8"));
      if (ledger.schemaVersion !== 1 || !Array.isArray(ledger.requests) ||
          typeof ledger.utcDay !== "string" || !/^\\d{4}-\\d{2}-\\d{2}$/.test(ledger.utcDay)) {
        throw new Error("Provider budget ledger is malformed; refusing to reset it");
      }
      if (ledger.requests.some((item) => !item || !Number.isFinite(item.timestamp) ||
          typeof item.runId !== "string" || !item.runId.trim())) {
        throw new Error("Provider budget ledger contains invalid entries; refusing to reset it");
      }
      if (ledger.utcDay > day) {
        throw new Error("System date moved backwards; provider budget is locked until the UTC date catches up");
      }
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
      ledger = emptyLedger(day);
    }
    if (ledger.utcDay !== day) ledger = emptyLedger(day);

    const requests = ledger.requests.filter((item) =>
      Number.isFinite(item.timestamp) && typeof item.runId === "string" &&
      item.timestamp >= Date.parse(day + "T00:00:00.000Z")
    );
    const recent = requests.filter((item) => item.timestamp > nowMs - 60_000);
    const runCount = requests.filter((item) => item.runId === runId).length;
    if (requests.length >= limits.daily) throw new Error("Daily OpenRouter request budget exhausted");
    if (recent.length >= limits.minute) throw new Error("Per-minute OpenRouter request budget exhausted");
    if (runCount >= limits.perRun) throw new Error("Per-run OpenRouter request budget exhausted");

    requests.push({ timestamp: nowMs, runId });
    const next = { schemaVersion: 1, utcDay: day, requests };
    const tempPath = ledgerPath + "." + process.pid + ".tmp";
    await writeFile(tempPath, JSON.stringify(next, null, 2) + "\n", { encoding: "utf8", flag: "wx" });
    await rename(tempPath, ledgerPath);
    return {
      reserved: true,
      utcDay: day,
      dailyUsed: requests.length,
      dailyLimit: limits.daily,
      minuteUsed: recent.length + 1,
      minuteLimit: limits.minute,
      runUsed: runCount + 1,
      runLimit: limits.perRun
    };
  } finally {
    await lock.close();
    await unlink(lockPath).catch(() => {});
  }
}
