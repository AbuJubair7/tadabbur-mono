import pg from "pg";

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

const dimensions = process.env.EMBEDDING_DIMENSIONS || 768;

export async function initDb() {
  await pool.query(`CREATE EXTENSION IF NOT EXISTS vector`);
  // Quran table
  await pool.query(
    `CREATE TABLE IF NOT EXISTS chunks (id SERIAL PRIMARY KEY, content TEXT NOT NULL, embedding VECTOR(${dimensions}))`,
  );
  await pool.query(
    `CREATE INDEX IF NOT EXISTS idx_chunks_embedding ON chunks USING hnsw (embedding vector_cosine_ops)`,
  );
  // Hadith table
  await pool.query(
    `CREATE TABLE IF NOT EXISTS hadith_chunks (id SERIAL PRIMARY KEY, content TEXT NOT NULL, embedding VECTOR(${dimensions}))`,
  );
  await pool.query(
    `CREATE INDEX IF NOT EXISTS idx_hadith_chunks_embedding ON hadith_chunks USING hnsw (embedding vector_cosine_ops)`,
  );
}
