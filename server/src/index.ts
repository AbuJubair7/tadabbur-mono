import express from "express";
import cors from "cors";
import {
  generateText,
  pipeUIMessageStreamToResponse,
  streamText,
  toUIMessageStream,
} from "ai";
import { chatModel } from "./model";
import { buildSystemPrompt } from "./constants/sytemPromt";
import { ingestHadith, ingestQuran } from "./ingest";
import { initDb } from "./db";

const app = express();
app.use(express.json());
app.use(cors());

app.get("/health", (req, res) => {
  res.send("Server is healthy");
});

app.post("/chat", async (req, res) => {
  try {
    const { question, isBangla } = req.body;
    const systemPrompt = await buildSystemPrompt(
      question,
      isBangla ? "Bangla" : "English",
    );
    const { text } = await generateText({
      model: chatModel,
      instructions: systemPrompt,
      prompt: question,
    });
    res.json({ answer: text });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "An error occurred while processing the request." });
  }
});

app.post("/chat/stream", async (req, res) => {
  try {
    const { question, isBangla, includeHadith } = req.body;
    const systemPrompt = await buildSystemPrompt(
      question,
      isBangla ? "Bangla" : "English",
      includeHadith,
    );
    const forceInstruction = `\n\nNOTE: Answer Based on Quran ${includeHadith ? "and Hadith" : ""} only. Do not make up any information. Reply in ${isBangla ? "Bangla" : "English"}.`;
    const result = streamText({
      model: chatModel,
      instructions: systemPrompt,
      prompt: question + forceInstruction,
    });
    await pipeUIMessageStreamToResponse({
      response: res,
      stream: toUIMessageStream({ stream: result.stream }),
    });
    const { reasoningText } = await result.finalStep;
    const usage = await result.usage;
    console.log("Reasouning: " + reasoningText);
    console.log("Usage:", usage.totalTokens);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "An error occurred while processing the request." });
  }
});

async function main() {
  await initDb();
  await ingestQuran("./src/docs/data.pdf");
  await ingestHadith("./src/docs/bukhari.pdf");
  app.listen(process.env.PORT || 5001, () => {
    console.log(`Server is running on port ${process.env.PORT || 5001}`);
  });
}

main();
