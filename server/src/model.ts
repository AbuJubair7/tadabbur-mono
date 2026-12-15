import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

const provider = createOpenAICompatible({
  name: "openai-compatible",
  baseURL: process.env.PROVIDER_BASE_URL ?? "",
  apiKey: process.env.OPENAI_KEY,
});

const embeddingProvier = createOpenAICompatible({
  name: "ollama",
  baseURL: process.env.EMBEDDDING_PROVIDER_BASE_URL ?? "",
  apiKey: "ollama",
});

export const embeddingModel = embeddingProvier.embeddingModel(
  process.env.EMBEDDING_MODEL ?? "text-embedding-3-small",
);
export const chatModel = provider.chatModel(
  process.env.LLM_MODEL ?? "auto:free",
);
