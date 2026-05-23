import { ExternalLink, FileText, Image, X } from "lucide-react";
import type { SourceIndexRecord } from "../data/types";

interface SourceViewerProps {
  source?: SourceIndexRecord | null;
  onClose: () => void;
}

export default function SourceViewer({ source, onClose }: SourceViewerProps) {
  if (!source) return null;

  const Icon = source.type === "image" ? Image : FileText;

  return (
    <aside className="source-drawer" aria-label="来源证据">
      <div className="source-drawer__backdrop" onClick={onClose} />
      <section className="source-drawer__panel">
        <header className="source-drawer__header">
          <div>
            <span className="eyebrow">Source evidence</span>
            <h2>{source.title || source.filename}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="关闭来源">
            <X size={18} />
          </button>
        </header>

        <div className="source-meta">
          <span>
            <Icon size={15} />
            {source.type}
          </span>
          {source.years.map((year) => (
            <span key={year}>{year}</span>
          ))}
        </div>

        <div className="source-path">
          <ExternalLink size={15} />
          <span>{source.path}</span>
        </div>

        <a
          className="source-open-link"
          href={`/api/source/raw?path=${encodeURIComponent(source.path)}`}
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink size={15} />
          打开原始文件
        </a>

        {source.keywords.length > 0 && (
          <div className="tag-row">
            {source.keywords.map((keyword) => (
              <span className="tag" key={keyword}>
                {keyword}
              </span>
            ))}
          </div>
        )}

        <p className="source-preview">
          {source.textPreview || "这条来源是图片或结构化资料，当前索引保留文件路径与关联条目。"}
        </p>
      </section>
    </aside>
  );
}
