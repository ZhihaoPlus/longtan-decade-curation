import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { wikiEntries } from "../src/data/wikiEntries.mjs";

describe("curated archive content", () => {
  it("uses the final exhibition brand in the visible shell", async () => {
    const app = await readFile("src/App.tsx", "utf8");
    const overview = await readFile("src/views/OverviewView.tsx", "utf8");
    const index = await readFile("index.html", "utf8");

    expect(app).toContain("龙潭拾年策展");
    expect(app).toContain("Longtan Decade Curation");
    expect(overview).toContain("Longtan Decade Curation");
    expect(index).toContain("龙潭拾年策展");
  });

  it("expands the demo wiki to 30 curated entries", () => {
    expect(wikiEntries).toHaveLength(30);

    const counts = wikiEntries.reduce(
      (acc, entry) => {
        acc[entry.type] += 1;
        return acc;
      },
      { person: 0, space: 0, event: 0, theme: 0 }
    );

    expect(counts.person).toBeGreaterThanOrEqual(8);
    expect(counts.space).toBeGreaterThanOrEqual(7);
    expect(counts.event).toBeGreaterThanOrEqual(8);
    expect(counts.theme).toBeGreaterThanOrEqual(3);
  });

  it("removes the linked-source explainer from overview stats", async () => {
    const overview = await readFile("src/views/OverviewView.tsx", "utf8");

    expect(overview).not.toContain("已关联来源");
    expect(overview).not.toContain("archive-note");
    expect(overview).not.toContain("<strong>说明</strong>");
  });

  it("uses the village panorama and presents a cleaner animated graph surface", async () => {
    const overview = await readFile("src/views/OverviewView.tsx", "utf8");
    const graph = await readFile("src/components/KnowledgeGraph.tsx", "utf8");
    const styles = await readFile("src/styles.css", "utf8");

    expect(existsSync("public/assets/archive/longtan.jpg")).toBe(true);
    expect(overview).toContain("/assets/archive/longtan.jpg");
    expect(overview).toContain("策展关系图");
    expect(overview).not.toContain("人物、空间、事件、主题的策展关系");
    expect(overview).toContain("<span>事件 / 主题</span>");
    expect(overview).not.toContain("<span>事件</span>");
    expect(overview).not.toContain("<span>主题</span>");
    expect(graph).toContain("事件 / 主题");
    expect(graph).toContain("graph-filterbar");
    expect(graph).toContain("aria-pressed");
    expect(graph).toContain("setActiveLanes");
    expect(graph).toContain("layoutEntriesForActiveLanes");
    expect(graph).toContain("activeLanes.length");
    expect(graph).toContain("runForceLayout");
    expect(graph).toContain("graph-node-drift");
    expect(graph).toContain("graph-orbit");
    expect(graph).toContain("graph-flow-particle");
    expect(graph).toContain("graph-orbit-node");
    expect(graph).not.toContain("SINGLE_LANE_SLOTS");
    expect(graph).not.toContain("<strong>{count}</strong>");
    expect(styles).toContain(".graph-filter-button");
    expect(styles).toContain(".graph-node-drift");
    expect(styles).toContain(".graph-orbit-node");
    expect(styles).toContain("graph-node-drift");
    expect(styles).toContain("stroke-dashoffset");
    expect(graph).not.toContain("graph-lane-label");
    expect(graph).not.toContain("graph-cluster--theme");
    expect(styles).toContain(".graph-node--narrative");
    expect(styles).not.toContain(".graph-lane-label");
    expect(styles).not.toContain(".graph-cluster");
  });

  it("keeps the search panel focused without internal fallback hints or prompt presets", async () => {
    const askView = await readFile("src/views/AskView.tsx", "utf8");

    expect(askView).toContain("AI 搜索");
    expect(askView).not.toContain("AI 增强");
    expect(askView).not.toContain("自动兜底");
    expect(askView).not.toContain("快速模板查询");
    expect(askView).not.toContain("demoQuestions.map");
    expect(askView).not.toContain('useState("我想了解曾伟")');
  });

  it("wires archive images to a shared lightbox from overview, ask results, and wiki detail", async () => {
    const app = await readFile("src/App.tsx", "utf8");
    const overview = await readFile("src/views/OverviewView.tsx", "utf8");
    const resultCard = await readFile("src/components/ResultCard.tsx", "utf8");
    const wiki = await readFile("src/views/WikiView.tsx", "utf8");
    const lightboxExists = existsSync("src/components/ImageLightbox.tsx");

    expect(lightboxExists).toBe(true);
    expect(app).toContain("ImageLightbox");
    expect(app).toContain("selectedImage");
    expect(overview).toContain("onImageOpen");
    expect(resultCard).toContain("onImageOpen");
    expect(wiki).toContain("onImageOpen");
    expect(overview).toContain("image-open-button");
    expect(resultCard).toContain("image-open-button");
    expect(wiki).toContain("image-open-button");

    const styles = await readFile("src/styles.css", "utf8");
    expect(styles).toContain("height: 100dvh");
    expect(styles).toContain("overflow: hidden");
    expect(styles).toContain("grid-template-rows: minmax(0, 1fr) auto");
    expect(styles).toContain("height: 100%");
  });

  it("keeps wiki narratives visitor-facing instead of implementation-facing", () => {
    const narrative = wikiEntries.map((entry) => `${entry.summary}\n${entry.body}`).join("\n");

    expect(narrative).not.toMatch(/适合(输出|生成|作为)|生成(人物|活动|适合|该主题)|资料显示|输出/);
  });

});
