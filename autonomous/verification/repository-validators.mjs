import { validateRepository } from "../../scripts/validate-curriculum.mjs";
import { createUnitContractValidator } from "./unit-contract-validator.mjs";

export function createRepositoryValidators({ root } = {}) {
  return Object.freeze({
    "curriculum-structure": async () => {
      const report = validateRepository(root);
      const summary = report.summary ?? {};
      const codes = [...new Set((report.issues ?? []).map((item) => item.code))].sort();
      const evidence = JSON.stringify({
        validator: "scripts/validate-curriculum.mjs",
        summary,
        issueCodes: codes
      });
      return {
        passed: Number.isInteger(summary.errors) && summary.errors === 0,
        evidence
      };
    },
    "unit-contract": createUnitContractValidator()
  });
}
