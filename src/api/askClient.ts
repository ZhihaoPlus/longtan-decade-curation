import type { AskLongtanResult, SourceIndexRecord } from "../data/types";

export async function askLongtan(
  query: string,
  options: { forceTemplate?: boolean } = {}
): Promise<AskLongtanResult> {
  const response = await fetch("/api/ask", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ query, forceTemplate: Boolean(options.forceTemplate) })
  });

  if (!response.ok) {
    throw new Error(`Ask Longtan failed with ${response.status}`);
  }

  return response.json() as Promise<AskLongtanResult>;
}

export async function fetchSourceIndex(): Promise<SourceIndexRecord[]> {
  const response = await fetch("/data/sources.json");
  if (!response.ok) {
    const fallback = await fetch("/api/sources");
    if (!fallback.ok) return [];
    const payload = (await fallback.json()) as { sources?: SourceIndexRecord[] };
    return payload.sources || [];
  }
  return response.json() as Promise<SourceIndexRecord[]>;
}

export interface ApiHealth {
  ok: boolean;
  service: string;
  mode: "ai-ready" | "template-ready";
  model: string | null;
  timeoutMs: number;
}

export async function fetchApiHealth(): Promise<ApiHealth | null> {
  try {
    const response = await fetch("/api/health");
    if (!response.ok) return null;
    return response.json() as Promise<ApiHealth>;
  } catch {
    return null;
  }
}
