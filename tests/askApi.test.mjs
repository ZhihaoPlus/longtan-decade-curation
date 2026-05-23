import { describe, expect, it } from "vitest";
import { answerQuestion, createApp, sanitizeAiAnswer } from "../server/server.mjs";

const entries = [
  {
    id: "person-wangqing",
    type: "person",
    title: "王青",
    aliases: ["其祥居主理人"],
    summary: "其祥居艺术空间主理人。",
    body: "王青曾是设计师，2018 年携家人定居龙潭。",
    tags: ["其祥居"],
    images: ["/assets/archive/bonfire.jpg"],
    sources: [{ sourceId: "source-qixiangju-docx", path: "资料/qixiangju.docx", type: "docx", note: "其祥居介绍" }],
    relations: []
  }
];

const sources = [
  {
    id: "source-qixiangju-docx",
    title: "其祥居介绍",
    filename: "qixiangju.docx",
    textPreview: "王青 其祥居",
    keywords: ["王青"],
    path: "资料/qixiangju.docx"
  }
];

describe("ask api core", () => {
  it("falls back to template mode without an api key", async () => {
    const result = await answerQuestion("王青是谁", { entries, sources, apiKey: "" });
    expect(result.mode).toBe("template");
    expect(result.answerTitle).toContain("王青");
    expect(result.sourceIds).toContain("source-qixiangju-docx");
  });

  it("can force template mode even when an api key exists", async () => {
    const result = await answerQuestion("王青是谁", {
      entries,
      sources,
      apiKey: "test-key",
      forceTemplate: true
    });
    expect(result.mode).toBe("template");
    expect(result.answerTitle).toContain("王青");
  });

  it("cleans AI prose before it is shown to visitors", () => {
    const dirtyAnswer =
      "根据档案资料，曾伟是艺术家。**主要创作领域：**诗歌与绘画。图片：/assets/archive/zengwei-1.jpg source-one-hundred-portraits textPreview 片段。";

    const cleanAnswer = sanitizeAiAnswer(dirtyAnswer);

    expect(cleanAnswer).toContain("曾伟是艺术家");
    expect(cleanAnswer).not.toMatch(/\*\*|\/assets\/|source-[a-z0-9-]+|textPreview/i);
  });

  it("exposes an express app with health route", async () => {
    const app = createApp();
    const routes = app._router.stack
      .filter((layer) => layer.route)
      .map((layer) => Object.keys(layer.route.methods)[0] + " " + layer.route.path);
    expect(routes).toContain("get /api/health");
  });
});
