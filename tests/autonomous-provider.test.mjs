import test from "node:test";
import assert from "node:assert/strict";
import {
  completeWithOpenRouterFree,
  OPENROUTER_FREE_API_URL,
  OPENROUTER_FREE_MODEL
} from "../autonomous/providers/openrouter-free.mjs";

const apiKey = "sk-or-v1-" + "a".repeat(64);
const messages = [{ role: "user", content: "Resume este objetivo sin modificar archivos." }];
const enabledPolicy = {
  executionMode: "provider_assisted",
  provider: {
    default: "openrouter-free",
    allowPaid: false,
    allowUnverifiedFreeEndpoints: false,
    openrouterFree: {
      enabled: true,
      model: "openrouter/free",
      dataCollection: "deny",
      requireZeroDataRetention: true,
      maxOutputTokens: 512,
      maxMessages: 4,
      maxPromptCharacters: 2000
    }
  },
  permissions: { networkAccess: true, sendExternalPrompts: true }
};
const successfulFetch = (model = "meta-llama/llama-3.2-3b-instruct:free") =>
  async (url, options) => ({
    ok: true,
    status: 200,
    json: async () => ({
      model,
      choices: [{ message: { content: "Respuesta de prueba." } }],
      usage: { prompt_tokens: 12, completion_tokens: 5 }
    }),
    requestUrl: url,
    requestOptions: options
  });

test("provider is opt-in and the default policy makes no network request", async () => {
  let called = false;
  const policy = {
    provider: { default: "none", allowPaid: false, allowUnverifiedFreeEndpoints: false },
    permissions: { networkAccess: false, sendExternalPrompts: false }
  };
  await assert.rejects(
    () => completeWithOpenRouterFree({
      apiKey, messages, policy, approvedForExternalProcessing: true,
      fetchImpl: async () => { called = true; }
    }),
    /not the selected provider/
  );
  assert.equal(called, false);
});

test("network and external prompt permissions must both be enabled", async () => {
  const policy = structuredClone(enabledPolicy);
  policy.permissions.networkAccess = false;
  await assert.rejects(
    () => completeWithOpenRouterFree({
      apiKey, messages, policy, approvedForExternalProcessing: true
    }),
    /explicit policy opt-in/
  );
});

test("each call requires explicit approval to transmit prompt text", async () => {
  await assert.rejects(
    () => completeWithOpenRouterFree({ apiKey, messages, policy: enabledPolicy }),
    /not been explicitly approved/
  );
});

test("sends only the free router with ZDR and data-collection denial", async () => {
  let request;
  const fetchImpl = async (url, options) => {
    request = { url, options };
    return successfulFetch()(url, options);
  };
  const result = await completeWithOpenRouterFree({
    apiKey, messages, policy: enabledPolicy,
    approvedForExternalProcessing: true, fetchImpl
  });
  assert.equal(request.url, OPENROUTER_FREE_API_URL);
  assert.equal(request.options.headers.Authorization, "Bearer " + apiKey);
  const body = JSON.parse(request.options.body);
  assert.equal(body.model, OPENROUTER_FREE_MODEL);
  assert.equal(body.provider.data_collection, "deny");
  assert.equal(body.provider.zdr, true);
  assert.equal(body.max_tokens, 512);
  assert.equal(result.model, "meta-llama/llama-3.2-3b-instruct:free");
  assert.equal(result.content, "Respuesta de prueba.");
});

test("rejects any response that does not identify a free model", async () => {
  await assert.rejects(
    () => completeWithOpenRouterFree({
      apiKey, messages, policy: enabledPolicy,
      approvedForExternalProcessing: true,
      fetchImpl: successfulFetch("provider/model-paid")
    }),
    /did not confirm a free model/
  );
});

test("does not retry rate-limit or other HTTP errors", async () => {
  let calls = 0;
  const fetchImpl = async () => {
    calls += 1;
    return { ok: false, status: 429, json: async () => ({ error: { message: "rate limit" } }) };
  };
  await assert.rejects(
    () => completeWithOpenRouterFree({
      apiKey, messages, policy: enabledPolicy,
      approvedForExternalProcessing: true, fetchImpl
    }),
    /HTTP 429/
  );
  assert.equal(calls, 1);
});

test("rejects invalid keys, unsupported roles and oversized prompts before network access", async () => {
  const fetchImpl = async () => { throw new Error("fetch must not run"); };
  await assert.rejects(
    () => completeWithOpenRouterFree({
      apiKey: "not-a-key", messages, policy: enabledPolicy,
      approvedForExternalProcessing: true, fetchImpl
    }),
    /valid OpenRouter API key/
  );
  await assert.rejects(
    () => completeWithOpenRouterFree({
      apiKey, messages: [{ role: "tool", content: "x" }], policy: enabledPolicy,
      approvedForExternalProcessing: true, fetchImpl
    }),
    /allowed role/
  );
  const policy = structuredClone(enabledPolicy);
  policy.provider.openrouterFree.maxPromptCharacters = 5;
  await assert.rejects(
    () => completeWithOpenRouterFree({
      apiKey, messages, policy, approvedForExternalProcessing: true, fetchImpl
    }),
    /character limit/
  );
});

test("rejects policy changes that could permit paid or non-private endpoints", async () => {
  const paidPolicy = structuredClone(enabledPolicy);
  paidPolicy.provider.allowPaid = true;
  await assert.rejects(
    () => completeWithOpenRouterFree({
      apiKey, messages, policy: paidPolicy,
      approvedForExternalProcessing: true
    }),
    /Paid or unverified/
  );
  const privacyPolicy = structuredClone(enabledPolicy);
  privacyPolicy.provider.openrouterFree.requireZeroDataRetention = false;
  await assert.rejects(
    () => completeWithOpenRouterFree({
      apiKey, messages, policy: privacyPolicy,
      approvedForExternalProcessing: true
    }),
    /zero data retention/
  );
});