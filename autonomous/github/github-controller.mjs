import { createHash } from "node:crypto";

const PROTECTED_PATHS = [
  /^src\//i,
  /^public\//i,
  /^curriculum\//i,
  /^data\//i,
  /^audio\//i,
  /^assets\//i,
  /^service-worker/i,
  /^sw\./i,
  /^package(?:-lock)?\.json$/i,
  /^.*(?:indexeddb|backup|manifest).*$/i
];

function requireText(value, label, max = 2000) {
  if (typeof value !== "string" || !value.trim() || value.length > max) {
    throw new TypeError(label + " must be a non-empty string of at most " + max + " characters");
  }
  return value.trim();
}

function safePath(value) {
  const path = requireText(value, "change.path", 240);
  if (path.startsWith("/") || path.includes("\\") ||
      path.split("/").some((part) => !part || part === "." || part === "..") ||
      !/^(?:autonomous\/github|tests)\/[a-zA-Z0-9._/-]+$/.test(path) ||
      PROTECTED_PATHS.some((pattern) => pattern.test(path))) {
    throw new Error("Path is outside the GitHub controller's safe proposal scope: " + path);
  }
  return path;
}

function sha256(value) {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

/**
 * Produces a deterministic preview only. This module deliberately has no
 * GitHub client, filesystem writer, process execution, or network capability.
 */
export function createGitHubController({ allowedBaseRefs = ["main"] } = {}) {
  if (!Array.isArray(allowedBaseRefs) || allowedBaseRefs.length !== 1 ||
      allowedBaseRefs[0] !== "main") {
    throw new Error("The initial controller is restricted to the main base ref");
  }

  return Object.freeze({
    dryRun({ baseRef, baseSha, observedMainSha, changes } = {}) {
      if (baseRef !== "main") throw new Error("Only main may be used as the base ref");
      requireText(baseSha, "baseSha", 64);
      requireText(observedMainSha, "observedMainSha", 64);
      if (!/^[a-f0-9]{40}$/i.test(baseSha) || !/^[a-f0-9]{40}$/i.test(observedMainSha)) {
        throw new TypeError("Base references must be full 40-character commit SHAs");
      }
      if (baseSha !== observedMainSha) {
        return Object.freeze({
          schemaVersion: 1,
          controller: "bs-ads-github-controller",
          mode: "dry-run",
          status: "stale_base",
          baseRef,
          baseSha,
          observedMainSha,
          changes: Object.freeze([]),
          diffSha256: null,
          writesPerformed: false
        });
      }
      if (!Array.isArray(changes) || changes.length < 1 || changes.length > 12) {
        throw new RangeError("A dry-run must contain between 1 and 12 proposed changes");
      }

      const seen = new Set();
      const normalized = changes.map((change) => {
        if (!change || !["add", "modify", "delete"].includes(change.action)) {
          throw new TypeError("Each change must use add, modify, or delete");
        }
        const path = safePath(change.path);
        if (seen.has(path)) throw new Error("Duplicate proposed path: " + path);
        seen.add(path);
        if (change.action === "delete") {
          if (change.content !== undefined) throw new Error("Delete proposals cannot include content");
          return Object.freeze({ path, action: "delete", contentSha256: null });
        }
        if (typeof change.content !== "string" || change.content.length > 100000) {
          throw new TypeError("Add/modify proposals require text content up to 100000 characters");
        }
        return Object.freeze({
          path,
          action: change.action,
          contentSha256: sha256(change.content)
        });
      }).sort((a, b) => a.path.localeCompare(b.path));

      const manifest = {
        schemaVersion: 1,
        controller: "bs-ads-github-controller",
        mode: "dry-run",
        baseRef,
        baseSha,
        changes: normalized
      };
      return Object.freeze({
        ...manifest,
        status: "ready_for_human_review",
        changes: Object.freeze(normalized),
        diffSha256: sha256(JSON.stringify(manifest)),
        writesPerformed: false
      });
    }
  });
}
