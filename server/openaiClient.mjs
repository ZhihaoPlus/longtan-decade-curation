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

export async function callOpenAI({ apiKey, baseUrl, model, query, context }) {
  if (!apiKey) return null;

  const endpoint = `${baseUrl || "https://api.openai.com/v1"}/chat/completions`;
  const messages = [
    {
      role: "system",
      content: [
        "You are Longtan Living Archive, a source-grounded archive assistant.",
        "Answer only from the provided Longtan archive context.",
        "Return strict JSON with keys: answerTitle, answer, resultType, relatedEntryIds, sourceIds, imageIds, suggestedOutputs.",
        "suggestedOutputs must be an array of objects with id, label, description, outputType.",
        "If evidence is weak, say so in the answer."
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
      temperature: 0.25,
      response_format: { type: "json_object" },
      messages
    })
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`OpenAI request failed: ${response.status} ${body.slice(0, 160)}`);
  }

  const payload = await response.json();
  const content = payload.choices?.[0]?.message?.content;
  return extractJson(content);
}
