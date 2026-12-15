import { embed } from "ai";
import pgvector from "pgvector";
import { pool } from "./db";
import { embeddingModel } from "./model";

export async function retrieve(
  question: string,
  topK: number = 4,
  includeHadith: boolean = false,
): Promise<string[]> {
  const { embedding } = await embed({
    model: embeddingModel,
    value: `search_query: ${question}`, // 'search_query is only for nomic-embedding-models for query types'
  });

  const { rows } = includeHadith
    ? await pool.query(
        `(SELECT content FROM chunks ORDER BY embedding <=> $1 LIMIT $2) UNION ALL (SELECT content FROM hadith_chunks ORDER BY embedding <=> $1 LIMIT $2)`,
        [pgvector.toSql(embedding), topK],
      )
    : await pool.query(
        `SELECT content FROM chunks ORDER BY embedding <=> $1 LIMIT $2`,
        [pgvector.toSql(embedding), topK],
      );
  return rows.map((r) => r.content as string);
}
