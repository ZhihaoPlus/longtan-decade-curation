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
  outputType:
    | "bio"
    | "guide_script"
    | "relation_summary"
    | "route"
    | "style_summary";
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
