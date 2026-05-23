function unique(items) {
  return Array.from(new Set(items.filter(Boolean)));
}

function normalize(input) {
  return String(input || "").toLowerCase();
}

function withoutSpaces(input) {
  return normalize(input).replace(/\s+/g, "");
}

function chineseNgrams(text) {
  const grams = [];
  const runs = normalize(text).match(/[\u4e00-\u9fa5]{2,}/g) || [];
  for (const run of runs) {
    grams.push(run);
    for (const size of [2, 3, 4]) {
      if (run.length < size) continue;
      for (let index = 0; index <= run.length - size; index += 1) {
        grams.push(run.slice(index, index + size));
      }
    }
  }
  return grams;
}

const STOP_TOKENS = new Set([
  "我想",
  "想了",
  "了解",
  "解一",
  "是谁",
  "什么",
  "怎么",
  "如何",
  "关系",
  "有关",
  "帮我",
  "请生",
  "生成",
  "一段",
  "分钟",
  "介绍",
  "资料"
]);

function tokens(input) {
  const text = normalize(input);
  const latin = text.match(/[a-z0-9_+-]{2,}/g) || [];
  const compactChinese = chineseNgrams(text);
  return unique([...latin, ...compactChinese])
    .filter((token) => !STOP_TOKENS.has(token))
    .sort((a, b) => b.length - a.length);
}

function fieldText(values) {
  return values.flat().filter(Boolean).map(String);
}

function scoreFields(queryTokens, weightedFields) {
  let score = 0;
  for (const [weight, values] of weightedFields) {
    const joined = fieldText(values).join(" ");
    const normal = normalize(joined);
    const compact = withoutSpaces(joined);
    for (const token of queryTokens) {
      const term = normalize(token);
      if (!term) continue;
      if (normal.includes(term) || compact.includes(term.replace(/\s+/g, ""))) {
        score += weight + Math.min(term.length, 4);
      }
    }
  }
  return score;
}

export function rankEntries(query, entries, limit = 6) {
  const queryTokens = tokens(query);
  if (!queryTokens.length) return [];

  return entries
    .map((entry) => {
      const score = scoreFields(queryTokens, [
        [12, [entry.title]],
        [10, entry.aliases || []],
        [6, entry.tags || []],
        [4, [entry.summary]],
        [2, [entry.body]]
      ]);
      return { ...entry, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, "zh-CN"))
    .slice(0, limit);
}

export function rankSources(query, sources, limit = 10) {
  const queryTokens = tokens(query);
  if (!queryTokens.length) return [];

  return sources
    .map((source) => {
      const score = scoreFields(queryTokens, [
        [8, [source.title, source.filename]],
        [5, source.keywords || []],
        [3, [source.textPreview]],
        [1, [source.path]]
      ]);
      return { ...source, score };
    })
    .filter((source) => source.score > 0)
    .sort((a, b) => b.score - a.score || a.filename.localeCompare(b.filename, "zh-CN"))
    .slice(0, limit);
}

export function retrieveContext(query, entries, sources, options = {}) {
  const rankedEntries = rankEntries(query, entries, options.entryLimit || 6);
  const rankedSources = rankSources(query, sources, options.sourceLimit || 10);
  const sourceIdsFromEntries = new Set(
    rankedEntries.flatMap((entry) => (entry.sources || []).map((source) => source.sourceId))
  );
  const relatedSourcePaths = new Set(
    rankedEntries.flatMap((entry) => (entry.sources || []).map((source) => source.path))
  );
  const entrySources = sources.filter(
    (source) => sourceIdsFromEntries.has(source.id) || relatedSourcePaths.has(source.path)
  );
  const mergedSources = [...rankedSources, ...entrySources];
  const dedupedSources = Array.from(new Map(mergedSources.map((source) => [source.id, source])).values());

  return {
    entries: rankedEntries,
    sources: dedupedSources.slice(0, options.sourceLimit || 10)
  };
}
