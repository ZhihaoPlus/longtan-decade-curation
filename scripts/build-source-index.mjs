import fs from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import mammoth from "mammoth";
import pdf from "pdf-parse";
import { parse } from "node-html-parser";
import { wikiEntries } from "../src/data/wikiEntries.mjs";

const ROOT = path.resolve("资料");
const OUT_DIR = path.resolve("public/data");
const OUT_FILE = path.join(OUT_DIR, "sources.json");

const TYPE_BY_EXT = new Map([
  [".docx", "docx"],
  [".pdf", "pdf"],
  [".html", "html"],
  [".htm", "html"],
  [".jpg", "image"],
  [".jpeg", "image"],
  [".png", "image"],
  [".webp", "image"]
]);

const KEYWORDS = [
  "龙潭",
  "朋友局",
  "燕窝",
  "其祥居",
  "曾伟",
  "王青",
  "思林",
  "小燕",
  "艺思谷",
  "艺术",
  "文创",
  "空间",
  "春晚",
  "导览",
  "数字游民",
  "新村民",
  "篝火",
  "龙吟台"
];

const sourceIdByPath = new Map();
for (const entry of wikiEntries) {
  for (const source of entry.sources || []) {
    sourceIdByPath.set(normalizePath(source.path), source.sourceId);
  }
}

function normalizePath(input) {
  return String(input).replaceAll("\\", "/");
}

function stableId(input) {
  return `source-${createHash("sha1").update(input).digest("hex").slice(0, 18)}`;
}

function compact(text, length = 520) {
  return String(text || "").replace(/\s+/g, " ").trim().slice(0, length);
}

function yearsFrom(text) {
  return Array.from(new Set(String(text).match(/20\d{2}/g) || [])).sort();
}

function keywordsFrom(text) {
  return KEYWORDS.filter((word) => String(text).includes(word));
}

function inferType(file) {
  return TYPE_BY_EXT.get(path.extname(file).toLowerCase()) || "other";
}

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else {
      files.push(full);
    }
  }
  return files;
}

async function extractText(file, type) {
  try {
    if (type === "docx") {
      const result = await mammoth.extractRawText({ path: file });
      return result.value;
    }

    if (type === "pdf") {
      const data = await fs.readFile(file);
      const result = await pdf(data);
      return result.text;
    }

    if (type === "html") {
      const html = await fs.readFile(file, "utf8");
      const root = parse(html);
      return root.querySelector("body")?.structuredText || root.structuredText || "";
    }
  } catch (error) {
    return `读取失败：${error.message}`;
  }

  return "";
}

function relatedEntryIdsFor(searchableText, relativePath) {
  const normalizedPath = normalizePath(relativePath);
  return wikiEntries
    .filter((entry) => {
      if ((entry.sources || []).some((source) => normalizePath(source.path) === normalizedPath)) {
        return true;
      }
      const terms = [entry.title, ...(entry.aliases || []), ...(entry.tags || [])].filter(Boolean);
      return terms.some((term) => searchableText.includes(term));
    })
    .map((entry) => entry.id);
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const files = (await walk(ROOT)).filter((file) => inferType(file) !== "other");
  const records = [];

  for (const file of files) {
    const relativePath = normalizePath(path.relative(process.cwd(), file));
    const filename = path.basename(file);
    const type = inferType(file);
    const rawText = await extractText(file, type);
    const searchableText = `${filename} ${rawText}`;
    const knownId = sourceIdByPath.get(relativePath);

    records.push({
      id: knownId || stableId(relativePath),
      path: relativePath,
      filename,
      type,
      title: filename.replace(/\.[^.]+$/, ""),
      textPreview: compact(rawText) || filename,
      years: yearsFrom(searchableText),
      keywords: keywordsFrom(searchableText),
      relatedEntryIds: relatedEntryIdsFor(searchableText, relativePath)
    });
  }

  records.sort((a, b) => a.path.localeCompare(b.path, "zh-CN"));
  await fs.writeFile(OUT_FILE, `${JSON.stringify(records, null, 2)}\n`, "utf8");
  console.log(`Wrote ${records.length} source records to ${OUT_FILE}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
