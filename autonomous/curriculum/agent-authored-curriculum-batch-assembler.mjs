const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const issue = (code, fileName, unitId, message) => ({ code, fileName, unitId, message });

/** Pairs one authored curriculum_unit JSON file with every workflow task by unitId. */
export function assembleAgentAuthoredCurriculumBatch({ workflow, proposalFiles } = {}) {
  if (!isRecord(workflow) || workflow.kind !== "bs_ads_curriculum_workflow" ||
      workflow.status !== "ready_for_agent_execution" || !isRecord(workflow.scope) ||
      !Array.isArray(workflow.tasks) || workflow.tasks.length < 1 ||
      workflow.tasks.length > 20 || workflow.scope.unitCount !== workflow.tasks.length) {
    throw new TypeError("A ready bs_ads_curriculum_workflow with 1-20 tasks is required");
  }
  if (!Array.isArray(proposalFiles) || proposalFiles.length > 20) {
    throw new TypeError("proposalFiles must be an array with no more than 20 JSON proposal files");
  }

  const taskIds = new Set();
  const taskNumbers = new Set();
  let previousNumber = 0;
  for (const [index, task] of workflow.tasks.entries()) {
    if (!isRecord(task) || !Number.isInteger(task.unitNumber) ||
        task.unitNumber <= previousNumber || typeof task.unitId !== "string" ||
        !task.unitId.trim() || typeof task.title !== "string" || !task.title.trim()) {
      throw new TypeError("Workflow task " + index + " must have ordered, complete unit identity");
    }
    if (taskIds.has(task.unitId) || taskNumbers.has(task.unitNumber)) {
      throw new TypeError("Workflow unit IDs and numbers must be unique");
    }
    taskIds.add(task.unitId);
    taskNumbers.add(task.unitNumber);
    previousNumber = task.unitNumber;
  }

  const issues = [];
  const byUnitId = new Map();
  for (const [index, item] of proposalFiles.entries()) {
    const fileName = typeof item?.fileName === "string" ? item.fileName : "proposal-" + (index + 1);
    const proposal = item?.proposal;
    if (!isRecord(proposal) || proposal.kind !== "curriculum_unit" || !isRecord(proposal.unit)) {
      issues.push(issue("PROPOSAL_FILE_INVALID", fileName, null,
        "Proposal file must contain one curriculum_unit JSON object."));
      continue;
    }
    const unitId = proposal.unit.id;
    if (typeof unitId !== "string" || !unitId.trim()) {
      issues.push(issue("PROPOSAL_UNIT_ID_MISSING", fileName, null,
        "Proposal unit must contain a non-empty unit.id."));
      continue;
    }
    if (!taskIds.has(unitId)) {
      issues.push(issue("PROPOSAL_UNIT_UNKNOWN", fileName, unitId,
        "Proposal unit.id does not exist in the selected workflow."));
      continue;
    }
    if (byUnitId.has(unitId)) {
      issues.push(issue("PROPOSAL_UNIT_DUPLICATE", fileName, unitId,
        "More than one proposal file targets the same workflow unit."));
      byUnitId.delete(unitId);
      continue;
    }
    byUnitId.set(unitId, { fileName, proposal });
  }

  const orderedProposals = [];
  for (const task of workflow.tasks) {
    const match = byUnitId.get(task.unitId);
    if (!match) {
      issues.push(issue("PROPOSAL_FILE_MISSING", null, task.unitId,
        "No unique proposal JSON file was supplied for this workflow unit."));
      continue;
    }
    const proposal = match.proposal;
    if (proposal.language !== workflow.scope.language ||
        proposal.level !== workflow.scope.level ||
        proposal.unit.unitNumber !== task.unitNumber ||
        proposal.unit.title !== task.title) {
      issues.push(issue("PROPOSAL_IDENTITY_MISMATCH", match.fileName, task.unitId,
        "Proposal language, level, unitNumber or title does not match the workflow task."));
      continue;
    }
    orderedProposals.push(proposal);
  }
  if (proposalFiles.length !== workflow.tasks.length) {
    issues.push(issue("PROPOSAL_FILE_COUNT_MISMATCH", null, null,
      "The number of proposal files must equal the number of workflow tasks."));
  }

  if (issues.length > 0 || orderedProposals.length !== workflow.tasks.length) {
    return {
      schemaVersion: 1,
      kind: "bs_ads_authored_curriculum_batch_assembly",
      status: "blocked",
      gate: "authored_proposal_assembly_blocked",
      workflowScope: { ...workflow.scope },
      summary: {
        taskCount: workflow.tasks.length,
        proposalFileCount: proposalFiles.length,
        matchedProposalCount: orderedProposals.length,
        issueCount: issues.length
      },
      issues,
      batch: null,
      deterministicValidation: null,
      certification: "not_certified",
      limitations: [
        "Proposal files are paired by unitId and ordered by the workflow task list.",
        "This step checks identity and scope only; it does not validate linguistic quality or curriculum structure.",
        "No review prompt is generated until every proposal file is present and correctly matched."
      ]
    };
  }

  const batch = {
    kind: "bs_ads_curriculum_batch",
    language: workflow.scope.language,
    level: workflow.scope.level,
    proposals: orderedProposals
  };
  return {
    schemaVersion: 1,
    kind: "bs_ads_authored_curriculum_batch_assembly",
    status: "ready_for_independent_review",
    gate: "authored_batch_assembled",
    workflowScope: { ...workflow.scope },
    summary: {
      taskCount: workflow.tasks.length,
      proposalFileCount: proposalFiles.length,
      matchedProposalCount: orderedProposals.length,
      issueCount: 0
    },
    issues: [],
    orderedUnitIds: orderedProposals.map(proposal => proposal.unit.id),
    batch,
    deterministicValidation: null,
    certification: "not_certified",
    limitations: [
      "This step checks unit identity and scope only; it does not validate linguistic quality or curriculum structure.",
      "The next stage must generate proposal-hash-bound review prompts, then run editorial and deterministic validation.",
      "No course files are written and no publication or merge is authorized."
    ]
  };
}
