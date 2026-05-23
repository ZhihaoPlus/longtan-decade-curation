# Longtan Living Archive Design

## Product Definition

Longtan Living Archive, 龙潭活档案, is an AI-assisted local knowledge system for exploring ten years of people, spaces, events, images, and documents from Longtan village.

The product is not a static visualization page and not a generic chatbot. It turns the provided unstructured archive into a structured Wiki, then lets users explore it through search, Ask Longtan, relationship graphs, timelines, source evidence, and multimodal result cards.

Primary positioning:

> A talking ancient-village knowledge base: from archive, to Wiki, to AI-assisted exploration.

## Goals

- Present a high-end hackathon demo that feels like an interactive exhibition and a credible knowledge system.
- Index the provided archive broadly so the project can claim coverage of the material, while refining a smaller set of high-quality Wiki entries for the demo.
- Make Ask Longtan the primary differentiator: users ask natural questions and receive grounded answers with images, related entries, and source evidence.
- Keep the system stable for submission by limiting AI to retrieved Wiki/source context and providing template fallback answers.

## Non-Goals

- Do not fully hand-curate every file in the 1547-file archive before the deadline.
- Do not let the AI freely browse or interpret every raw file at runtime.
- Do not build a generic map-first tourism website.
- Do not make a pure image slideshow or pure relation graph without source traceability.

## Data Layers

### 1. Source Index

The source index covers the provided archive as broadly as possible. It scans local files under `资料/` and outputs `sources.json`.

Each source record should include:

- `id`
- `path`
- `filename`
- `type`: `docx`, `pdf`, `html`, `image`, or `other`
- `title`
- `textPreview`
- `years`
- `keywords`
- `imageMeta`, when applicable
- `relatedEntryIds`, when known

Purpose:

- Prove the archive has been systematically seen.
- Support source search.
- Provide evidence links for Ask Longtan and Wiki entries.
- Allow future expansion beyond the curated demo set.

### 2. Wiki Entries

The Wiki layer is curated for quality. The first demo should include roughly 25-35 entries across people, spaces, events, and themes.

Entry model:

```ts
type WikiEntry = {
  id: string
  type: "person" | "space" | "event" | "theme"
  title: string
  aliases?: string[]
  years: string[]
  summary: string
  body: string
  tags: string[]
  images: string[]
  sources: SourceRef[]
  relations: Relation[]
}

type SourceRef = {
  sourceId: string
  path: string
  type: "docx" | "pdf" | "html" | "image"
  quote?: string
  note: string
}

type Relation = {
  targetId: string
  type:
    | "created"
    | "hosts"
    | "participated_in"
    | "located_at"
    | "documents"
    | "related_to"
  evidence: string
}
```

Initial entry groups:

- People: 林正碌, 曾伟, 黄旭丹, 沈明辉, 思林, 小燕, 王青, 九九, 报大人, 刀哥, 钢子, Grace/春雪, 梅庄主.
- Spaces: 龙潭公益画室, 燕窝空间, 其祥居, 雲邊公社, 艺思谷, 金豆子漫画烤吧, 47树艺术中心, 龙吟台, 龙潭美术馆, 随喜咖啡/书店, 小梅桩.
- Events: 2015 人人都是艺术家进入屏南, 2017 龙潭文创复兴启动, 2019 龙潭模式集中报道, 2021 龙潭朋友局, 2022 龙潭音乐节/现代舞, 2024 年终总结, 2025 刺绣体验/小院访谈/自由共舞, 2026 戏院春晚/龙吟台广场/篝火晚会, 数字游民生活周.
- Themes: 文创复兴, 人人都是艺术家, 新村民, 空间改造, 朋友局, 数字游民, 艺术乡建, 非遗与古村.

## Ask Longtan

Ask Longtan is a grounded AI question-answering layer over the curated Wiki and source index.

Flow:

1. User asks a natural-language question.
2. Local retrieval searches Wiki entries and indexed sources.
3. The app builds a compact evidence context.
4. If an API key is available, the server calls the AI model and asks for structured JSON.
5. If the API call fails or no key is configured, the app returns a template answer from the retrieved entries.
6. The frontend renders a multimodal result card.

AI output shape:

```ts
type AskLongtanResult = {
  mode: "ai" | "template"
  query: string
  answerTitle: string
  answer: string
  resultType: "person" | "space" | "event" | "theme" | "mixed"
  relatedEntryIds: string[]
  sourceIds: string[]
  imageIds: string[]
  suggestedOutputs: SuggestedOutput[]
}

type SuggestedOutput = {
  id: string
  label: string
  description: string
  outputType: "bio" | "guide_script" | "relation_summary" | "route" | "style_summary"
}
```

Rules:

- AI must answer only from retrieved context.
- Every answer must show source evidence.
- If evidence is weak, answer with uncertainty and recommend related entries or sources.
- AI responses should be presentation-ready but not hide their source grounding.

Example person query:

User: `我想了解曾伟`

Output:

- Person summary.
- Representative image wall from related article image folders.
- Related content: 黑色诗稿 II 曾伟, 曾伟｜抽象诗集, 曾伟｜黑白诗集, 2020 年绘画日记, 山之眉目·曾伟丽江画展.
- Relationship network: 随喜文化, 龙潭艺术社群, 绘画, 诗稿, 展览.
- Source evidence links.
- Suggested outputs: 人物小传, 展览导览词, 作品风格摘要.

## User Experience

### Main Navigation

- 总览
- Wiki
- 关系图
- 时间线
- 资料来源
- Ask Longtan

### Overview

The overview introduces the product as an archive-to-knowledge system. It shows:

- A short product statement.
- Archive scale statistics.
- Curated Wiki entry count.
- A relationship graph preview.
- A ten-year timeline preview.
- Entry points into Ask Longtan.

### Ask Longtan

Ask Longtan is the primary demo flow.

The answer is a result package, not a chat bubble:

- Answer text.
- Image wall, when relevant.
- Related Wiki entries.
- Relationship mini-map or list.
- Source evidence.
- Suggested generated outputs.

Supported first-version question types:

- Person lookup: `王青是谁？`, `我想了解曾伟`
- Space lookup: `燕窝空间是什么？`
- Event lookup: `龙潭朋友局是什么？`
- Year lookup: `2021 年龙潭发生了什么？`
- Theme lookup: `艺术乡建在龙潭怎么体现？`
- Generation: `帮我生成一段 1 分钟龙潭导览词`

### Wiki Entry Page

Each entry page includes:

- Title, type, aliases, years, tags.
- Summary and body.
- Representative images.
- Related people, spaces, events, and themes.
- Source evidence.
- Actions to generate bio, guide script, relation summary, or route.

### Relationship Graph

The graph visualizes curated Wiki entries:

- Node types: person, space, event, theme.
- Node color follows the visual system.
- Node size indicates connection count.
- Clicking a node opens the Wiki entry card.
- Clicking an edge shows relation evidence.
- The graph can be filtered by year, type, and theme.

If dynamic layout becomes risky, use a fixed high-quality graph layout for the demo.

### Timeline

Timeline covers 2015-2026.

Interactions:

- Click a year to filter entries and images.
- Open event details.
- Jump from a timeline event to related graph nodes.

### Source Viewer

Every source evidence row is clickable.

Source Viewer opens in an in-app drawer or panel and shows:

- File name.
- Original local path.
- File type.
- Relevant text snippet, where available.
- Image preview, where applicable.
- Related Wiki entries.
- Action to open the original asset when practical.

For images, Source Viewer shows the image at useful size and preserves source path.

For docx, the app shows extracted text/snippets rather than relying on browser-native rendering.

## Visual Direction

Use the selected `山水档案馆` direction.

Characteristics:

- Dark museum-grade base.
- Rice-white typography.
- Wood, mineral gold, and muted teal accents.
- Restrained borders and grid texture.
- Real Longtan imagery as evidence and atmosphere.
- Relationship graph can use subtle glow, but the product should not become a generic neon tech dashboard.

## Technical Architecture

Recommended stack:

- Frontend: React + Vite.
- Styling: plain CSS or CSS modules with a small design-token layer.
- Data: generated JSON files under app data.
- Server/API: lightweight Node server or Vite dev middleware for Ask Longtan.
- AI: OpenAI-compatible API endpoint configured through environment variables.

Environment variables:

- `OPENAI_API_KEY`
- `OPENAI_BASE_URL`, optional
- `OPENAI_MODEL`, optional

Runtime flow:

- Frontend sends query to `/api/ask`.
- Server retrieves relevant entries/sources locally.
- Server calls AI only with retrieved context.
- Server validates/parses AI output.
- Server falls back to template output if the model fails.

## Delivery Priorities

With API available, the enhanced version is the target.

P0:

- Source indexing script.
- Curated Wiki JSON.
- Ask Longtan API with AI and template fallback.
- Multimodal result cards.
- Clickable source evidence and Source Viewer.
- Image wall for person/space/event answers.
- Overview page.

P1:

- Relationship graph interactions.
- Timeline filtering.
- Wiki detail page.
- Source search page.

P2:

- Space guide map.
- Rich graph animations.
- Automated generation of additional Wiki entries.
- More polished route generation.

## Demo Path

Primary demo:

1. Open overview and explain archive-to-Wiki-to-AI flow.
2. Ask: `我想了解曾伟`.
3. Show answer, image wall, related content, and sources.
4. Click a source image/article and open Source Viewer.
5. Ask: `燕窝空间和朋友局有什么关系？`.
6. Show relationship answer with related entries.
7. Open relationship graph or timeline to show the same knowledge visually.

Fallback demo:

If AI fails, switch to template mode without changing the UI. The result cards still render from the retrieved Wiki entries and sources.

## Acceptance Criteria

- The app can answer at least 8 curated demo questions.
- Each answer includes at least one source evidence item.
- Person answers can display relevant images when images are available.
- Clicking a source opens Source Viewer.
- Overview, Ask Longtan, and at least one visual exploration view are present.
- The app remains usable with no API key by using template fallback.
- The visual direction matches the approved 山水档案馆 style.
