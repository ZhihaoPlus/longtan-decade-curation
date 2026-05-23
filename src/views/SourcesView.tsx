import { useMemo, useState } from "react";
import { Database, Search } from "lucide-react";
import type { SourceIndexRecord } from "../data/types";

interface SourcesViewProps {
  sources: SourceIndexRecord[];
  onSourceSelect: (sourceId: string) => void;
}

export default function SourcesView({ sources, onSourceSelect }: SourcesViewProps) {
  const [query, setQuery] = useState("");
  const filteredSources = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return sources.slice(0, 80);
    return sources
      .filter((source) =>
        [source.title, source.filename, source.textPreview, source.path, ...source.keywords]
          .join(" ")
          .toLowerCase()
          .includes(term)
      )
      .slice(0, 120);
  }, [query, sources]);

  return (
    <div className="sources-layout">
      <section className="section-heading">
        <span className="eyebrow">Source library</span>
        <h1>资料来源库</h1>
      </section>

      <label className="source-search" htmlFor="source-query">
        <Search size={18} />
        <input
          id="source-query"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索文件名、年份、关键词"
        />
      </label>

      <div className="source-table" role="list">
        {filteredSources.map((source) => (
          <button key={source.id} type="button" role="listitem" onClick={() => onSourceSelect(source.id)}>
            <span className="source-table__icon">
              <Database size={16} />
            </span>
            <span>
              <strong>{source.title || source.filename}</strong>
              <small>{source.path}</small>
            </span>
            <em>{source.type}</em>
          </button>
        ))}
      </div>
    </div>
  );
}
