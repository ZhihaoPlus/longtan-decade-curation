import type { WikiEntry } from "./types";
import { wikiEntries as rawEntries } from "./wikiEntries.mjs";

export const wikiEntries = rawEntries as WikiEntry[];
export const wikiEntryById = Object.fromEntries(
  wikiEntries.map((entry) => [entry.id, entry])
) as Record<string, WikiEntry>;
