import test from "node:test";
import assert from "node:assert/strict";
import { buildAgentUnitBrief } from "../autonomous/curriculum/agent-unit-brief.mjs";

const researchBrief = {
  kind: "bs_ads_agent_research_brief",
  status: "ready_for_external_research",
  language: "pt-BR",
  variant: "Português brasileiro"
};
const candidate = {
  lemma: "olá",
  gloss: "saludo informal para iniciar un encuentro",
  status: "candidate_unverified",
  verification: "not_checked",
  evidence: [{
    sourceId: "dict-1",
    pageUrl: "https://example.org/entry/ola",
    accessedAt: "2026-11-30",
    sourceRole: "primary",
    licenseStatus: "unknown",
    supports: ["form", "meaning", "usage"]
  }]
};
const input = overrides => ({
  language: "pt-BR", variant: "Português brasileiro", level: "A1",
  unitNumber: 1, unitId: "a1_u1", title: "Saludos", objective: "Saludar y presentarse",
  vocabularyCandidates: [candidate], researchBrief, ...overrides
});

test("builds a bounded app-compatible authoring brief", () => {
  const brief = buildAgentUnitBrief(input({ previousVocabIds: [], knownVocabIds: [] }));
  assert.equal(brief.kind, "bs_ads_agent_unit_brief");
  assert.equal(brief.outputContract.lessons.min, 5);
  assert.equal(brief.outputContract.lessons.max, 6);
  assert.equal(brief.validation.validator, "validateUnitContract");
  assert.equal(brief.validation.courseWritesAllowed, false);
  assert.equal(brief.vocabularyCandidates[0].verification, "not_checked");
  assert.match(brief.outputContract.vocabulary, /target: lemma, esp: gloss/);
  assert.match(brief.outputContract.vocabulary, /status: "not_checked"/);
});

test("preserves corpus documentation as a distinct non-primary evidence role", () => {
  const brief = buildAgentUnitBrief(input({
    vocabularyCandidates: [{ ...candidate, evidence: [{
      ...candidate.evidence[0], sourceRole: "corpus_documentation"
    }] }]
  }));
  assert.equal(brief.vocabularyCandidates[0].evidence[0].sourceRole, "corpus_documentation");
  assert.match(brief.outputContract.vocabulary, /kind: sourceRole/);
});

test("requires matching research, level and unit identity", () => {
  assert.throws(() => buildAgentUnitBrief(input({ level: "C1" })), /CEFR level/);
  assert.throws(() => buildAgentUnitBrief(input({
    researchBrief: { ...researchBrief, language: "ja" }
  })), /matching agent research brief/);
  assert.throws(() => buildAgentUnitBrief(input({ unitNumber: 0 })), /unit number/);
});

test("rejects unverified evidence gaps and unsafe URLs", () => {
  assert.throws(() => buildAgentUnitBrief(input({
    vocabularyCandidates: [{ ...candidate, verification: "verified_primary" }]
  })), /candidate_unverified/);
  assert.throws(() => buildAgentUnitBrief(input({
    vocabularyCandidates: [{ ...candidate, evidence: [{ ...candidate.evidence[0], pageUrl: "javascript:alert(1)" }] }]
  })), /HTTP\(S\)/);
  assert.throws(() => buildAgentUnitBrief(input({
    vocabularyCandidates: [{ ...candidate, evidence: [] }]
  })), /candidate_unverified/);
});

test("requires an identifiable license when evidence is marked open", () => {
  const openEvidence = { ...candidate, evidence: [{
    ...candidate.evidence[0], licenseStatus: "open"
  }] };
  assert.throws(() => buildAgentUnitBrief(input({
    vocabularyCandidates: [openEvidence]
  })), /identify its actual license name or URL/);

  const namedLicense = buildAgentUnitBrief(input({
    vocabularyCandidates: [{ ...openEvidence, evidence: [{
      ...openEvidence.evidence[0], licenseName: "CC BY 4.0"
    }] }]
  }));
  assert.equal(namedLicense.vocabularyCandidates[0].evidence[0].licenseName, "CC BY 4.0");

  const linkedLicense = buildAgentUnitBrief(input({
    vocabularyCandidates: [{ ...openEvidence, evidence: [{
      ...openEvidence.evidence[0], licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
    }] }]
  }));
  assert.match(linkedLicense.vocabularyCandidates[0].evidence[0].licenseUrl, /^https:/);
});

test("rejects duplicate lemmas and incomplete prior vocabulary context", () => {
  assert.throws(() => buildAgentUnitBrief(input({
    vocabularyCandidates: [candidate, { ...candidate, lemma: "OLÁ" }]
  })), /Duplicate candidate lemma/);
  assert.throws(() => buildAgentUnitBrief(input({
    previousVocabIds: ["old"], knownVocabIds: []
  })), /include all previousVocabIds/);
});
