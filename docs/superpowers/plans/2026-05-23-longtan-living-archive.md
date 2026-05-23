# Longtan Living Archive Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the enhanced hackathon version of Longtan Living Archive: an AI-assisted, source-grounded Wiki explorer for the provided Longtan archive.

**Architecture:** Create a React/Vite frontend plus a lightweight Express API. Local scripts scan `资料/` into a source index, curated Wiki entries drive the demo, and Ask Longtan retrieves local context before calling an OpenAI-compatible API with template fallback.

**Tech Stack:** React, TypeScript, Vite, Vitest, Express, Node.js, mammoth, pdf-parse, node-html-parser, lucide-react.

---

## File Structure

- Create `package.json`: npm scripts, runtime dependencies, dev dependencies.
- Create `index.html`, `tsconfig.json`, `vite.config.ts`: Vite React project setup.
- Create `scripts/build-source-index.mjs`: scans `资料/` and writes `public/data/sources.json`.
- Create `src/data/types.ts`: shared TypeScript interfaces.
- Create `src/data/wikiEntries.mjs`: curated first-version Wiki entries and relations for Node and Vite runtime imports.
- Create `src/data/wikiEntries.ts`: typed re-export for frontend TypeScript imports.
- Create `src/data/demoQuestions.ts`: curated demo prompts and expected fallback entry ids.
- Create `server/retrieval.mjs`: local ranking over Wiki entries and source index.
- Create `server/templateAnswers.mjs`: deterministic fallback result cards.
- Create `server/openaiClient.mjs`: OpenAI-compatible structured generation.
- Create `server/server.mjs`: Express static server and `/api/ask`.
- Create `src/api/askClient.ts`: frontend API client.
- Create `src/App.tsx`: view routing state and shared layout.
- Create `src/styles.css`: 山水档案馆 visual system and responsive layout.
- Create `src/components/SourceViewer.tsx`: clickable source detail drawer.
- Create `src/components/ResultCard.tsx`: multimodal Ask Longtan result renderer.
- Create `src/components/KnowledgeGraph.tsx`: fixed-layout relationship graph with click handlers.
- Create `src/views/OverviewView.tsx`, `src/views/AskView.tsx`, `src/views/WikiView.tsx`, `src/views/TimelineView.tsx`, `src/views/SourcesView.tsx`: app views.
- Create `tests/retrieval.test.mjs`, `tests/templateAnswers.test.mjs`, `tests/askApi.test.mjs`: focused backend tests.

## Task 1: Project Scaffold

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles.css`

- [ ] **Step 1: Create package metadata and scripts**

Add `package.json`:

```json
{
  "name": "longtan-living-archive",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1",
    "server": "node server/server.mjs",
    "build": "tsc && vite build",
    "test": "vitest run",
    "index:sources": "node scripts/build-source-index.mjs"
  },
  "dependencies": {
    "@vitejs/plugin-react": "^5.0.0",
    "cors": "^2.8.5",
    "express": "^4.19.2",
    "lucide-react": "^0.468.0",
    "mammoth": "^1.8.0",
    "node-html-parser": "^6.1.13",
    "pdf-parse": "^1.1.1",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "vite": "^6.0.0"
  },
  "devDependencies": {
    "@types/cors": "^2.8.17",
    "@types/express": "^4.17.21",
    "@types/node": "^22.10.2",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "typescript": "^5.7.2",
    "vitest": "^2.1.8"
  }
}
```

- [ ] **Step 2: Install dependencies**

Run: `npm install`

Expected: `node_modules` is created and npm exits with code 0.

- [ ] **Step 3: Add Vite/TypeScript config**

Add `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 5173
  }
});
```

Add `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["DOM", "DOM.Iterable", "ES2020"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "references": []
}
```

- [ ] **Step 4: Add HTML and minimal React app**

Add `index.html`:

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>龙潭活档案</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

Add `src/main.tsx`:

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

Add `src/App.tsx`:

```tsx
export default function App() {
  return (
    <main className="app-shell">
      <h1>龙潭活档案</h1>
      <p>Longtan Living Archive is starting.</p>
    </main>
  );
}
```

Add `src/styles.css`:

```css
:root {
  color: #f5efe3;
  background: #0f100d;
  font-family: Inter, "PingFang SC", "Microsoft YaHei", sans-serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
  background: #0f100d;
}

.app-shell {
  min-height: 100vh;
  padding: 40px;
}
```

- [ ] **Step 5: Verify scaffold**

Run: `npm run build`

Expected: TypeScript and Vite build complete with no errors.

## Task 2: Shared Types and Curated Wiki Data

**Files:**
- Create: `src/data/types.ts`
- Create: `src/data/wikiEntries.mjs`
- Create: `src/data/wikiEntries.ts`
- Create: `src/data/demoQuestions.ts`

- [ ] **Step 1: Define shared types**

Add `src/data/types.ts`:

```ts
export type EntryType = "person" | "space" | "event" | "theme";

export type SourceType = "docx" | "pdf" | "html" | "image" | "other";

export type RelationType =
  | "created"
  | "hosts"
  | "participated_in"
  | "located_at"
  | "documents"
  | "related_to";

export interface SourceRef {
  sourceId: string;
  path: string;
  type: SourceType;
  quote?: string;
  note: string;
}

export interface Relation {
  targetId: string;
  type: RelationType;
  evidence: string;
}

export interface WikiEntry {
  id: string;
  type: EntryType;
  title: string;
  aliases?: string[];
  years: string[];
  summary: string;
  body: string;
  tags: string[];
  images: string[];
  sources: SourceRef[];
  relations: Relation[];
}

export interface SourceIndexRecord {
  id: string;
  path: string;
  filename: string;
  type: SourceType;
  title: string;
  textPreview: string;
  years: string[];
  keywords: string[];
  relatedEntryIds: string[];
  imageMeta?: {
    width?: number;
    height?: number;
    format?: string;
  };
}

export interface SuggestedOutput {
  id: string;
  label: string;
  description: string;
  outputType: "bio" | "guide_script" | "relation_summary" | "route" | "style_summary";
}

export interface AskLongtanResult {
  mode: "ai" | "template";
  query: string;
  answerTitle: string;
  answer: string;
  resultType: EntryType | "mixed";
  relatedEntryIds: string[];
  sourceIds: string[];
  imageIds: string[];
  suggestedOutputs: SuggestedOutput[];
}
```

- [ ] **Step 2: Add curated Wiki entries as runtime data**

Add `src/data/wikiEntries.mjs`:

```js
export const wikiEntries = [
  {
    id: "person-zengwei",
    type: "person",
    title: "曾伟",
    aliases: ["曾伟｜抽象诗集", "黑色诗稿", "随喜文化"],
    years: ["2019", "2020", "2023"],
    summary: "艺术家、诗人、随喜文化创始人，资料中关联诗稿、绘画日记和多个展览页面。",
    body: "曾伟在资料中以艺术家、诗人与随喜文化创始人的身份出现。相关材料包括《黑色诗稿 II 曾伟》《曾伟｜抽象诗集》《曾伟｜黑白诗集》《很艰难的一年｜2020年曾伟的绘画日记》和《山之眉目·曾伟丽江画展》。",
    tags: ["艺术家", "诗稿", "绘画", "展览", "随喜文化"],
    images: [
      "/assets/archive/zengwei-1.jpg",
      "/assets/archive/zengwei-2.jpg",
      "/assets/archive/zengwei-3.jpg",
      "/assets/archive/zengwei-4.jpg"
    ],
    sources: [
      {
        sourceId: "source-zengwei-black-poems",
        path: "资料/黑 色 诗 稿 II 曾 伟.html",
        type: "html",
        note: "诗稿与作品介绍"
      },
      {
        sourceId: "source-zengwei-abstract",
        path: "资料/曾伟｜抽象_诗集.html",
        type: "html",
        note: "抽象诗集文章"
      },
      {
        sourceId: "source-zengwei-diary",
        path: "资料/很艰难的一年 _ 2020年曾伟的绘画日记.html",
        type: "html",
        note: "2020年绘画日记"
      }
    ],
    relations: [
      { targetId: "theme-art-community", type: "related_to", evidence: "多个展览和诗稿页面呈现其艺术创作。" }
    ]
  },
  {
    id: "person-wangqing",
    type: "person",
    title: "王青",
    aliases: ["其祥居主理人"],
    years: ["2018", "2026"],
    summary: "其祥居艺术空间主理人，2018年携家人定居龙潭。",
    body: "资料显示，王青曾是设计师，2018年携家人定居龙潭古村，并将自然教育、木艺、陶艺、披萨窑、家庭教育沙龙等实践带入其祥居。",
    tags: ["空间主理人", "其祥居", "木艺", "陶艺", "自然教育"],
    images: ["/assets/archive/bonfire.jpg"],
    sources: [
      {
        sourceId: "source-qixiangju-docx",
        path: "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/3龙潭其祥居艺术空间、主理人、经营项目介绍.docx",
        type: "docx",
        note: "其祥居空间、主理人与经营项目介绍"
      }
    ],
    relations: [
      { targetId: "space-qixiangju", type: "created", evidence: "文档介绍王青为其祥居艺术空间主理人。" },
      { targetId: "event-bonfire-2026", type: "related_to", evidence: "2026年其祥居篝火晚会图片资料。" }
    ]
  },
  {
    id: "space-qixiangju",
    type: "space",
    title: "其祥居",
    aliases: ["龙潭其祥居艺术空间"],
    years: ["2018", "2026"],
    summary: "集木艺、陶艺、披萨窑、音乐咖啡和客房于一体的复合艺术空间。",
    body: "其祥居坐落在溪尾千年古廊桥旁，是典型明式土木建筑改造出的复合空间，承接住宿、团建、游学、小型音乐会、陶艺体验、木艺体验和意式窑烤披萨。",
    tags: ["空间", "手作", "陶艺", "木艺", "古村生活"],
    images: ["/assets/archive/bonfire.jpg"],
    sources: [
      {
        sourceId: "source-qixiangju-docx",
        path: "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/3龙潭其祥居艺术空间、主理人、经营项目介绍.docx",
        type: "docx",
        note: "空间介绍和体验服务"
      }
    ],
    relations: [
      { targetId: "person-wangqing", type: "related_to", evidence: "王青为其祥居主理人。" },
      { targetId: "theme-space-renewal", type: "related_to", evidence: "老宅改造为复合文创空间。" }
    ]
  },
  {
    id: "space-yanwo",
    type: "space",
    title: "燕窝空间",
    aliases: ["燕窝", "溪涧餐厅"],
    years: ["2017", "2021", "2025"],
    summary: "龙潭新村民、朋友局与深度体验的重要空间节点。",
    body: "燕窝空间在资料中关联思林、小燕、农场、溪涧餐厅、龙潭朋友局、小院访谈和刺绣体验，是龙潭社区交流与深度体验的重要入口。",
    tags: ["空间", "新村民", "朋友局", "农场", "深度体验"],
    images: [
      "/assets/archive/yanwo-space.jpg",
      "/assets/archive/yanwo-interview.jpg",
      "/assets/archive/yanwo-embroidery.jpg"
    ],
    sources: [
      {
        sourceId: "source-dream-planet-docx",
        path: "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/造梦星球及空间和主人介绍-报订版.docx",
        type: "docx",
        note: "燕窝空间与主人介绍"
      },
      {
        sourceId: "source-friends-8-docx",
        path: "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/第8期龙潭朋友局活动记录文档.docx",
        type: "docx",
        note: "朋友局与燕窝经营者资料"
      }
    ],
    relations: [
      { targetId: "person-silin", type: "related_to", evidence: "资料中提及思林和爱人小燕经营燕窝空间和农场。" },
      { targetId: "event-longtan-friends", type: "hosts", evidence: "朋友局记录中出现燕窝空间相关人物与活动。" }
    ]
  },
  {
    id: "person-silin",
    type: "person",
    title: "思林",
    aliases: ["燕窝空间经营者"],
    years: ["2019", "2021", "2023"],
    summary: "2019年因乡村考察来到龙潭，后与小燕定居并经营燕窝空间和农场。",
    body: "思林在人物志和朋友局资料中作为乡村生活实践者出现。他关注乡村自我实现、人与人的支持，以及乡村不同发展方式。",
    tags: ["新村民", "燕窝空间", "农场", "朋友局"],
    images: ["/assets/archive/yanwo-space.jpg"],
    sources: [
      {
        sourceId: "source-silin-profile",
        path: "资料/资料库/思林：在龙潭里，重新学习当一位农民｜X++ 人物志.html",
        type: "html",
        note: "人物志文章"
      },
      {
        sourceId: "source-friends-8-docx",
        path: "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/第8期龙潭朋友局活动记录文档.docx",
        type: "docx",
        note: "朋友局活动记录"
      }
    ],
    relations: [
      { targetId: "space-yanwo", type: "related_to", evidence: "资料中提及经营燕窝空间和农场。" },
      { targetId: "event-longtan-friends", type: "participated_in", evidence: "第8期朋友局记录中出现个人介绍。" }
    ]
  },
  {
    id: "event-longtan-friends",
    type: "event",
    title: "龙潭朋友局",
    aliases: ["朋友局"],
    years: ["2021", "2023"],
    summary: "龙潭新村民、游客和朋友之间进行深度交流的社区活动机制。",
    body: "龙潭朋友局被设计为高质量交流场域，通过平等发言和主题讨论连接新村民、消费者和外部朋友，回应龙潭社区交流常态化的需求。",
    tags: ["社区交流", "朋友局", "主题局", "新村民"],
    images: ["/assets/archive/friends-2021.jpg"],
    sources: [
      {
        sourceId: "source-friends-culture-docx",
        path: "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/相关资料/龙潭文化交流常态化及国际化0511.docx",
        type: "docx",
        note: "朋友局项目背景和目标"
      },
      {
        sourceId: "source-friends-8-docx",
        path: "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/第8期龙潭朋友局活动记录文档.docx",
        type: "docx",
        note: "第8期朋友局记录"
      }
    ],
    relations: [
      { targetId: "space-yanwo", type: "related_to", evidence: "朋友局资料和燕窝空间人物资料相互关联。" },
      { targetId: "theme-new-villagers", type: "related_to", evidence: "朋友局关注新村民与社区交流。" }
    ]
  },
  {
    id: "theme-art-community",
    type: "theme",
    title: "龙潭艺术社群",
    aliases: ["艺术乡建", "文创社群"],
    years: ["2015", "2017", "2019", "2025"],
    summary: "以艺术教育、空间改造、展览和社区交流共同形成的龙潭文创生态。",
    body: "资料中的龙潭艺术社群由公益画室、艺术家、新村民、展览、诗稿、空间运营和社区活动共同构成，是龙潭文创复兴的重要表现。",
    tags: ["艺术乡建", "文创复兴", "社区"],
    images: ["/assets/archive/yisigu.jpg"],
    sources: [
      {
        sourceId: "source-guide-detail",
        path: "资料/龙潭里导览（详尽版）.docx",
        type: "docx",
        note: "龙潭文创模式和导览资料"
      }
    ],
    relations: [
      { targetId: "person-zengwei", type: "related_to", evidence: "曾伟相关艺术文章属于龙潭艺术内容生产。" },
      { targetId: "event-revival-2017", type: "related_to", evidence: "2017年龙潭文创复兴启动。" }
    ]
  },
  {
    id: "event-revival-2017",
    type: "event",
    title: "2017 龙潭文创复兴启动",
    aliases: ["龙潭复兴", "文创推进乡村振兴"],
    years: ["2017"],
    summary: "龙潭里于2017年5月启动文创推进乡村振兴项目。",
    body: "导览资料显示，龙潭里于2017年5月启动文创推进乡村振兴项目，吸引国内外新移民修复古村并带来新的生活方式与经营理念。",
    tags: ["2017", "文创复兴", "乡村振兴"],
    images: ["/assets/archive/yanwo-space.jpg"],
    sources: [
      {
        sourceId: "source-guide-detail",
        path: "资料/龙潭里导览（详尽版）.docx",
        type: "docx",
        quote: "龙潭里于2017年5月启动文创推进乡村振兴项目",
        note: "导览详尽版中的复兴时间线"
      }
    ],
    relations: [
      { targetId: "theme-art-community", type: "related_to", evidence: "文创复兴带动艺术社群形成。" },
      { targetId: "space-yanwo", type: "related_to", evidence: "2017年后多个新空间被认领与改造。" }
    ]
  }
];
```

- [ ] **Step 3: Add typed frontend re-export**

Add `src/data/wikiEntries.ts`:

```ts
import type { WikiEntry } from "./types";
import { wikiEntries as rawEntries } from "./wikiEntries.mjs";

export const wikiEntries = rawEntries as WikiEntry[];
```

- [ ] **Step 4: Add curated demo questions**

Add `src/data/demoQuestions.ts`:

```ts
export const demoQuestions = [
  {
    query: "我想了解曾伟",
    entryIds: ["person-zengwei"]
  },
  {
    query: "王青是谁？她和龙潭有什么关系？",
    entryIds: ["person-wangqing", "space-qixiangju"]
  },
  {
    query: "燕窝空间和朋友局有什么关系？",
    entryIds: ["space-yanwo", "event-longtan-friends", "person-silin"]
  },
  {
    query: "2017 年为什么是龙潭的重要节点？",
    entryIds: ["event-revival-2017", "theme-art-community"]
  },
  {
    query: "帮我生成一段 1 分钟龙潭导览词",
    entryIds: ["event-revival-2017", "theme-art-community", "space-yanwo", "event-longtan-friends"]
  }
];
```

- [ ] **Step 5: Build to catch type errors**

Run: `npm run build`

Expected: build passes; if image paths do not exist yet, Vite still compiles because they are string data.

## Task 3: Archive Assets for Demo Images

**Files:**
- Create directory: `public/assets/archive`
- Copy source images from `资料/`

- [ ] **Step 1: Create public asset directory**

Run: `New-Item -ItemType Directory -Force -Path public/assets/archive`

Expected: directory exists.

- [ ] **Step 2: Copy representative images**

Run these PowerShell commands:

```powershell
Copy-Item -LiteralPath "资料\黑 色 诗 稿 II 曾 伟_files\640" -Destination "public\assets\archive\zengwei-1.jpg" -Force
Copy-Item -LiteralPath "资料\曾伟｜抽象_诗集_files\640" -Destination "public\assets\archive\zengwei-2.jpg" -Force
Copy-Item -LiteralPath "资料\很艰难的一年 _ 2020年曾伟的绘画日记_files\640" -Destination "public\assets\archive\zengwei-3.jpg" -Force
Copy-Item -LiteralPath "资料\山之眉目·曾伟丽江画展_files\640" -Destination "public\assets\archive\zengwei-4.jpg" -Force
Copy-Item -LiteralPath "资料\资料库\龙潭关键信息\空间介绍\空间完整资料\2燕窝照片\燕窝空间.jpg" -Destination "public\assets\archive\yanwo-space.jpg" -Force
Copy-Item -LiteralPath "资料\2025_12_10_13_燕窝-小院访谈.JPG" -Destination "public\assets\archive\yanwo-interview.jpg" -Force
Copy-Item -LiteralPath "资料\2025_02_06_燕窝-刺绣体验.JPG" -Destination "public\assets\archive\yanwo-embroidery.jpg" -Force
Copy-Item -LiteralPath "资料\微信图片_20260520其祥居-篝火晚会.jpg" -Destination "public\assets\archive\bonfire.jpg" -Force
Copy-Item -LiteralPath "资料\资料库\龙潭关键信息\空间介绍\空间完整资料\5九九照片\2025艺思谷山居外观.jpg" -Destination "public\assets\archive\yisigu.jpg" -Force
Copy-Item -LiteralPath "资料\资料库\龙潭关键信息\龙潭活动\2龙潭朋友局\朋友局图片\微信图片_20210510204859.jpg" -Destination "public\assets\archive\friends-2021.jpg" -Force
```

Expected: all destination files exist under `public/assets/archive`.

- [ ] **Step 3: Verify static asset paths**

Run: `Get-ChildItem public\assets\archive | Select-Object Name,Length`

Expected: the copied image names appear and have non-zero length.

## Task 4: Source Index Script

**Files:**
- Create: `scripts/build-source-index.mjs`
- Generate: `public/data/sources.json`

- [ ] **Step 1: Write source index script**

Add `scripts/build-source-index.mjs`:

```js
import fs from "node:fs/promises";
import path from "node:path";
import mammoth from "mammoth";
import pdf from "pdf-parse";
import { parse } from "node-html-parser";

const ROOT = path.resolve("资料");
const OUT_DIR = path.resolve("public/data");
const OUT_FILE = path.join(OUT_DIR, "sources.json");

const TYPE_BY_EXT = new Map([
  [".docx", "docx"],
  [".pdf", "pdf"],
  [".html", "html"],
  [".jpg", "image"],
  [".jpeg", "image"],
  [".png", "image"],
  [".webp", "image"]
]);

function stableId(input) {
  return "source-" + Buffer.from(input).toString("base64url").slice(0, 32);
}

function compact(text, length = 500) {
  return String(text || "").replace(/\s+/g, " ").trim().slice(0, length);
}

function yearsFrom(text) {
  return Array.from(new Set(String(text).match(/20\d{2}/g) || [])).sort();
}

function keywordsFrom(text) {
  const candidates = ["龙潭", "朋友局", "燕窝", "其祥居", "曾伟", "王青", "艺术", "文创", "空间", "春晚", "导览", "数字游民"];
  return candidates.filter((word) => String(text).includes(word));
}

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else files.push(full);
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
    return "";
  } catch {
    return "";
  }
}

function inferType(file) {
  const ext = path.extname(file).toLowerCase();
  return TYPE_BY_EXT.get(ext) || "other";
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const files = (await walk(ROOT)).filter((file) => inferType(file) !== "other");
  const records = [];
  for (const file of files) {
    const relativePath = path.relative(process.cwd(), file).replaceAll(path.sep, "/");
    const filename = path.basename(file);
    const type = inferType(file);
    const rawText = await extractText(file, type);
    const searchableText = `${filename} ${rawText}`;
    records.push({
      id: stableId(relativePath),
      path: relativePath,
      filename,
      type,
      title: filename.replace(/\.[^.]+$/, ""),
      textPreview: compact(rawText || filename),
      years: yearsFrom(searchableText),
      keywords: keywordsFrom(searchableText),
      relatedEntryIds: []
    });
  }
  await fs.writeFile(OUT_FILE, JSON.stringify(records, null, 2), "utf8");
  console.log(`Wrote ${records.length} source records to ${OUT_FILE}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
```

- [ ] **Step 2: Run source index script**

Run: `npm run index:sources`

Expected: console prints `Wrote N source records to ...sources.json` where `N` is greater than 100.

- [ ] **Step 3: Inspect generated source index**

Run: `Get-Content public\data\sources.json -TotalCount 20`

Expected: JSON starts with an array of source records containing `id`, `path`, `filename`, and `type`.

## Task 5: Retrieval Engine

**Files:**
- Create: `server/retrieval.mjs`
- Create: `tests/retrieval.test.mjs`

- [ ] **Step 1: Write failing retrieval tests**

Add `tests/retrieval.test.mjs`:

```js
import { describe, expect, it } from "vitest";
import { rankEntries, rankSources } from "../server/retrieval.mjs";

const entries = [
  { id: "person-zengwei", title: "曾伟", aliases: ["黑色诗稿"], summary: "艺术家和诗人", tags: ["艺术家"], body: "随喜文化" },
  { id: "space-yanwo", title: "燕窝空间", aliases: ["燕窝"], summary: "朋友局空间", tags: ["空间"], body: "思林 小燕" }
];

const sources = [
  { id: "source-a", title: "黑 色 诗 稿 II 曾 伟", filename: "黑 色 诗 稿 II 曾 伟.html", textPreview: "曾伟 诗稿", keywords: ["曾伟"], path: "资料/a.html" },
  { id: "source-b", title: "燕窝空间", filename: "燕窝空间.jpg", textPreview: "小院访谈", keywords: ["燕窝"], path: "资料/b.jpg" }
];

describe("retrieval ranking", () => {
  it("ranks exact person name first", () => {
    const result = rankEntries("我想了解曾伟", entries);
    expect(result[0].id).toBe("person-zengwei");
  });

  it("ranks source by title and preview", () => {
    const result = rankSources("黑色诗稿 曾伟", sources);
    expect(result[0].id).toBe("source-a");
  });
});
```

- [ ] **Step 2: Run test and verify it fails**

Run: `npx vitest run tests/retrieval.test.mjs`

Expected: FAIL because `server/retrieval.mjs` does not exist.

- [ ] **Step 3: Implement retrieval**

Add `server/retrieval.mjs`:

```js
function tokens(input) {
  const text = String(input || "").toLowerCase();
  const zh = Array.from(new Set(text.match(/[\u4e00-\u9fa5]{2,}/g) || []));
  const latin = Array.from(new Set(text.match(/[a-z0-9_+-]{2,}/g) || []));
  return [...zh, ...latin];
}

function scoreText(queryTokens, fields) {
  const joined = fields.filter(Boolean).join(" ").toLowerCase();
  let score = 0;
  for (const token of queryTokens) {
    if (joined.includes(token)) score += token.length >= 3 ? 3 : 2;
  }
  return score;
}

export function rankEntries(query, entries, limit = 6) {
  const queryTokens = tokens(query);
  return entries
    .map((entry) => {
      const score = scoreText(queryTokens, [
        entry.title,
        ...(entry.aliases || []),
        entry.summary,
        entry.body,
        ...(entry.tags || [])
      ]);
      return { ...entry, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, "zh-CN"))
    .slice(0, limit);
}

export function rankSources(query, sources, limit = 8) {
  const queryTokens = tokens(query);
  return sources
    .map((source) => {
      const score = scoreText(queryTokens, [
        source.title,
        source.filename,
        source.textPreview,
        ...(source.keywords || []),
        source.path
      ]);
      return { ...source, score };
    })
    .filter((source) => source.score > 0)
    .sort((a, b) => b.score - a.score || a.filename.localeCompare(b.filename, "zh-CN"))
    .slice(0, limit);
}

export function retrieveContext(query, entries, sources) {
  const rankedEntries = rankEntries(query, entries, 6);
  const rankedSources = rankSources(query, sources, 10);
  const entrySourceIds = new Set(rankedEntries.flatMap((entry) => (entry.sources || []).map((source) => source.sourceId)));
  const mergedSources = [
    ...rankedSources,
    ...sources.filter((source) => entrySourceIds.has(source.id))
  ];
  const dedupedSources = Array.from(new Map(mergedSources.map((source) => [source.id, source])).values()).slice(0, 10);
  return {
    entries: rankedEntries,
    sources: dedupedSources
  };
}
```

- [ ] **Step 4: Run retrieval tests**

Run: `npx vitest run tests/retrieval.test.mjs`

Expected: PASS.

## Task 6: Template Fallback Answers

**Files:**
- Create: `server/templateAnswers.mjs`
- Create: `tests/templateAnswers.test.mjs`

- [ ] **Step 1: Write failing fallback tests**

Add `tests/templateAnswers.test.mjs`:

```js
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
});
```

- [ ] **Step 2: Run test and verify it fails**

Run: `npx vitest run tests/templateAnswers.test.mjs`

Expected: FAIL because `server/templateAnswers.mjs` does not exist.

- [ ] **Step 3: Implement template answer builder**

Add `server/templateAnswers.mjs`:

```js
function outputSuggestions(type) {
  if (type === "person") {
    return [
      { id: "bio", label: "人物小传", description: "生成适合展陈和公众号的 150 字人物介绍。", outputType: "bio" },
      { id: "guide", label: "导览讲解词", description: "生成 30 秒口播，适合现场讲解。", outputType: "guide_script" },
      { id: "relation", label: "关系摘要", description: "解释这个人与空间、事件和主题的连接。", outputType: "relation_summary" }
    ];
  }
  if (type === "space") {
    return [
      { id: "guide", label: "空间导览词", description: "生成适合参观动线的讲解词。", outputType: "guide_script" },
      { id: "relation", label: "关系摘要", description: "解释空间连接的人物与事件。", outputType: "relation_summary" }
    ];
  }
  return [
    { id: "summary", label: "关系摘要", description: "生成该条目的关系说明。", outputType: "relation_summary" },
    { id: "route", label: "主题路线", description: "根据相关条目生成参观路线。", outputType: "route" }
  ];
}

export function buildTemplateAnswer(query, context) {
  const primary = context.entries[0];
  if (!primary) {
    return {
      mode: "template",
      query,
      answerTitle: "当前资料库没有找到明确证据",
      answer: "我没有在当前 Wiki 条目和资料索引中找到足够可靠的证据。可以换一个人物、空间、事件或年份继续查询。",
      resultType: "mixed",
      relatedEntryIds: [],
      sourceIds: [],
      imageIds: [],
      suggestedOutputs: []
    };
  }

  const relatedEntryIds = Array.from(new Set(context.entries.map((entry) => entry.id)));
  const sourceIds = Array.from(new Set([
    ...(primary.sources || []).map((source) => source.sourceId),
    ...context.sources.map((source) => source.id)
  ])).slice(0, 8);
  const imageIds = Array.from(new Set(context.entries.flatMap((entry) => entry.images || []))).slice(0, 8);
  const relationText = (primary.relations || []).length
    ? ` 相关连接包括：${primary.relations.map((relation) => relation.targetId).join("、")}。`
    : "";

  return {
    mode: "template",
    query,
    answerTitle: `${primary.title}：${primary.summary}`,
    answer: `${primary.body || primary.summary}${relationText}`,
    resultType: primary.type,
    relatedEntryIds,
    sourceIds,
    imageIds,
    suggestedOutputs: outputSuggestions(primary.type)
  };
}
```

- [ ] **Step 4: Run template tests**

Run: `npx vitest run tests/templateAnswers.test.mjs`

Expected: PASS.

## Task 7: OpenAI Client and Ask API

**Files:**
- Create: `server/openaiClient.mjs`
- Create: `server/server.mjs`
- Create: `tests/askApi.test.mjs`

- [ ] **Step 1: Write API fallback test**

Add `tests/askApi.test.mjs`:

```js
import { describe, expect, it } from "vitest";
import { answerQuestion } from "../server/server.mjs";

const entries = [
  {
    id: "person-wangqing",
    type: "person",
    title: "王青",
    aliases: ["其祥居主理人"],
    summary: "其祥居艺术空间主理人。",
    body: "王青曾是设计师，2018年携家人定居龙潭。",
    tags: ["其祥居"],
    images: ["/assets/archive/bonfire.jpg"],
    sources: [{ sourceId: "source-qixiangju-docx", path: "资料/qixiangju.docx", type: "docx", note: "其祥居介绍" }],
    relations: []
  }
];

const sources = [
  { id: "source-qixiangju-docx", title: "其祥居介绍", filename: "qixiangju.docx", textPreview: "王青 其祥居", keywords: ["王青"], path: "资料/qixiangju.docx" }
];

describe("ask api core", () => {
  it("falls back to template mode without api key", async () => {
    const result = await answerQuestion("王青是谁", { entries, sources, apiKey: "" });
    expect(result.mode).toBe("template");
    expect(result.answerTitle).toContain("王青");
    expect(result.sourceIds).toContain("source-qixiangju-docx");
  });
});
```

- [ ] **Step 2: Run test and verify it fails**

Run: `npx vitest run tests/askApi.test.mjs`

Expected: FAIL because `server/server.mjs` does not exist.

- [ ] **Step 3: Implement OpenAI-compatible client**

Add `server/openaiClient.mjs`:

```js
export async function callOpenAI({ apiKey, baseUrl, model, query, context }) {
  if (!apiKey) return null;
  const endpoint = `${baseUrl || "https://api.openai.com/v1"}/chat/completions`;
  const messages = [
    {
      role: "system",
      content: [
        "You answer only from the provided Longtan archive context.",
        "Return strict JSON with keys: answerTitle, answer, resultType, relatedEntryIds, sourceIds, imageIds, suggestedOutputs.",
        "If evidence is weak, say so in answer."
      ].join(" ")
    },
    {
      role: "user",
      content: JSON.stringify({ query, context }, null, 2)
    }
  ];
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: model || "gpt-4.1-mini",
      temperature: 0.3,
      messages
    })
  });
  if (!response.ok) {
    throw new Error(`OpenAI request failed: ${response.status}`);
  }
  const payload = await response.json();
  const content = payload.choices?.[0]?.message?.content || "";
  const jsonStart = content.indexOf("{");
  const jsonEnd = content.lastIndexOf("}");
  if (jsonStart === -1 || jsonEnd === -1) {
    throw new Error("OpenAI response did not contain JSON");
  }
  return JSON.parse(content.slice(jsonStart, jsonEnd + 1));
}
```

- [ ] **Step 4: Implement Express server and answer core**

Add `server/server.mjs`:

```js
import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { retrieveContext } from "./retrieval.mjs";
import { buildTemplateAnswer } from "./templateAnswers.mjs";
import { callOpenAI } from "./openaiClient.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function loadSources() {
  const file = path.join(ROOT, "public/data/sources.json");
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

async function loadWikiEntries() {
  const module = await import("../src/data/wikiEntries.mjs");
  return module.wikiEntries;
}

export async function answerQuestion(query, options = {}) {
  const entries = options.entries || await loadWikiEntries();
  const sources = options.sources || loadSources();
  const context = retrieveContext(query, entries, sources);
  const apiKey = options.apiKey ?? process.env.OPENAI_API_KEY;
  if (apiKey) {
    try {
      const ai = await callOpenAI({
        apiKey,
        baseUrl: process.env.OPENAI_BASE_URL,
        model: process.env.OPENAI_MODEL,
        query,
        context
      });
      if (ai) {
        return {
          mode: "ai",
          query,
          answerTitle: ai.answerTitle,
          answer: ai.answer,
          resultType: ai.resultType || context.entries[0]?.type || "mixed",
          relatedEntryIds: ai.relatedEntryIds || context.entries.map((entry) => entry.id),
          sourceIds: ai.sourceIds || context.sources.map((source) => source.id),
          imageIds: ai.imageIds || context.entries.flatMap((entry) => entry.images || []),
          suggestedOutputs: ai.suggestedOutputs || []
        };
      }
    } catch (error) {
      console.warn(error.message);
    }
  }
  return buildTemplateAnswer(query, context);
}

export function createServer() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: "1mb" }));
  app.use(express.static(path.join(ROOT, "dist")));
  app.use("/assets", express.static(path.join(ROOT, "public/assets")));
  app.use("/data", express.static(path.join(ROOT, "public/data")));

  app.post("/api/ask", async (req, res) => {
    const query = String(req.body?.query || "").trim();
    if (!query) {
      res.status(400).json({ error: "query is required" });
      return;
    }
    const result = await answerQuestion(query);
    res.json(result);
  });

  app.get("/api/sources/:id", (req, res) => {
    const source = loadSources().find((item) => item.id === req.params.id);
    if (!source) {
      res.status(404).json({ error: "source not found" });
      return;
    }
    res.json(source);
  });

  return app;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 8787);
  createServer().listen(port, () => {
    console.log(`Longtan Living Archive server running on http://127.0.0.1:${port}`);
  });
}
```

- [ ] **Step 5: Run API tests**

Run: `npx vitest run tests/askApi.test.mjs`

Expected: PASS.

## Task 8: Frontend Ask Client and Result Card

**Files:**
- Create: `src/api/askClient.ts`
- Create: `src/components/ResultCard.tsx`
- Create: `src/components/SourceViewer.tsx`

- [ ] **Step 1: Create Ask API client**

Add `src/api/askClient.ts`:

```ts
import type { AskLongtanResult } from "../data/types";

export async function askLongtan(query: string): Promise<AskLongtanResult> {
  const response = await fetch("/api/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query })
  });
  if (!response.ok) {
    throw new Error(`Ask Longtan failed: ${response.status}`);
  }
  return response.json();
}
```

- [ ] **Step 2: Create Source Viewer component**

Add `src/components/SourceViewer.tsx`:

```tsx
import type { SourceIndexRecord } from "../data/types";

interface SourceViewerProps {
  source: SourceIndexRecord | null;
  onClose: () => void;
}

export function SourceViewer({ source, onClose }: SourceViewerProps) {
  if (!source) return null;
  const isImage = source.type === "image";
  return (
    <aside className="source-viewer">
      <button className="icon-button" onClick={onClose} aria-label="关闭来源详情">×</button>
      <p className="eyebrow">Source Evidence</p>
      <h2>{source.title}</h2>
      <p className="source-path">{source.path}</p>
      {isImage ? <img className="source-preview-image" src={`/${source.path}`} alt={source.title} /> : null}
      <div className="source-preview-text">{source.textPreview || "该来源暂时只有文件名和路径索引。"}</div>
      <div className="source-meta">
        <span>{source.type}</span>
        {source.years.map((year) => <span key={year}>{year}</span>)}
      </div>
    </aside>
  );
}
```

- [ ] **Step 3: Create multimodal ResultCard**

Add `src/components/ResultCard.tsx`:

```tsx
import type { AskLongtanResult, SourceIndexRecord, WikiEntry } from "../data/types";

interface ResultCardProps {
  result: AskLongtanResult;
  entries: WikiEntry[];
  sources: SourceIndexRecord[];
  onSourceClick: (source: SourceIndexRecord) => void;
}

export function ResultCard({ result, entries, sources, onSourceClick }: ResultCardProps) {
  const relatedEntries = entries.filter((entry) => result.relatedEntryIds.includes(entry.id));
  const relatedSources = sources.filter((source) => result.sourceIds.includes(source.id));
  const images = result.imageIds.slice(0, 6);

  return (
    <article className="result-card">
      <header className="result-head">
        <span>回答模式：{result.mode === "ai" ? "AI 增强" : "模板兜底"}</span>
        <span>来源：{relatedSources.length} 条</span>
      </header>
      <div className="result-body">
        <h2>{result.answerTitle}</h2>
        <p className="answer-text">{result.answer}</p>
        {images.length ? (
          <div className="image-wall">
            {images.map((src) => <img key={src} src={src} alt={result.answerTitle} />)}
          </div>
        ) : null}
        <section className="result-section">
          <h3>关联 Wiki 条目</h3>
          <div className="chips">
            {relatedEntries.map((entry) => <span key={entry.id}>{entry.title}</span>)}
          </div>
        </section>
        <section className="result-section">
          <h3>来源证据</h3>
          <div className="source-list">
            {relatedSources.map((source) => (
              <button key={source.id} className="source-row" onClick={() => onSourceClick(source)}>
                <strong>{source.title}</strong>
                <span>{source.path}</span>
              </button>
            ))}
          </div>
        </section>
        <section className="action-grid">
          {result.suggestedOutputs.map((action) => (
            <button key={action.id} className="output-action">
              <strong>{action.label}</strong>
              <span>{action.description}</span>
            </button>
          ))}
        </section>
      </div>
    </article>
  );
}
```

- [ ] **Step 4: Build to verify components compile**

Run: `npm run build`

Expected: PASS after components are imported by a view in a later task; unused components still type-check if included by TypeScript.

## Task 9: App Views and Navigation

**Files:**
- Modify: `src/App.tsx`
- Create: `src/views/OverviewView.tsx`
- Create: `src/views/AskView.tsx`
- Create: `src/views/WikiView.tsx`
- Create: `src/views/TimelineView.tsx`
- Create: `src/views/SourcesView.tsx`

- [ ] **Step 1: Create overview view**

Add `src/views/OverviewView.tsx`:

```tsx
import { wikiEntries } from "../data/wikiEntries";

export function OverviewView({ onAsk }: { onAsk: () => void }) {
  const people = wikiEntries.filter((entry) => entry.type === "person").length;
  const spaces = wikiEntries.filter((entry) => entry.type === "space").length;
  const events = wikiEntries.filter((entry) => entry.type === "event").length;
  return (
    <section className="overview-grid">
      <div className="hero-copy">
        <p className="eyebrow">Longtan Living Archive</p>
        <h1>一个会说话的古镇知识库</h1>
        <p>把龙潭十年资料从原始文档、图片和文章转化为可追溯、可提问、可视化的地方知识系统。</p>
        <button className="primary-button" onClick={onAsk}>Ask Longtan</button>
      </div>
      <div className="metric-panel">
        <div><strong>{wikiEntries.length}</strong><span>精选 Wiki 条目</span></div>
        <div><strong>{people}</strong><span>人物</span></div>
        <div><strong>{spaces}</strong><span>空间</span></div>
        <div><strong>{events}</strong><span>事件</span></div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create Ask view**

Add `src/views/AskView.tsx`:

```tsx
import { useMemo, useState } from "react";
import { askLongtan } from "../api/askClient";
import { wikiEntries } from "../data/wikiEntries";
import type { AskLongtanResult, SourceIndexRecord } from "../data/types";
import { ResultCard } from "../components/ResultCard";
import { SourceViewer } from "../components/SourceViewer";

const exampleQueries = [
  "我想了解曾伟",
  "王青是谁？她和龙潭有什么关系？",
  "燕窝空间和朋友局有什么关系？",
  "2017 年为什么是龙潭的重要节点？"
];

export function AskView({ sources }: { sources: SourceIndexRecord[] }) {
  const [query, setQuery] = useState("我想了解曾伟");
  const [result, setResult] = useState<AskLongtanResult | null>(null);
  const [activeSource, setActiveSource] = useState<SourceIndexRecord | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const sourceMap = useMemo(() => new Map(sources.map((source) => [source.id, source])), [sources]);

  async function submit(nextQuery = query) {
    setQuery(nextQuery);
    setIsLoading(true);
    try {
      setResult(await askLongtan(nextQuery));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="ask-layout">
      <aside className="ask-sidebar">
        <p className="eyebrow">Ask the archive</p>
        <h1>和龙潭十年资料对话</h1>
        <textarea value={query} onChange={(event) => setQuery(event.target.value)} />
        <button className="primary-button" onClick={() => submit()} disabled={isLoading}>
          {isLoading ? "生成中..." : "生成有来源的回答"}
        </button>
        <div className="example-list">
          {exampleQueries.map((item) => (
            <button key={item} onClick={() => submit(item)}>{item}</button>
          ))}
        </div>
      </aside>
      <main className="ask-result">
        {result ? (
          <ResultCard
            result={result}
            entries={wikiEntries}
            sources={result.sourceIds.map((id) => sourceMap.get(id)).filter(Boolean) as SourceIndexRecord[]}
            onSourceClick={setActiveSource}
          />
        ) : (
          <div className="empty-state">选择一个示例问题开始。</div>
        )}
      </main>
      <SourceViewer source={activeSource} onClose={() => setActiveSource(null)} />
    </section>
  );
}
```

- [ ] **Step 3: Create placeholder views for Wiki, Timeline, Sources**

Add `src/views/WikiView.tsx`:

```tsx
import { wikiEntries } from "../data/wikiEntries";

export function WikiView() {
  return (
    <section className="list-view">
      <h1>Wiki 条目</h1>
      <div className="entry-grid">
        {wikiEntries.map((entry) => (
          <article key={entry.id} className="entry-card">
            <p className="eyebrow">{entry.type}</p>
            <h2>{entry.title}</h2>
            <p>{entry.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
```

Add `src/views/TimelineView.tsx`:

```tsx
import { wikiEntries } from "../data/wikiEntries";

export function TimelineView() {
  const years = Array.from(new Set(wikiEntries.flatMap((entry) => entry.years))).sort();
  return (
    <section className="timeline-view">
      <h1>十年时间线</h1>
      <div className="timeline-row">
        {years.map((year) => (
          <div key={year} className="year-column">
            <strong>{year}</strong>
            {wikiEntries.filter((entry) => entry.years.includes(year)).map((entry) => (
              <span key={entry.id}>{entry.title}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
```

Add `src/views/SourcesView.tsx`:

```tsx
import type { SourceIndexRecord } from "../data/types";

export function SourcesView({ sources }: { sources: SourceIndexRecord[] }) {
  return (
    <section className="list-view">
      <h1>资料来源</h1>
      <div className="source-list-page">
        {sources.slice(0, 200).map((source) => (
          <article key={source.id} className="source-card">
            <strong>{source.title}</strong>
            <span>{source.type}</span>
            <p>{source.path}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Wire app navigation and source loading**

Modify `src/App.tsx`:

```tsx
import { useEffect, useState } from "react";
import type { SourceIndexRecord } from "./data/types";
import { AskView } from "./views/AskView";
import { OverviewView } from "./views/OverviewView";
import { SourcesView } from "./views/SourcesView";
import { TimelineView } from "./views/TimelineView";
import { WikiView } from "./views/WikiView";

type View = "overview" | "wiki" | "timeline" | "sources" | "ask";

const labels: Array<[View, string]> = [
  ["overview", "总览"],
  ["wiki", "Wiki"],
  ["timeline", "时间线"],
  ["sources", "资料来源"],
  ["ask", "Ask Longtan"]
];

export default function App() {
  const [view, setView] = useState<View>("overview");
  const [sources, setSources] = useState<SourceIndexRecord[]>([]);

  useEffect(() => {
    fetch("/data/sources.json")
      .then((response) => response.ok ? response.json() : [])
      .then(setSources)
      .catch(() => setSources([]));
  }, []);

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">龙潭活档案</div>
        <nav>
          {labels.map(([key, label]) => (
            <button key={key} className={view === key ? "active" : ""} onClick={() => setView(key)}>{label}</button>
          ))}
        </nav>
      </header>
      {view === "overview" ? <OverviewView onAsk={() => setView("ask")} /> : null}
      {view === "wiki" ? <WikiView /> : null}
      {view === "timeline" ? <TimelineView /> : null}
      {view === "sources" ? <SourcesView sources={sources} /> : null}
      {view === "ask" ? <AskView sources={sources} /> : null}
    </div>
  );
}
```

- [ ] **Step 5: Build**

Run: `npm run build`

Expected: PASS after any import extension issues are corrected.

## Task 10: Visual System CSS

**Files:**
- Modify: `src/styles.css`

- [ ] **Step 1: Replace scaffold styles with full visual system**

Replace `src/styles.css` with:

```css
:root {
  color: #f5efe3;
  background: #0f100d;
  font-family: Inter, "PingFang SC", "Microsoft YaHei", sans-serif;
  --bg: #0f100d;
  --panel: #151611;
  --panel-2: #12130f;
  --text: #f5efe3;
  --muted: rgba(245, 239, 227, 0.64);
  --line: rgba(245, 239, 227, 0.14);
  --gold: #d5bd79;
  --teal: #7ebcb4;
  --clay: #c96e4a;
}

* { box-sizing: border-box; }
body { margin: 0; min-width: 320px; min-height: 100vh; background: var(--bg); }
button, textarea { font: inherit; }
button { cursor: pointer; }

.app {
  min-height: 100vh;
  background:
    linear-gradient(rgba(245,239,227,.028) 1px, transparent 1px),
    linear-gradient(90deg, rgba(245,239,227,.028) 1px, transparent 1px),
    var(--bg);
  background-size: 30px 30px;
}

.topbar {
  height: 66px;
  display: grid;
  grid-template-columns: 240px 1fr;
  align-items: center;
  border-bottom: 1px solid var(--line);
  background: #11120f;
}

.brand {
  padding-left: 28px;
  color: var(--gold);
  font-size: 18px;
  font-weight: 650;
}

.topbar nav {
  display: flex;
  gap: 8px;
  justify-content: center;
}

.topbar button {
  border: 1px solid var(--line);
  background: transparent;
  color: rgba(245,239,227,.72);
  padding: 7px 11px;
}

.topbar button.active,
.primary-button {
  background: var(--gold);
  border-color: var(--gold);
  color: #14130f;
}

.primary-button {
  min-height: 40px;
  padding: 0 16px;
  font-weight: 650;
}

.eyebrow {
  color: var(--gold);
  font-size: 12px;
  margin: 0 0 12px;
}

.overview-grid {
  min-height: calc(100vh - 66px);
  display: grid;
  grid-template-columns: minmax(360px, .9fr) 1.1fr;
  gap: 28px;
  padding: 42px;
}

.hero-copy {
  align-self: center;
}

.hero-copy h1,
.ask-sidebar h1,
.list-view h1,
.timeline-view h1 {
  margin: 0 0 18px;
  color: var(--text);
  font-size: 48px;
  line-height: 1.08;
}

.hero-copy p,
.ask-sidebar p,
.entry-card p {
  color: var(--muted);
  line-height: 1.72;
}

.metric-panel {
  align-self: center;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.metric-panel div {
  border: 1px solid var(--line);
  background: rgba(18,19,15,.9);
  min-height: 150px;
  padding: 22px;
}

.metric-panel strong {
  display: block;
  font-size: 44px;
  color: var(--gold);
}

.metric-panel span { color: var(--muted); }

.ask-layout {
  min-height: calc(100vh - 66px);
  display: grid;
  grid-template-columns: 340px minmax(0, 1fr);
}

.ask-sidebar {
  border-right: 1px solid var(--line);
  background: linear-gradient(180deg, rgba(213,189,121,.09), transparent 48%), var(--panel-2);
  padding: 28px;
}

.ask-sidebar h1 { font-size: 34px; }

.ask-sidebar textarea {
  width: 100%;
  min-height: 90px;
  resize: vertical;
  border: 1px solid var(--line);
  background: #0d0e0b;
  color: var(--text);
  padding: 12px;
  margin-bottom: 12px;
}

.example-list {
  display: grid;
  gap: 8px;
  margin-top: 18px;
}

.example-list button {
  text-align: left;
  border: 1px solid var(--line);
  color: rgba(245,239,227,.66);
  background: transparent;
  padding: 10px;
}

.ask-result {
  padding: 28px;
  overflow: auto;
}

.result-card {
  border: 1px solid var(--line);
  background: rgba(18,19,15,.92);
  max-width: 920px;
  margin: 0 auto;
}

.result-head {
  border-bottom: 1px solid var(--line);
  padding: 14px 18px;
  display: flex;
  justify-content: space-between;
  color: rgba(245,239,227,.58);
  font-size: 12px;
}

.result-body { padding: 22px; }
.result-body h2 { margin: 0 0 12px; font-size: 30px; }
.answer-text { color: rgba(245,239,227,.72); line-height: 1.76; }

.image-wall {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin: 18px 0;
}

.image-wall img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border: 1px solid var(--line);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chips span {
  border: 1px solid var(--line);
  color: rgba(245,239,227,.65);
  padding: 6px 8px;
}

.result-section {
  margin-top: 18px;
}

.result-section h3 {
  color: var(--gold);
  margin: 0 0 10px;
}

.source-list {
  display: grid;
  gap: 8px;
}

.source-row {
  text-align: left;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--muted);
  padding: 10px;
}

.source-row strong,
.source-row span {
  display: block;
}

.source-row strong { color: var(--gold); margin-bottom: 4px; }

.action-grid {
  margin-top: 18px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.output-action {
  text-align: left;
  border: 1px solid rgba(213,189,121,.25);
  background: rgba(213,189,121,.08);
  color: var(--muted);
  padding: 12px;
}

.output-action strong,
.output-action span {
  display: block;
}

.output-action strong {
  color: var(--gold);
  margin-bottom: 6px;
}

.source-viewer {
  position: fixed;
  top: 66px;
  right: 0;
  bottom: 0;
  width: min(420px, 92vw);
  background: var(--panel);
  border-left: 1px solid var(--line);
  padding: 22px;
  overflow: auto;
  z-index: 20;
}

.icon-button {
  float: right;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--text);
  width: 32px;
  height: 32px;
}

.source-path,
.source-preview-text {
  color: var(--muted);
  line-height: 1.6;
}

.source-preview-image {
  width: 100%;
  margin: 14px 0;
  border: 1px solid var(--line);
}

.source-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.source-meta span {
  border: 1px solid var(--line);
  color: rgba(245,239,227,.62);
  padding: 6px 8px;
}

.list-view,
.timeline-view {
  padding: 34px;
}

.entry-grid,
.source-list-page {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 14px;
}

.entry-card,
.source-card {
  border: 1px solid var(--line);
  background: rgba(18,19,15,.9);
  padding: 16px;
}

.entry-card h2,
.source-card strong {
  color: var(--text);
}

.source-card span,
.source-card p {
  display: block;
  color: var(--muted);
}

.timeline-row {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 20px;
}

.year-column {
  min-width: 150px;
  min-height: 240px;
  border: 1px solid var(--line);
  background: rgba(18,19,15,.9);
  padding: 14px;
}

.year-column strong {
  color: var(--gold);
  display: block;
  margin-bottom: 12px;
}

.year-column span {
  display: block;
  color: var(--muted);
  margin-bottom: 10px;
}

.empty-state {
  border: 1px solid var(--line);
  background: rgba(18,19,15,.9);
  min-height: 420px;
  display: grid;
  place-items: center;
  color: var(--muted);
}

@media (max-width: 980px) {
  .topbar,
  .overview-grid,
  .ask-layout {
    grid-template-columns: 1fr;
  }
  .topbar {
    height: auto;
    padding-bottom: 12px;
  }
  .topbar nav {
    justify-content: flex-start;
    overflow-x: auto;
    padding: 0 18px;
  }
  .brand {
    padding: 18px;
  }
  .hero-copy h1,
  .ask-sidebar h1 {
    font-size: 34px;
  }
  .image-wall,
  .action-grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 2: Build**

Run: `npm run build`

Expected: PASS.

## Task 11: Relationship Graph View

**Files:**
- Create: `src/components/KnowledgeGraph.tsx`
- Modify: `src/views/OverviewView.tsx`

- [ ] **Step 1: Create fixed-layout graph component**

Add `src/components/KnowledgeGraph.tsx`:

```tsx
import type { WikiEntry } from "../data/types";

const positions: Record<string, { x: number; y: number }> = {
  "person-zengwei": { x: 28, y: 32 },
  "person-wangqing": { x: 68, y: 32 },
  "space-qixiangju": { x: 78, y: 58 },
  "space-yanwo": { x: 42, y: 58 },
  "person-silin": { x: 32, y: 72 },
  "event-longtan-friends": { x: 55, y: 76 },
  "theme-art-community": { x: 44, y: 28 },
  "event-revival-2017": { x: 55, y: 44 }
};

const colorByType = {
  person: "var(--gold)",
  space: "var(--teal)",
  event: "var(--clay)",
  theme: "#d8d2c0"
};

export function KnowledgeGraph({ entries, onSelect }: { entries: WikiEntry[]; onSelect?: (entry: WikiEntry) => void }) {
  const entryMap = new Map(entries.map((entry) => [entry.id, entry]));
  const edges = entries.flatMap((entry) =>
    entry.relations
      .filter((relation) => entryMap.has(relation.targetId))
      .map((relation) => ({ from: entry.id, to: relation.targetId, evidence: relation.evidence }))
  );

  return (
    <div className="knowledge-graph">
      <svg viewBox="0 0 100 100" role="img" aria-label="龙潭 Wiki 关系图">
        {edges.map((edge) => {
          const from = positions[edge.from];
          const to = positions[edge.to];
          if (!from || !to) return null;
          return <line key={`${edge.from}-${edge.to}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} className="graph-edge" />;
        })}
        {entries.map((entry) => {
          const pos = positions[entry.id];
          if (!pos) return null;
          return (
            <g key={entry.id} className="graph-node" onClick={() => onSelect?.(entry)}>
              <circle cx={pos.x} cy={pos.y} r={entry.type === "theme" ? 7 : 5.8} fill={colorByType[entry.type]} />
              <text x={pos.x} y={pos.y + 10} textAnchor="middle">{entry.title}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
```

- [ ] **Step 2: Add graph CSS**

Append to `src/styles.css`:

```css
.knowledge-graph {
  border: 1px solid var(--line);
  background:
    radial-gradient(circle at 35% 35%, rgba(213,189,121,.14), transparent 28%),
    radial-gradient(circle at 70% 65%, rgba(126,188,180,.12), transparent 26%),
    #0b0c0a;
  min-height: 420px;
}

.knowledge-graph svg {
  width: 100%;
  height: 420px;
}

.graph-edge {
  stroke: rgba(245,239,227,.25);
  stroke-width: .25;
}

.graph-node {
  cursor: pointer;
}

.graph-node circle {
  filter: drop-shadow(0 0 5px rgba(213,189,121,.32));
}

.graph-node text {
  fill: rgba(245,239,227,.72);
  font-size: 2.8px;
}
```

- [ ] **Step 3: Add graph to overview**

Modify `src/views/OverviewView.tsx`:

```tsx
import { wikiEntries } from "../data/wikiEntries";
import { KnowledgeGraph } from "../components/KnowledgeGraph";

export function OverviewView({ onAsk }: { onAsk: () => void }) {
  const people = wikiEntries.filter((entry) => entry.type === "person").length;
  const spaces = wikiEntries.filter((entry) => entry.type === "space").length;
  const events = wikiEntries.filter((entry) => entry.type === "event").length;
  return (
    <section className="overview-grid">
      <div className="hero-copy">
        <p className="eyebrow">Longtan Living Archive</p>
        <h1>一个会说话的古镇知识库</h1>
        <p>把龙潭十年资料从原始文档、图片和文章转化为可追溯、可提问、可视化的地方知识系统。</p>
        <button className="primary-button" onClick={onAsk}>Ask Longtan</button>
      </div>
      <div>
        <KnowledgeGraph entries={wikiEntries} />
        <div className="metric-panel">
          <div><strong>{wikiEntries.length}</strong><span>精选 Wiki 条目</span></div>
          <div><strong>{people}</strong><span>人物</span></div>
          <div><strong>{spaces}</strong><span>空间</span></div>
          <div><strong>{events}</strong><span>事件</span></div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Build**

Run: `npm run build`

Expected: PASS.

## Task 12: End-to-End Verification

**Files:**
- Generated: `public/data/sources.json`
- Build output: `dist/`

- [ ] **Step 1: Run all tests**

Run: `npm test`

Expected: all Vitest tests pass.

- [ ] **Step 2: Generate source index**

Run: `npm run index:sources`

Expected: `public/data/sources.json` exists and includes more than 100 records.

- [ ] **Step 3: Build frontend**

Run: `npm run build`

Expected: `dist/` is created with no TypeScript or Vite errors.

- [ ] **Step 4: Start app server**

Run: `npm run server`

Expected: console prints `Longtan Living Archive server running on http://127.0.0.1:8787`.

- [ ] **Step 5: Test Ask API without API key**

Run in a second PowerShell:

```powershell
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8787/api/ask -ContentType "application/json" -Body '{"query":"我想了解曾伟"}'
```

Expected: JSON response has `mode` equal to `template`, `answerTitle` contains `曾伟`, and `imageIds` is non-empty.

- [ ] **Step 6: Test Ask API with API key**

Run this in a PowerShell session where `OPENAI_API_KEY` is already set:

```powershell
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8787/api/ask -ContentType "application/json" -Body '{"query":"王青是谁？她和龙潭有什么关系？"}'
```

Expected: JSON response has `mode` equal to `ai` when the API succeeds, or `template` when the API fails. Both responses include source ids.

- [ ] **Step 7: Browser smoke test**

Open `http://127.0.0.1:8787`.

Expected:

- Overview loads with 山水档案馆 visual style.
- Ask Longtan example question renders a result card.
- The result card shows images for `我想了解曾伟`.
- Clicking a source opens Source Viewer.
- Timeline and Wiki pages render entries.

## Self-Review

- Spec coverage: The plan covers source indexing, curated Wiki entries, Ask Longtan with AI/template fallback, multimodal result cards, source evidence clicks, overview, Wiki, timeline, sources, graph, and visual system.
- Placeholder scan: The plan contains no unresolved work markers or vague implementation instructions.
- Type consistency: Shared types define the same fields used by backend result generation and frontend rendering.
- Scope: The plan targets the enhanced version with API support while preserving a stable fallback demo.
