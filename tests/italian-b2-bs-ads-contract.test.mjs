import test from "node:test";
import assert from "node:assert/strict";
import "../languages/it/curriculum/b2/units-01-02.js";
import { validateCurriculumBatch } from "../autonomous/verification/curriculum-batch-validator.mjs";

test("BS-ADS validates Italian B2 U1-U2 as one ordered batch", () => {
  const units = globalThis.GUARDI_CURRICULUM_BLOCKS.it.B2["01-02"].units;
  const proposals = units.map(unit => ({
    kind: "curriculum_unit",
    language: "it",
    level: "B2",
    unit,
    context: { previousVocabIds: units.slice(0, units.indexOf(unit)).flatMap(previous => previous.vocab.map(word => word.id)), knownVocabIds: units.slice(0, units.indexOf(unit)).flatMap(previous => previous.vocab.map(word => word.id)) }
  }));
  const report = validateCurriculumBatch({
    kind: "bs_ads_curriculum_batch",
    language: "it",
    level: "B2",
    proposals
  });
  assert.equal(report.status, "valid",
    JSON.stringify(report.issues.concat(...report.unitReports.map(x => x.issues)), null, 2));
  assert.equal(report.subject.proposalCount, 2);
  assert.equal(report.unitReports.length, 2);
  assert.equal(report.summary.errors, 0);
  assert.ok(report.summary.warnings > 0,
    "not_checked vocabulary should remain visible for human review");
  for (const unitReport of report.unitReports) {
    const unit = units[unitReport.index];
    assert.equal(unitReport.summary.errors, 0, JSON.stringify(unitReport.issues, null, 2));
    assert.equal(unit.lessons.length, 5);
    assert.equal(unit.exercises.length, 12);
    assert.ok(unit.lessons.every(lesson => lesson.exercises.length === 2));
    assert.equal(unit.exercises.length +
      unit.lessons.reduce((n, lesson) => n + lesson.exercises.length, 0), 22);
  }
});
