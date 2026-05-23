import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import cors from "cors";
import express from "express";
import "./env.mjs";
import { wikiEntries } from "../src/data/wikiEntries.mjs";
import { callOpenAI } from "./openaiClient.mjs";
import { retrieveContext } from "./retrieval.mjs";
import { buildTemplateAnswer } from "./templateAnswers.mjs";

const DEFAULT_PORT = 4173;
const SOURCES_FILE = path.resolve("public/data/sources.json");
const DIST_DIR = path.resolve("dist");

async function readJsonFile(file, fallback) {
  try {
    const content = await fs.readFile(file, "utf8");
    return JSON.parse(content);
  } catch {
    return fallback;
  }
}

function asArray(value) {
  return Array.isArray(value) ? value.filter(Boolean) : [];
}

export function sanitizeAiAnswer(value) {
  return String(value || "")
    .replace(/\*\*/g, "")
    .replace(/`{1,3}/g, "")
    .replace(/\/assets\/[^\s，。；、)）]+/g, "")
    .replace(/\bsource-[a-z0-9-]+\b/gi, "")
    .replace(/\b(?:textPreview|imageIds|sourceIds|relatedEntryIds)\b/gi, "")
    .replace(/\s+([，。；：、])/g, "$1")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/([，。；：、])\1+/g, "$1")
    .trim();
}

function normalizeAiResult(query, aiResult, context) {
  const primary = context.entries[0];
  return {
    mode: "ai",
    query,
    answerTitle: sanitizeAiAnswer(aiResult.answerTitle || primary?.title || "龙潭资料回答"),
    answer: sanitizeAiAnswer(aiResult.answer || primary?.summary || ""),
    resultType: aiResult.resultType || primary?.type || "mixed",
    relatedEntryIds: asArray(aiResult.relatedEntryIds).length
      ? asArray(aiResult.relatedEntryIds)
      : context.entries.map((entry) => entry.id),
    sourceIds: asArray(aiResult.sourceIds).length
      ? asArray(aiResult.sourceIds)
      : context.sources.map((source) => source.id),
    imageIds: asArray(aiResult.imageIds).length
      ? asArray(aiResult.imageIds)
      : context.entries.flatMap((entry) => entry.images || []),
    suggestedOutputs: asArray(aiResult.suggestedOutputs)
  };
}

function aiTimeoutMs() {
  const parsed = Number(process.env.OPENAI_TIMEOUT_MS || 45000);
  return Number.isFinite(parsed) && parsed > 1000 ? parsed : 45000;
}

export async function loadSources() {
  return readJsonFile(SOURCES_FILE, []);
}

export async function answerQuestion(
  query,
  {
    entries = wikiEntries,
    sources,
    apiKey = process.env.OPENAI_API_KEY,
    baseUrl = process.env.OPENAI_BASE_URL,
    model = process.env.OPENAI_MODEL,
    forceTemplate = false
  } = {}
) {
  const cleanQuery = String(query || "").trim();
  const sourceRecords = sources || (await loadSources());
  const context = retrieveContext(cleanQuery, entries, sourceRecords, {
    entryLimit: 4,
    sourceLimit: 6
  });

  if (!cleanQuery) {
    return buildTemplateAnswer(cleanQuery, { entries: [], sources: [] });
  }

  if (!forceTemplate && apiKey) {
    try {
      const aiResult = await callOpenAI({
        apiKey,
        baseUrl,
        model,
        query: cleanQuery,
        context,
        timeoutMs: aiTimeoutMs()
      });
      if (aiResult) {
        return normalizeAiResult(cleanQuery, aiResult, context);
      }
    } catch (error) {
      console.warn(`AI fallback activated: ${error.message}`);
    }
  }

  return buildTemplateAnswer(cleanQuery, { ...context, allEntries: entries });
}

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_request, response) => {
    response.json({
      ok: true,
      service: "longtan-decade-curation",
      mode: process.env.OPENAI_API_KEY ? "ai-ready" : "template-ready",
      model: process.env.OPENAI_MODEL || null,
      timeoutMs: aiTimeoutMs()
    });
  });

  app.get("/api/wiki", (_request, response) => {
    response.json({ entries: wikiEntries });
  });

  app.get("/api/sources", async (_request, response) => {
    response.json({ sources: await loadSources() });
  });

  app.get("/api/source/raw", async (request, response) => {
    const requestedPath = String(request.query.path || "");
    const archiveRoot = path.resolve("资料");
    const resolvedPath = path.resolve(requestedPath);

    if (!resolvedPath.startsWith(`${archiveRoot}${path.sep}`) && resolvedPath !== archiveRoot) {
      response.status(400).json({ error: "INVALID_SOURCE_PATH" });
      return;
    }

    response.sendFile(resolvedPath, (error) => {
      if (error && !response.headersSent) {
        response.status(404).json({ error: "SOURCE_NOT_FOUND" });
      }
    });
  });

  app.post("/api/ask", async (request, response) => {
    try {
      const result = await answerQuestion(request.body?.query, {
        forceTemplate: Boolean(request.body?.forceTemplate)
      });
      response.json(result);
    } catch (error) {
      response.status(500).json({
        error: "ASK_LONGTAN_FAILED",
        message: error.message
      });
    }
  });

  app.use(express.static(DIST_DIR));
  app.get("*", (_request, response) => {
    response.sendFile(path.join(DIST_DIR, "index.html"));
  });

  return app;
}

export function startServer(port = Number(process.env.PORT || DEFAULT_PORT)) {
  const app = createApp();
  return app.listen(port, "127.0.0.1", () => {
    console.log(`Longtan Decade Curation running on http://127.0.0.1:${port}`);
  });
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  startServer();
}
