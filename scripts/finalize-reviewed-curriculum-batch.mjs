#!/usr/bin/env node
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { assembleReviewedCurriculumBatchArtifact } from "./assemble-reviewed-curriculum-batch.mjs";
import { buildCurriculumHumanIntegrationHandoffArtifact } from "./build-curriculum-human-integration-handoff.mjs";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const REVIEW_OUTPUT_ROOT = "artifacts/autonomous/reviews/reviewed-batches";
const HANDOFF_OUTPUT_ROOT = "artifacts/autonomous/releases/handoff";
let generatedRunSequence = 0;

function createRunId() {
  generatedRunSequence += 1;
  return String(process.pid) + String(Date.now()) + String(generatedRunSequence);
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const key = argv[i];
    if (!["--batch", "--reviews-dir", "--run-id"].includes(key)) {
      throw new Error("Unknown argument: " + key);
    }
    const value = argv[i + 1];
    if (!value || value.startsWith("--")) throw new Error("Missing value for " + key);
    args[key.slice(2)] = value;
    i += 1;
  }
  if (!args.batch || !args["reviews-dir"]) {
    throw new Error("--batch and --reviews-dir are required");
  }
  if (args["run-id"] && !/^\d{1,30}$/.test(args["run-id"])) {
    throw new TypeError("--run-id must contain 1-30 decimal digits");
  }
  return args;
}

/**
 * One-shot Android-friendly finalization:
 * review JSON files -> reviewed batch assembly -> human handoff.
 *
 * It composes the two existing guarded builders; it does not write curriculum,
 * authorize merge/publication, or bypass human approval.
 */
export async function finalizeReviewedCurriculumBatch({
  root = ROOT,
  batchPath,
  reviewsDirectory,
  runId
} = {}) {
  if (runId !== undefined && (typeof runId !== "string" || !/^\\d{1,30}$/.test(runId))) {
    throw new TypeError("runId must contain 1-30 decimal digits");
  }
  const effectiveRunId = runId ?? createRunId();
  const reviewOutput = REVIEW_OUTPUT_ROOT + "/" + effectiveRunId + "/reviewed-curriculum-batch-assembly.json";
  const handoffOutput = HANDOFF_OUTPUT_ROOT + "/" + effectiveRunId + "/handoff-report.json";
  const assembly = await assembleReviewedCurriculumBatchArtifact({
    root,
    batchPath,
    reviewsDirectory,
    outputPath: reviewOutput
  });

  if (assembly.status !== "passed") {
    return {
      status: "blocked",
      stage: "reviewed_batch_assembly",
      assembly,
      handoff: null
    };
  }

  const handoff = await buildCurriculumHumanIntegrationHandoffArtifact({
    root,
    assemblyReportPath: reviewOutput,
    runId: effectiveRunId,
    outputPath: handoffOutput
  });

  return {
    status: handoff.status === "ready_for_human_integration_review" ? "ready_for_human_integration_review" : "blocked",
    stage: "human_integration_handoff",
    assembly,
    handoff
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = parseArgs(process.argv.slice(2));
  finalizeReviewedCurriculumBatch({
    batchPath: args.batch,
    reviewsDirectory: args["reviews-dir"],
    runId: args["run-id"]
  }).then(result => {
    process.stdout.write(JSON.stringify(result) + "\n");
    if (result.status !== "ready_for_human_integration_review") process.exitCode = 1;
  }).catch(error => {
    process.stderr.write(JSON.stringify({
      status: "failed",
      error: String(error?.message ?? error)
    }) + "\n");
    process.exitCode = 1;
  });
}
