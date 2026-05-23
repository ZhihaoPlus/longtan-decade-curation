import KnowledgeGraph from "../components/KnowledgeGraph";
import type { WikiEntry } from "../data/types";

interface OverviewViewProps {
  entries: WikiEntry[];
  sourceCount: number;
  selectedId?: string;
  onEntrySelect: (entryId: string) => void;
  onImageOpen: (image: { src: string; alt: string }) => void;
}

const HERO_IMAGES = [
  { src: "/assets/archive/longtan.jpg", alt: "龙潭古村全景" },
  { src: "/assets/archive/bonfire.jpg", alt: "其祥居篝火晚会" },
  { src: "/assets/archive/yisigu.jpg", alt: "艺思谷山居" }
];

export default function OverviewView({ entries, sourceCount, selectedId, onEntrySelect, onImageOpen }: OverviewViewProps) {
  const people = entries.filter((entry) => entry.type === "person").length;
  const spaces = entries.filter((entry) => entry.type === "space").length;
  const events = entries.filter((entry) => entry.type === "event").length;
  const themes = entries.filter((entry) => entry.type === "theme").length;
  const narratives = events + themes;

  return (
    <div className="overview-layout">
      <section className="hero-band">
        <div>
          <span className="eyebrow">Longtan Decade Curation</span>
          <h1>龙潭拾年策展</h1>
          <p>
            将十年里的人物、空间、事件、图片和文档组织成一座可检索、可追溯、可对话的古镇策展系统。
          </p>
        </div>
        <div className="hero-image-strip" aria-label="龙潭资料图片">
          {HERO_IMAGES.map((image) => (
            <button
              className="image-open-button"
              key={image.src}
              type="button"
              aria-label={`查看大图：${image.alt}`}
              onClick={() => onImageOpen(image)}
            >
              <img src={image.src} alt={image.alt} />
            </button>
          ))}
        </div>
      </section>

      <section className="stat-grid">
        <div>
          <strong>{entries.length}</strong>
          <span>Wiki 条目</span>
        </div>
        <div>
          <strong>{people}</strong>
          <span>人物</span>
        </div>
        <div>
          <strong>{spaces}</strong>
          <span>空间</span>
        </div>
        <div>
          <strong>{narratives}</strong>
          <span>事件 / 主题</span>
        </div>
        <div>
          <strong>{sourceCount}</strong>
          <span>来源索引</span>
        </div>
      </section>

      <section className="graph-section">
        <div className="section-heading">
          <span className="eyebrow">Curation graph</span>
          <h2>策展关系图</h2>
        </div>
        <KnowledgeGraph entries={entries} selectedId={selectedId} onSelect={onEntrySelect} />
      </section>
    </div>
  );
}
