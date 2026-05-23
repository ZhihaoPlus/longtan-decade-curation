# 龙潭拾年策展 Longtan Decade Curation

将龙潭十年文字、图片与活动资料转化为可追溯、可对话、可视化的古镇策展系统。

## What It Does

Longtan Decade Curation is an AI-assisted archive workspace for a historic town dataset. It turns local documents, HTML articles, PDFs and images into:

- Ask Longtan: query a person, space, event or theme and get a grounded result card.
- Wiki entries: curated people, spaces, events and themes with sources and images.
- Source evidence: clickable evidence drawer with original file links.
- Relationship graph: a visual map of people, spaces, events and themes.
- Timeline and source library: browse the ten-year archive by year or source.

The app works without an API key through deterministic template answers. If an OpenAI-compatible API key is present, `/api/ask` first retrieves local context, then asks the model to generate a source-grounded answer.

## Run Locally

```powershell
npm install
npm run index:sources
npm run build
npm run server
```

Open:

```text
http://127.0.0.1:4173
```

Optional AI mode:

```powershell
$env:OPENAI_API_KEY="your_api_key"
$env:OPENAI_BASE_URL="https://api.siliconflow.cn/v1"
$env:OPENAI_MODEL="gpt-4.1-mini"
$env:OPENAI_TIMEOUT_MS="45000"
npm run server
```

For the current SiliconFlow setup, use `OPENAI_MODEL=Pro/moonshotai/Kimi-K2.6`.

## Development

```powershell
npm run dev
npm test
npm run build
```

## Data Notes

The raw archive folder `资料/` is intentionally not committed. The committed demo includes selected public assets under `public/assets/archive` and a generated source index under `public/data/sources.json`.

The source index currently contains 138 source records with unique IDs and non-empty previews.
