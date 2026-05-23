import { ArrowRight, FileText, Image as ImageIcon, Sparkles } from "lucide-react";
import type { AskLongtanResult, SourceIndexRecord, WikiEntry } from "../data/types";

interface ResultCardProps {
  result: AskLongtanResult;
  entriesById: Record<string, WikiEntry>;
  sourcesById: Record<string, SourceIndexRecord>;
  onSourceSelect: (sourceId: string) => void;
  onEntrySelect: (entryId: string) => void;
  onOutputRequest: (prompt: string) => void;
  onImageOpen: (image: { src: string; alt: string }) => void;
}

const TYPE_LABEL = {
  person: "人物",
  space: "空间",
  event: "事件",
  theme: "主题"
};

export default function ResultCard({
  result,
  entriesById,
  sourcesById,
  onSourceSelect,
  onEntrySelect,
  onOutputRequest,
  onImageOpen
}: ResultCardProps) {
  const relatedEntries = result.relatedEntryIds.map((id) => entriesById[id]).filter(Boolean);
  const sources = result.sourceIds.map((id) => sourcesById[id]).filter(Boolean);

  return (
    <article className="result-card">
      <header className="result-card__header">
        <span className={`mode-badge mode-badge--${result.mode}`}>
          <Sparkles size={14} />
          {result.mode === "ai" ? "AI 证据模式" : "模板证据模式"}
        </span>
        <h2>{result.answerTitle}</h2>
      </header>

      <p className="result-answer">{result.answer}</p>

      {result.imageIds.length > 0 && (
        <section className="result-section">
          <h3>
            <ImageIcon size={16} />
            相关图片
          </h3>
          <div className="image-grid">
            {result.imageIds.map((image) => (
              <button
                className="image-open-button"
                key={image}
                type="button"
                aria-label="查看大图：龙潭资料图片"
                onClick={() => onImageOpen({ src: image, alt: "龙潭资料图片" })}
              >
                <img src={image} alt="龙潭资料图片" loading="lazy" />
              </button>
            ))}
          </div>
        </section>
      )}

      {relatedEntries.length > 0 && (
        <section className="result-section">
          <h3>关联档案</h3>
          <div className="entry-chip-row">
            {relatedEntries.map((entry) => (
              <button className="entry-chip" key={entry.id} type="button" onClick={() => onEntrySelect(entry.id)}>
                <span>{entry.title}</span>
                <small>{TYPE_LABEL[entry.type]}</small>
              </button>
            ))}
          </div>
        </section>
      )}

      {sources.length > 0 && (
        <section className="result-section">
          <h3>
            <FileText size={16} />
            来源证据
          </h3>
          <div className="source-list">
            {sources.map((source) => (
              <button className="source-row" key={source.id} type="button" onClick={() => onSourceSelect(source.id)}>
                <span>{source.title || source.filename}</span>
                <small>{source.type}</small>
              </button>
            ))}
          </div>
        </section>
      )}

      {result.suggestedOutputs.length > 0 && (
        <section className="result-section">
          <h3>可继续生成</h3>
          <div className="output-grid">
            {result.suggestedOutputs.map((output) => (
              <button
                className="output-action"
                key={output.id}
                type="button"
                onClick={() => onOutputRequest(`${result.answerTitle}，请生成${output.label}`)}
              >
                <span>{output.label}</span>
                <small>{output.description}</small>
                <ArrowRight size={15} />
              </button>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
