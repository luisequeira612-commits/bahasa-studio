import test from "node:test";
import assert from "node:assert/strict";
import { buildAgentUnitBriefFromResearch } from "../autonomous/curriculum/agent-unit-brief-from-research.mjs";

const researchBrief = {
  kind:"bs_ads_agent_research_brief", status:"ready_for_external_research",
  language:"pt-BR", variant:"Português brasileiro", level:"A1",
  claims:["form","meaning","usage","frequency"]
};
const candidate = {
  lemma:"olá", gloss:"saludo para iniciar un encuentro",
  status:"candidate_unverified", verification:"not_checked",
  evidence:[{
    sourceId:"dict-primary", pageUrl:"https://example.org/entry/ola",
    accessedAt:"2026-11-30", sourceRole:"primary",
    supports:["form","meaning"],
    observation:"La entrada documenta la forma y el sentido del saludo.",
    independenceBasis:"Fuente primaria del recurso consultado.",
    licenseStatus:"unknown"
  }]
};
function result(overrides={}) {
  return {
    kind:"bs_ads_agent_unit_research_result", status:"ready_for_unit_authoring",
    language:"pt-BR", variant:"Português brasileiro", level:"A1",
    unit:{unitNumber:1,id:"pt-br-a1-u01",title:"Saludos",objective:"Saludar y presentarse"},
    authoringContext:{previousVocabIds:[],knownVocabIds:[]},
    vocabularyCandidates:[candidate], ...overrides
  };
}

test("converts researched evidence into the existing authoring brief",()=>{
  const brief=buildAgentUnitBriefFromResearch({researchBrief,researchResult:result()});
  assert.equal(brief.kind,"bs_ads_agent_unit_brief");
  assert.equal(brief.vocabularyCandidates[0].verification,"not_checked");
  assert.equal(brief.sourceResearch.evidenceCount,1);
  assert.equal(brief.sourceResearch.ingestionAllowed,false);
});
test("requires exact-page evidence metadata and claim mapping",()=>{
  assert.throws(()=>buildAgentUnitBriefFromResearch({researchBrief,researchResult:result({
    vocabularyCandidates:[{...candidate,evidence:[{...candidate.evidence[0],observation:""}]}]})}),/incomplete or invalid/);
  assert.throws(()=>buildAgentUnitBriefFromResearch({researchBrief,researchResult:result({
    vocabularyCandidates:[{...candidate,evidence:[{...candidate.evidence[0],supports:["grammar"]}]}]})}),/incomplete or invalid/);
});
test("rejects duplicated source observations and unsafe evidence",()=>{
  const duplicate={...candidate,evidence:[candidate.evidence[0],candidate.evidence[0]]};
  assert.throws(()=>buildAgentUnitBriefFromResearch({researchBrief,researchResult:result({vocabularyCandidates:[duplicate]})}),/Duplicate evidence source/);
  assert.throws(()=>buildAgentUnitBriefFromResearch({researchBrief,researchResult:result({
    vocabularyCandidates:[{...candidate,evidence:[{...candidate.evidence[0],pageUrl:"javascript:alert(1)"}]}]})}),/incomplete or invalid/);
});
test("never upgrades verification or certification",()=>{
  assert.throws(()=>buildAgentUnitBriefFromResearch({researchBrief,researchResult:result({
    vocabularyCandidates:[{...candidate,verification:"cross_checked"}]})}),/candidate_unverified/);
  const brief=buildAgentUnitBriefFromResearch({researchBrief,researchResult:result()});
  assert.equal(brief.certification,"not_certified");
  assert.equal(brief.sourceResearch.certification,"not_certified");
});
test("requires independent secondary evidence when supplied as secondary",()=>{
  assert.throws(()=>buildAgentUnitBriefFromResearch({researchBrief,researchResult:result({
    vocabularyCandidates:[{...candidate,evidence:[{...candidate.evidence[0],sourceRole:"secondary",independent:false}]}]})}),/incomplete or invalid/);
});
