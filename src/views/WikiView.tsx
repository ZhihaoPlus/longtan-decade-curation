import type { WikiEntry } from "../data/types";

interface WikiViewProps {
  entries: WikiEntry[];
  selectedId?: string;
  onEntrySelect: (entryId: string) => void;
  onSourceSelect: (sourceId: string) => void;
  onImageOpen: (image: { src: string; alt: string }) => void;
}

const TYPE_LABEL = {
  person: "人物",
  space: "空间",
  event: "事件",
  theme: "主题"
};

export default function WikiView({ entries, selectedId, onEntrySelect, onSourceSelect, onImageOpen }: WikiViewProps) {
  const selected = entries.find((entry) => entry.id === selectedId) || entries[0];

  return (
    <div className="wiki-layout">
      <aside className="wiki-index">
        <span className="eyebrow">Wiki index</span>
        {entries.map((entry) => (
          <button
            className={selected.id === entry.id ? "is-active" : ""}
            key={entry.id}
            type="button"
            onClick={() => onEntrySelect(entry.id)}
          >
            <span>{entry.title}</span>
            <small>{TYPE_LABEL[entry.type]}</small>
          </button>
        ))}
      </aside>

      <article className="wiki-detail">
        <header>
          <span className="eyebrow">{TYPE_LABEL[selected.type]}</span>
          <h1>{selected.title}</h1>
          <p>{selected.summary}</p>
        </header>

        <div className="tag-row">
          {selected.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <p className="wiki-body">{selected.body}</p>

        {selected.images.length > 0 && (
          <div className="wiki-image-band">
            {selected.images.slice(0, 4).map((image) => (
              <button
                className="image-open-button"
                key={image}
                type="button"
                aria-label={`查看大图：${selected.title}相关图片`}
                onClick={() => onImageOpen({ src: image, alt: `${selected.title}相关图片` })}
              >
                <img src={image} alt={`${selected.title}相关图片`} loading="lazy" />
              </button>
            ))}
          </div>
        )}

        <section className="result-section">
          <h3>来源证据</h3>
          <div className="source-list">
            {selected.sources.map((source) => (
              <button className="source-row" key={source.sourceId} type="button" onClick={() => onSourceSelect(source.sourceId)}>
                <span>{source.note}</span>
                <small>{source.type}</small>
              </button>
            ))}
          </div>
        </section>

        <section className="result-section">
          <h3>关系</h3>
          <div className="relation-list">
            {selected.relations.map((relation) => {
              const target = entries.find((entry) => entry.id === relation.targetId);
              return (
                <button key={`${selected.id}-${relation.targetId}`} type="button" onClick={() => onEntrySelect(relation.targetId)}>
                  <span>{target?.title || relation.targetId}</span>
                  <small>{relation.evidence}</small>
                </button>
              );
            })}
          </div>
        </section>
      </article>
    </div>
  );
}
