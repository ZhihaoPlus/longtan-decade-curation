import { describe, expect, it } from "vitest";
import { buildTemplateAnswer } from "../server/templateAnswers.mjs";

const entry = {
  id: "person-zengwei",
  type: "person",
  title: "曾伟",
  summary: "艺术家、诗人、随喜文化创始人。",
  body: "相关资料包括诗稿、绘画日记和展览。",
  images: ["/assets/archive/zengwei-1.jpg"],
  sources: [{ sourceId: "source-zengwei", path: "资料/黑色诗稿.html", type: "html", note: "诗稿文章" }],
  relations: []
};

describe("template answers", () => {
  it("returns a multimodal person result", () => {
    const result = buildTemplateAnswer("我想了解曾伟", { entries: [entry], sources: [] });
    expect(result.mode).toBe("template");
    expect(result.answerTitle).toContain("曾伟");
    expect(result.imageIds).toContain("/assets/archive/zengwei-1.jpg");
    expect(result.sourceIds).toContain("source-zengwei");
    expect(result.suggestedOutputs.length).toBeGreaterThan(0);
  });

  it("returns a clear empty-state answer when retrieval misses", () => {
    const result = buildTemplateAnswer("不存在的人", { entries: [], sources: [] });
    expect(result.resultType).toBe("mixed");
    expect(result.sourceIds).toEqual([]);
  });
});
