const API_URL = "https://openrouter.ai/api/v1/chat/completions";
const MODEL = "openrouter/free";
const ALLOWED_ROLES = new Set(["system", "developer", "user", "assistant"]);
const API_KEY_PATTERN = /^sk-or-v1-[a-f0-9]{64}$/i;

function assertPolicy(policy) {
  if (policy?.executionMode !== "provider_assisted") {
    throw new Error("Provider-assisted mode is not enabled");
  }
  if (policy?.provider?.default !== "openrouter-free") {
    throw new Error("OpenRouter Free is not the selected provider");
  }
  if (policy.provider.allowPaid !== false || policy.provider.allowUnverifiedFreeEndpoints !== false) {
    throw new Error("Paid or unverified endpoints are forbidden");
  }
  const permissions = policy.permissions ?? {};
  if (permissions.networkAccess !== true || permissions.sendExternalPrompts !== true) {
    throw new Error("Network access and external prompt transmission require explicit policy opt-in");
  }
  const config = policy.provider.openrouterFree;
  if (!config || config.enabled !== true || config.model !== MODEL) {
    throw new Error("OpenRouter Free adapter is disabled or has an unsupported model");
  }
  if (config.dataCollection !== "deny" || config.requireZeroDataRetention !== true) {
    throw new Error("OpenRouter requests must require no training and zero data retention");
  }
  if (!Number.isInteger(config.maxOutputTokens) || config.maxOutputTokens < 1 || config.maxOutputTokens > 2048) {
    throw new RangeError("maxOutputTokens must be between 1 and 2048");
  }
  if (!Number.isInteger(config.maxMessages) || config.maxMessages < 1 || config.maxMessages > 20) {
    throw new RangeError("maxMessages must be between 1 and 20");
  }
  if (!Number.isInteger(config.maxPromptCharacters) || config.maxPromptCharacters < 1 || config.maxPromptCharacters > 12000) {
    throw new RangeError("maxPromptCharacters must be between 1 and 12000");
  }
  return config;
}

function validateMessages(messages, config) {
  if (!Array.isArray(messages) || messages.length < 1 || messages.length > config.maxMessages) {
    throw new RangeError("messages count is outside the configured limit");
  }
  let characters = 0;
  for (const message of messages) {
    if (!message || typeof message !== "object" || !ALLOWED_ROLES.has(message.role)) {
      throw new TypeError("Each message must have an allowed role");
    }
    if (typeof message.content !== "string") {
      throw new TypeError("Only plain-text message content is supported");
    }
    characters += message.content.length;
  }
  if (characters > config.maxPromptCharacters) {
    throw new RangeError("Prompt exceeds the configured character limit");
  }
}

export async function completeWithOpenRouterFree({
  apiKey,
  messages,
  policy,
  approvedForExternalProcessing = false,
  fetchImpl = globalThis.fetch,
  signal
}) {
  const config = assertPolicy(policy);
  if (approvedForExternalProcessing !== true) {
    throw new Error("External prompt transmission has not been explicitly approved");
  }
  if (typeof apiKey !== "string" || !API_KEY_PATTERN.test(apiKey)) {
    throw new TypeError("A valid OpenRouter API key is required");
  }
  if (typeof fetchImpl !== "function") throw new TypeError("A fetch implementation is required");
  validateMessages(messages, config);

  const response = await fetchImpl(API_URL, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + apiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      max_tokens: config.maxOutputTokens,
      stream: false,
      provider: {
        data_collection: "deny",
        zdr: true
      }
    }),
    signal
  });

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error("OpenRouter returned an invalid JSON response");
  }
  if (!response.ok) {
    const error = new Error("OpenRouter request failed with HTTP " + response.status);
    error.status = response.status;
    throw error;
  }

  const actualModel = payload?.model;
  if (typeof actualModel !== "string" || !actualModel.endsWith(":free")) {
    throw new Error("OpenRouter did not confirm a free model; response rejected");
  }
  const content = payload?.choices?.[0]?.message?.content;
  if (typeof content !== "string") throw new Error("OpenRouter response has no text completion");

  return {
    provider: "openrouter",
    requestedModel: MODEL,
    model: actualModel,
    content,
    usage: payload.usage ?? null
  };
}

export const OPENROUTER_FREE_API_URL = API_URL;
export const OPENROUTER_FREE_MODEL = MODEL;