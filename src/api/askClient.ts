import type { AskLongtanResult, SourceIndexRecord } from "../data/types";

export async function askLongtan(query: string): Promise<AskLongtanResult> {
  const response = await fetch("/api/ask", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ query })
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
