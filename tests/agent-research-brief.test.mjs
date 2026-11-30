import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildLinguisticSourceResearchPacket } from "../scripts/linguistic-source-research-packet.mjs";
import { buildAgentResearchBrief } from "../autonomous/sources/agent-research-brief.mjs";

const registry = JSON.parse(readFileSync(new URL("../data/linguistic-source-registry.json", import.meta.url), "utf8"));
const packet = buildLinguisticSourceResearchPacket({ registry, language: "ja" });
const base = {
  researchPacket: packet,
  goal: "Investigar vocabulario cotidiano de alta frecuencia y sus usos reales.",
  variant: "Japanese standard",
  level: "A1",
  claims: ["form", "meaning", "usage", "frequency"]
};

test("agent research brief converts a source plan into a consistent evidence task", () => {
  const brief = buildAgentResearchBrief(base);
  assert.equal(brief.kind, "bs_ads_agent_research_brief");
  assert.equal(brief.status, "ready_for_external_research");
  assert.equal(brief.language, "ja");
  assert.equal(brief.level, "A1");
  assert.ok(brief.sourceLeads.length > 0);
  assert.ok(brief.agentInstructions.some(item => item.includes("exact page URL")));
  assert.ok(brief.agentInstructions.some(item => item.includes("independent")));
  assert.deepEqual(brief.candidateOutputSchema, {
    language: "ja",
    variant: "Japanese standard",
    lemma: "original headword",
    gloss: "original concise Spanish gloss",
    evidence: "one evidence record per supporting source",
    verification: "not_checked",
    status: "candidate_unverified"
  });
  assert.equal(brief.certification, "not_certified");
});

test("agent research brief preserves read-only, no-ingestion and human-review gates", () => {
  const brief = buildAgentResearchBrief(base);
  assert.equal(brief.gates.networkRequestsByThisBuilder, 0);
  assert.equal(brief.gates.ingestionAllowed, false);
  assert.equal(brief.gates.repositoryWritesAllowed, false);
  assert.equal(brief.gates.courseWritesAllowed, false);
  assert.equal(brief.gates.codeExecutionAllowed, false);
  assert.equal(brief.gates.bulkDownloadsAllowed, false);
  assert.equal(brief.gates.publicationAllowed, false);
  assert.equal(brief.gates.requireHumanLinguisticReview, true);
  assert.ok(brief.sourceLeads.every(source => source.status === "research_lead_not_verified"));
});

test("agent research brief rejects malformed packets, invalid claims and unsafe source URLs", () => {
  assert.throws(() => buildAgentResearchBrief({ ...base, researchPacket: {} }), /valid linguistic source research packet/);
  assert.throws(() => buildAgentResearchBrief({ ...base, claims: ["meaning", "meaning"] }), /unique supported/);
  assert.throws(() => buildAgentResearchBrief({ ...base, claims: ["invented"] }), /unique supported/);
  assert.throws(() => buildAgentResearchBrief({ ...base, level: "C2" }), /A1, A2, B1 or B2/);
  assert.throws(() => buildAgentResearchBrief({ ...base, variant: "" }), /variant/);
  const unsafe = structuredClone(packet);
  unsafe.sourcePlan.sources[0].resourceUrl = "javascript:alert(1)";
  assert.throws(() => buildAgentResearchBrief({ ...base, researchPacket: unsafe }), /invalid source locator/);
});

test("agent research brief treats source metadata as research leads, never verified evidence", () => {
  const brief = buildAgentResearchBrief(base);
  assert.ok(brief.sourceLeads.every(source => source.status !== "verified"));
  assert.ok(brief.agentInstructions.some(item => item.includes("untrusted data")));
  assert.ok(brief.agentInstructions.some(item => item.includes("Do not copy dictionary definitions")));
});
