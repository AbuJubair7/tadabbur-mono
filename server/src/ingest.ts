import fs from "node:fs";
import { getDocumentProxy, extractText } from "unpdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { embed, embedMany } from "ai";
import pgvector from "pgvector";
import { pool } from "./db";
import { embeddingModel } from "./model";

export async function ingestQuran(filePath: string) {
  const { rows } = await pool.query("SELECT count(*) FROM chunks");

  if (rows[0].count > 0) {
    console.log("Quran already initialized. Skipping ingestion.");
    return;
  }

  const pdf = await getDocumentProxy(new Uint8Array(fs.readFileSync(filePath)));
  const { text } = await extractText(pdf, { mergePages: true });

  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });
  const chunks = await splitter.splitText(text);

  // const { embeddings } = await embedb({
  //   model: embeddingModel,
  //   values: chunks.map((c) => `search_document: ${c}`), // 'search document is only for nomic-embedding-models'
  // });

  for (const chunk of chunks) {
    const { embedding } = await embed({
      model: embeddingModel,
      value: `search_document: ${chunk}`, // 'search document is only for nomic-embedding-models'
    });
    await pool.query(
      "INSERT INTO chunks (content, embedding) VALUES ($1, $2)",
      [chunk, pgvector.toSql(embedding)],
    );
  }

  console.log(`Ingested`);
}

export async function ingestHadith(filePath: string) {
  const { rows } = await pool.query("SELECT count(*) FROM hadith_chunks");
  if (rows[0].count > 0) {
    console.log("Hadith database already initialized. Skipping ingestion.");
    return;
  }

  const pdf = await getDocumentProxy(new Uint8Array(fs.readFileSync(filePath)));
  const { text } = await extractText(pdf, { mergePages: true });

  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });
  const chunks = await splitter.splitText(text);

  for (const chunk of chunks) {
    const { embedding } = await embed({
      model: embeddingModel,
      value: `search_document: ${chunk}`, // 'search document is only for nomic-embedding-models'
    });
    await pool.query(
      "INSERT INTO hadith_chunks (content, embedding) VALUES ($1, $2)",
      [chunk, pgvector.toSql(embedding)],
    );
  }
}
