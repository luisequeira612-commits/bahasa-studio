import test from "node:test";
import assert from "node:assert/strict";
import "../languages/it/curriculum/b2/units-01-02.js";
import "../languages/it/curriculum/b2/units-03-04.js";
import "../languages/it/curriculum/b2/units-05-06.js";
import "../languages/it/curriculum/b2/units-07-08.js";
import "../languages/it/curriculum/b2/units-09-10.js";
import "../languages/it/curriculum/b2/units-11-12.js";
import "../languages/it/curriculum/b2/units-13-14.js";
import "../languages/it/curriculum/b2/units-15-16.js";
import "../languages/it/curriculum/b2/units-17-18.js";
import "../languages/it/curriculum/b2/units-19-20.js";
import "../languages/it/curriculum/b2/units-21-22.js";
import "../languages/it/curriculum/b2/units-23-24.js";
import "../languages/it/curriculum/b2/units-25-26.js";
import "../languages/it/curriculum/b2/units-27-28.js";
import "../languages/it/curriculum/b2/units-29-30.js";
import "../languages/it/curriculum/b2/units-31-32.js";
import "../languages/it/curriculum/b2/units-33-34.js";
import "../languages/it/curriculum/b2/units-35-36.js";
import "../languages/it/curriculum/b2/units-37-38.js";
import "../languages/it/curriculum/b2/units-39-40.js";
import "../languages/it/curriculum/b2/units-41-42.js";
import "../languages/it/curriculum/b2/units-43-44.js";
import "../languages/it/curriculum/b2/units-45-46.js";
import "../languages/it/curriculum/b2/units-47-48.js";
import "../languages/it/curriculum/b2/units-49-50.js";
import { validateCurriculumBatch } from "../autonomous/verification/curriculum-batch-validator.mjs";

test("BS-ADS validates Italian B2 U1-U50 in bounded ordered batches with cumulative context", () => {
  const blocks = globalThis.GUARDI_CURRICULUM_BLOCKS.it.B2;
  const units = [
    ...blocks["01-02"].units, ...blocks["03-04"].units, ...blocks["05-06"].units,
    ...blocks["07-08"].units, ...blocks["09-10"].units, ...blocks["11-12"].units,
    ...blocks["13-14"].units, ...blocks["15-16"].units, ...blocks["17-18"].units,
    ...blocks["19-20"].units, ...blocks["21-22"].units, ...blocks["23-24"].units,
    ...blocks["25-26"].units, ...blocks["27-28"].units, ...blocks["29-30"].units,
    ...blocks["31-32"].units, ...blocks["33-34"].units, ...blocks["35-36"].units,
    ...blocks["37-38"].units, ...blocks["39-40"].units, ...blocks["41-42"].units, ...blocks["43-44"].units, ...blocks["45-46"].units, ...blocks["47-48"].units, ...blocks["49-50"].units
  ];
  const previous = [];
  let validated = 0;
  for (let offset = 0; offset < units.length; offset += 20) {
    const batchUnits = units.slice(offset, offset + 20);
    const proposals = batchUnits.map((unit, index) => {
      const known = [
        ...previous,
        ...batchUnits.slice(0, index).flatMap(priorUnit => priorUnit.vocab)
      ].map(word => word.id);
      return {
        kind: "curriculum_unit",
        language: "it",
        level: "B2",
        unit,
        context: { previousVocabIds: known, knownVocabIds: known }
      };
    });
    const report = validateCurriculumBatch({
      kind: "bs_ads_curriculum_batch", language: "it", level: "B2", proposals
    });
    assert.equal(report.status, "valid",
      JSON.stringify(report.issues.concat(...report.unitReports.map(x => x.issues)), null, 2));
    assert.equal(report.subject.proposalCount, batchUnits.length);
    assert.equal(report.unitReports.length, batchUnits.length);
    assert.equal(report.summary.errors, 0);
    assert.ok(report.summary.warnings > 0,
      "not_checked vocabulary should remain visible for human review");
    for (const unitReport of report.unitReports) {
      const unit = batchUnits[unitReport.index];
      assert.equal(unitReport.summary.errors, 0, JSON.stringify(unitReport.issues, null, 2));
      assert.equal(unit.lessons.length, 5);
      assert.equal(unit.exercises.length, 12);
      assert.ok(unit.lessons.every(lesson => lesson.exercises.length === 12));
      assert.equal(unit.exercises.length +
        unit.lessons.reduce((n, lesson) => n + lesson.exercises.length, 0), 72);
    }
    previous.push(...batchUnits.flatMap(unit => unit.vocab));
    validated += batchUnits.length;
  }
  assert.equal(validated, 50);
});
