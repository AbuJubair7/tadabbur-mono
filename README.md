# Tadabbur — Sacred Knowledge & Reflection

A Retrieval-Augmented Generation (RAG) chat application that answers questions
grounded in Islamic texts — the **Qur'an** and, optionally, **Sahih al-Bukhari**
(Hadith). Answers are generated only from retrieved context, with mandatory
citations (Surah name + verse number for Qur'an; book name + Hadith number for
Hadith), in English or Bangla, with streaming responses and optional voice input.

## How it works

```
PDFs (server/src/docs/)
  data.pdf (Qur'an) ─┐
  bukhari.pdf ───────┴─► Extract text (unpdf) ─► Split (1000 chars, 200 overlap)
                          ─► Embed ─► Store in PostgreSQL + pgvector (HNSW, cosine)

Question ─► Embed query ─► Top-K cosine search (20 chunks)
            ─► Build system prompt (strict grounding + citation rules)
            ─► LLM (OpenAI-compatible) ─► Streamed answer ─► Web UI (Markdown)
```

On server startup (`server/src/index.ts:73`), the database is initialized and
both PDFs are ingested **only if their tables are empty** — subsequent starts
skip ingestion.

## Tech stack

| Layer    | Technology                                                                 |
| -------- | -------------------------------------------------------------------------- |
| Web      | Next.js 16.5, React 19, TypeScript, Tailwind CSS 4                         |
| Server   | Node.js, Express 5, TypeScript (run via `tsx`), Vercel AI SDK (`ai`)       |
| LLM      | Any OpenAI-compatible provider (`@ai-sdk/openai-compatible`)               |
| Embeddings | OpenAI-compatible embedding model (e.g. Ollama / `nomic-embed-text`)     |
| Database | PostgreSQL 18 with `pgvector/pgvector:pg18` (Docker Compose)               |
| PDF/text | `unpdf`, `@langchain/textsplitters` (`RecursiveCharacterTextSplitter`)   |
| Web UI   | `@ai-sdk/react` streaming chat, `react-markdown`, `@tanstack/react-query`, `sonner`, Web Speech API |

## Project structure

```
rag/
├── compose.yml            # PostgreSQL + pgvector (port 5433, db: rag_db)
├── server/
│   ├── .env               # Server environment variables (not committed)
│   ├── package.json
│   └── src/
│       ├── index.ts       # Express app: /health, /chat, /chat/stream; ingests on boot
│       ├── model.ts       # Chat + embedding model providers (env-configured)
│       ├── db.ts          # pg Pool; creates `chunks` & `hadith_chunks` + HNSW indexes
│       ├── ingest.ts      # PDF → chunks → embeddings → DB (Qur'an & Hadith)
│       ├── retrive.ts     # Query embedding + cosine top-K retrieval
│       ├── constants/
│       │   └── sytemPromt.ts  # buildSystemPrompt(): grounding/citation rules + context
│       └── docs/
│           ├── data.pdf       # Qur'an source text
│           └── bukhari.pdf    # Sahih al-Bukhari source text
└── web/
    ├── .env.local         # NEXT_PUBLIC_SERVER_URL (not committed)
    ├── package.json
    └── src/
        ├── app/
        │   ├── layout.tsx     # Fonts (Amiri, Cormorant Garamond, Geist), providers, Toaster
        │   ├── page.tsx       # Landing page → links to /chat
        │   └── chat/page.tsx  # Chat page (streaming, reasoning panel, composer)
        ├── components/
        │   ├── ChatComposer.tsx          # Input + Send + toggles (Hadith, Bangla)
        │   ├── SpeechRecognitionButton.tsx # Web Speech API voice input (en-US)
        │   ├── Chats.tsx                 # Markdown rendering of the answer
        │   ├── ThinkingArea.tsx          # Collapsible model reasoning display
        │   ├── WelcomeState.tsx          # Empty-state prompt
        │   └── CornerOrnament.tsx        # Decorative landing-page ornament
        ├── hooks/useChat.ts            # useStreamChat (AI SDK) + useChatMutation (React Query)
        └── services/chat.service.ts    # fetchAnswer / fetchAnswerStream (non-streaming helpers)
```

## Prerequisites

- **Node.js** (developed with Node 26; any current LTS should work)
- **Docker** with Docker Compose — for PostgreSQL + pgvector
- **An OpenAI-compatible chat endpoint** — `PROVIDER_BASE_URL` + `OPENAI_KEY` + `LLM_MODEL`
- **An OpenAI-compatible embedding endpoint** — `EMBEDDDING_PROVIDER_BASE_URL` + `EMBEDDING_MODEL`
  (defaults suggest a local Ollama setup, but any compatible API works)

## Getting started

### 1. Start the database

```bash
docker compose up -d
```

PostgreSQL + pgvector listens on `127.0.0.1:5433` (db `rag_db`, user/password
`postgres`/`postgres` — see `compose.yml`), with data persisted in the
`postgres-data` volume.

### 2. Configure and run the server

Create `server/.env`:

```bash
PORT=5001
DATABASE_URL=postgresql://postgres:postgres@localhost:5433/rag_db

# Chat LLM (OpenAI-compatible)
PROVIDER_BASE_URL=https://<your-provider>/v1
OPENAI_KEY=<your-api-key>
LLM_MODEL=auto:free

# Embeddings (OpenAI-compatible, e.g. Ollama)
EMBEDDDING_PROVIDER_BASE_URL=http://localhost:11434/v1
EMBEDDING_MODEL=nomic-embed-text
EMBEDDING_DIMENSIONS=768
```

> **Note:** `EMBEDDDING_PROVIDER_BASE_URL` is spelled with three `D`s in the
> code (`server/src/model.ts:11`) — keep that exact spelling.
> `EMBEDDING_DIMENSIONS` must match your embedding model's output dimension
> (default `768` in `server/src/db.ts:7`); a mismatch makes ingestion fail.

Install and run:

```bash
cd server
npm install
npm run dev     # tsx watch --env-file=.env src/index.ts
# or: npm start # tsx --env-file=.env src/index.ts (no watch)
```

The server listens on `PORT` (default `5001`). On first boot it creates the
`vector` extension and tables, then ingests `data.pdf` and `bukhari.pdf`
embedding every chunk — this can take a while. Later boots log
"already initialized. Skipping ingestion."

### 3. Configure and run the web app

Create `web/.env.local`:

```bash
NEXT_PUBLIC_SERVER_URL=http://localhost:5001
```

```bash
cd web
npm install
npm run dev     # http://localhost:3000
```

Open the landing page and click **Open chat** (or go directly to `/chat`).

## Environment variables

### Server (`server/.env`)

| Variable | Required | Default | Purpose |
| -------- | -------- | ------- | ------- |
| `PORT` | No | `5001` | Express listen port |
| `DATABASE_URL` | Yes | — | PostgreSQL connection string |
| `PROVIDER_BASE_URL` | Yes | `""` | Chat LLM OpenAI-compatible base URL |
| `OPENAI_KEY` | Yes | — | API key for the chat provider |
| `LLM_MODEL` | No | `auto:free` | Chat model name |
| `EMBEDDDING_PROVIDER_BASE_URL` | Yes | `""` | Embedding provider base URL (note the spelling) |
| `EMBEDDING_MODEL` | No | `text-embedding-3-small` | Embedding model name |
| `EMBEDDING_DIMENSIONS` | No | `768` | Vector dimension; must match the embedding model |

### Web (`web/.env.local`)

| Variable | Required | Default | Purpose |
| -------- | -------- | ------- | ------- |
| `NEXT_PUBLIC_SERVER_URL` | Yes | `""` | Server origin used for `/chat` and `/chat/stream` calls |

## API

Base URL: `http://localhost:5001` (or your `PORT`).

### `GET /health`

Returns `Server is healthy` (plain text).

### `POST /chat`

Non-streaming answer.

Request:

```json
{ "question": "What does the Qur'an say about patience?", "isBangla": false }
```

Response:

```json
{ "answer": "..." }
```

### `POST /chat/stream`

Streaming answer using the Vercel AI SDK UI message stream (consumed by
`useChat` / `DefaultChatTransport` in `web/src/hooks/useChat.ts`). Also logs
the model's reasoning text and total token usage to the server console.

Request:

```json
{
  "question": "What does the Qur'an say about patience?",
  "isBangla": false,
  "includeHadith": true
}
```

| Field | Type | Purpose |
| ----- | ---- | ------- |
| `question` | string | User question; also used as the retrieval query |
| `isBangla` | boolean | `true` → answer in Bangla script; otherwise English |
| `includeHadith` | boolean | `true` → also retrieve from `hadith_chunks` (stream endpoint only) |

Errors return `500 { "error": "An error occurred while processing the request." }`.

## RAG details

- **Chunking:** `RecursiveCharacterTextSplitter`, chunk size `1000`, overlap `200` (`server/src/ingest.ts`).
- **Embeddings:** stored with a `search_document: ` prefix at ingest and
  `search_query: ` prefix at query time (required by nomic-style models).
- **Storage:** `chunks` (Qur'an) and `hadith_chunks` (Bukhari), each with an
  HNSW index using cosine distance (`vector_cosine_ops`).
- **Retrieval:** each request fetches the **20** nearest chunks
  (`server/src/constants/sytemPromt.ts:9`). With Hadith enabled, the top 20
  from each table are combined via `UNION ALL` (`server/src/retrive.ts:16`).
- **Grounding prompt:** the LLM must answer **only** from the retrieved
  context, cite Surah name **and** verse number for Qur'an references, cite
  Hadith book **and** number for Hadith references, and—if the context has no
  direct answer—discuss only the closest related points present in it.

## Frontend features

- Parchment / Islamic-lattice themed landing page and chat UI (Amiri for Arabic, Cormorant Garamond for headings)
- Streamed answers rendered as Markdown, with a collapsible **reasoning/thinking** panel when the model emits reasoning tokens
- **Include Hadith** toggle — searches Sahih al-Bukhari chunks in addition to the Qur'an
- **Translate to বাংলা** toggle — answers in Bangla script
- **Voice input** via the Web Speech API (`en-US`, interim results; button hidden where unsupported)
- Toast notifications (`sonner`) on errors

## Scripts

| Directory | Command | Description |
| --------- | ------- | ----------- |
| `server` | `npm run dev` | Run server with watch mode (`tsx watch`) |
| `server` | `npm start` | Run server once |
| `web` | `npm run dev` | Next.js dev server (Turbopack) |
| `web` | `npm run build` | Production build |
| `web` | `npm start` | Production server |
| `web` | `npm run lint` | ESLint |

## Troubleshooting

- **Ingestion seems stuck on first run** — expected: every chunk is embedded
  sequentially against your embedding provider. Warm starts skip ingestion.
- **Re-ingesting changed PDFs** — ingestion is skipped when a table already
  has rows. Delete the rows (or drop the tables / the Docker volume) and restart.
- **Vector dimension errors** — `EMBEDDING_DIMENSIONS` must equal your
  embedding model's output size, and existing tables must be recreated if it changes.
- **Connection refused on the web app** — check `NEXT_PUBLIC_SERVER_URL`
  points at the running server (default `http://localhost:5001`) and restart `next dev`.
- **Port conflicts** — defaults are web `3000`, server `5001`, Postgres `5433`
  (host side; container port `5432`).

## Disclaimer

Answers are generated by an LLM from the bundled source PDFs and may still
contain errors. Treat responses as an aid to study and reflection — verify
important religious matters against the original texts and qualified scholars.
