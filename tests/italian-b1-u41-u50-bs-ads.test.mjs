import test from "node:test";
import assert from "node:assert/strict";
import "../languages/it/curriculum/b1/units-41-42.js";
import "../languages/it/curriculum/b1/units-43-44.js";
import "../languages/it/curriculum/b1/units-45-46.js";
import "../languages/it/curriculum/b1/units-47-48.js";
import "../languages/it/curriculum/b1/units-49-50.js";
import { validateCurriculumBatch } from "../autonomous/verification/curriculum-batch-validator.mjs";

test("BS-ADS validates Italian B1 U41-U50 as one ordered batch", () => {
  const blocks = globalThis.GUARDI_CURRICULUM_BLOCKS.it.B1;
  const units = ["41-42", "43-44", "45-46", "47-48", "49-50"]
    .flatMap(id => blocks[id].units);
  const proposals = units.map(unit => ({
    kind: "curriculum_unit",
    language: "it",
    level: "B1",
    unit,
    context: { previousVocabIds: [], knownVocabIds: [] }
  }));
  const report = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch",
    language: "it",
    level: "B1",
    proposals
  });
  assert.equal(report.status, "valid",
    JSON.stringify(report.issues.concat(...report.unitReports.map(x => x.issues)), null, 2));
  assert.equal(report.subject.proposalCount, 10);
  assert.equal(report.unitReports.length, 10);
  assert.equal(report.summary.errors, 0);
  assert.ok(report.summary.warnings > 0,
    "not_checked vocabulary should remain visible for human review");
  for (const unitReport of report.unitReports) {
    const unit = unitReport.proposal.unit;
    assert.equal(unitReport.summary.errors, 0, JSON.stringify(unitReport.issues, null, 2));
    assert.equal(unit.lessons.length, 5);
    assert.equal(unit.exercises.length, 12);
    assert.ok(unit.lessons.every(lesson => lesson.exercises.length === 2));
    assert.equal(unit.exercises.length +
      unit.lessons.reduce((n, lesson) => n + lesson.exercises.length, 0), 22);
  }
});
