function extractJson(content) {
  const text = String(content || "").trim();
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced?.[1] || text;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error("AI response did not contain a JSON object");
  }
  return JSON.parse(candidate.slice(start, end + 1));
}

function compactContext(context) {
  return {
    entries: (context.entries || []).slice(0, 3).map((entry) => ({
      id: entry.id,
      type: entry.type,
      title: entry.title,
      summary: entry.summary,
      body: String(entry.body || "").slice(0, 320),
      images: entry.images || [],
      sources: (entry.sources || []).map((source) => ({
        sourceId: source.sourceId,
        type: source.type,
        note: source.note
      })),
      relations: (entry.relations || []).map((relation) => ({
        targetId: relation.targetId,
        evidence: relation.evidence
      }))
    })),
    sources: (context.sources || []).slice(0, 4).map((source) => ({
      id: source.id,
      title: source.title,
      type: source.type,
      textPreview: String(source.textPreview || "").slice(0, 180)
    }))
  };
}

async function postChatCompletion(endpoint, apiKey, body, timeoutMs) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify(body),
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeout);
  }
}

export async function callOpenAI({ apiKey, baseUrl, model, query, context, timeoutMs = 45000 }) {
  if (!apiKey) return null;

  const root = String(baseUrl || "https://api.openai.com/v1").replace(/\/+$/, "");
  const endpoint = `${root}/chat/completions`;
  const enableThinkingSetting = process.env.OPENAI_ENABLE_THINKING;
  const shouldDisableThinking =
    enableThinkingSetting === "false" ||
    (!enableThinkingSetting && root.toLowerCase().includes("siliconflow"));
  const maxTokens = Number(process.env.OPENAI_MAX_TOKENS || 600);
  const contextForModel = compactContext(context || {});
  const messages = [
    {
      role: "system",
      content: [
        "你是“龙潭拾年策展”的资料助理。",
        "只能基于提供的 Longtan archive context 回答，不要引入上下文外的事实。",
        "必须返回严格 JSON，不要 Markdown，不要代码块。",
        "answerTitle 和 answer 必须是给普通观众看的中文纯文本：不要使用 Markdown 加粗、项目符号、代码格式。",
        "不要在 answerTitle 或 answer 中写出 /assets 路径、sourceId、imageIds、sourceIds、relatedEntryIds、textPreview 等内部字段。",
        "图片和来源只能通过 imageIds 与 sourceIds 字段返回，不要把它们写进正文。",
        "JSON keys: answerTitle, answer, resultType, relatedEntryIds, sourceIds, imageIds, suggestedOutputs.",
        "suggestedOutputs 是数组，每项包含 id, label, description, outputType.",
        "如果证据不足，在 answer 中明确说明。"
      ].join(" ")
    },
    {
      role: "user",
      content: JSON.stringify({ query, context: contextForModel })
    }
  ];

  const body = {
    model: model || "gpt-4.1-mini",
    temperature: 0.2,
    max_tokens: Number.isFinite(maxTokens) ? maxTokens : 600,
    response_format: { type: "json_object" },
    messages,
    ...(shouldDisableThinking ? { enable_thinking: false } : {})
  };

  let response = await postChatCompletion(endpoint, apiKey, body, timeoutMs);

  if (!response.ok) {
    const body = await response.text();
    if (body.toLowerCase().includes("response_format")) {
      response = await postChatCompletion(
        endpoint,
        apiKey,
        {
          model: model || "gpt-4.1-mini",
          temperature: 0.2,
          max_tokens: Number.isFinite(maxTokens) ? maxTokens : 600,
          messages,
          ...(shouldDisableThinking ? { enable_thinking: false } : {})
        },
        timeoutMs
      );
      if (response.ok) {
        const payload = await response.json();
        const content = payload.choices?.[0]?.message?.content;
        return extractJson(content);
      }
    }
    throw new Error(`OpenAI request failed: ${response.status} ${body.slice(0, 160)}`);
  }

  const payload = await response.json();
  const content = payload.choices?.[0]?.message?.content;
  return extractJson(content);
}
