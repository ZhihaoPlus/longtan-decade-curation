import { describe, expect, it } from "vitest";
import { rankEntries, rankSources, retrieveContext } from "../server/retrieval.mjs";

const entries = [
  {
    id: "person-zengwei",
    title: "曾伟",
    aliases: ["黑色诗稿"],
    summary: "艺术家和诗人",
    tags: ["艺术家"],
    body: "随喜文化",
    sources: [{ sourceId: "source-a", path: "资料/a.html" }]
  },
  {
    id: "space-yanwo",
    title: "燕窝空间",
    aliases: ["燕窝"],
    summary: "朋友局空间",
    tags: ["空间"],
    body: "思林 小燕",
    sources: [{ sourceId: "source-b", path: "资料/b.jpg" }]
  }
];

const sources = [
  {
    id: "source-a",
    title: "黑 色 诗 稿 II 曾 伟",
    filename: "黑 色 诗 稿 II 曾 伟.html",
    textPreview: "曾伟 诗稿",
    keywords: ["曾伟"],
    path: "资料/a.html"
  },
  {
    id: "source-b",
    title: "燕窝空间",
    filename: "燕窝空间.jpg",
    textPreview: "小院访谈",
    keywords: ["燕窝"],
    path: "资料/b.jpg"
  }
];

describe("retrieval ranking", () => {
  it("ranks exact person name first inside a natural Chinese query", () => {
    const result = rankEntries("我想了解曾伟", entries);
    expect(result[0].id).toBe("person-zengwei");
  });

  it("ranks source by compacted title and preview", () => {
    const result = rankSources("黑色诗稿 曾伟", sources);
    expect(result[0].id).toBe("source-a");
  });

  it("merges source records referenced by ranked entries", () => {
    const result = retrieveContext("燕窝和朋友局", entries, sources);
    expect(result.entries[0].id).toBe("space-yanwo");
    expect(result.sources.some((source) => source.id === "source-b")).toBe(true);
  });
});
