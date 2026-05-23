import KnowledgeGraph from "../components/KnowledgeGraph";
import type { WikiEntry } from "../data/types";

interface OverviewViewProps {
  entries: WikiEntry[];
  sourceCount: number;
  selectedId?: string;
  onEntrySelect: (entryId: string) => void;
}

export default function OverviewView({ entries, sourceCount, selectedId, onEntrySelect }: OverviewViewProps) {
  const people = entries.filter((entry) => entry.type === "person").length;
  const spaces = entries.filter((entry) => entry.type === "space").length;
  const events = entries.filter((entry) => entry.type === "event").length;
  const linkedSources = new Set(
    entries.flatMap((entry) => entry.sources.map((source) => source.sourceId))
  ).size;

  return (
    <div className="overview-layout">
      <section className="hero-band">
        <div>
          <span className="eyebrow">Longtan Living Archive</span>
          <h1>一个会说话的古镇知识库</h1>
          <p>
            将十年里的人物、空间、事件、图片和文档组织成可检索、可追溯、可生成的活档案。
          </p>
        </div>
        <div className="hero-image-strip" aria-label="龙潭资料图片">
          <img src="/assets/archive/yanwo-space.jpg" alt="燕窝空间" />
          <img src="/assets/archive/bonfire.jpg" alt="其祥居篝火晚会" />
          <img src="/assets/archive/yisigu.jpg" alt="艺思谷山居" />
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
          <strong>{events}</strong>
          <span>事件</span>
        </div>
        <div>
          <strong>{linkedSources}</strong>
          <span>已关联来源</span>
        </div>
        <div>
          <strong>{sourceCount}</strong>
          <span>来源索引</span>
        </div>
      </section>

      <section className="archive-note">
        <strong>说明</strong>
        <span>
          Wiki 条目是为演示和讲述手工整理的核心档案层；来源索引来自脚本扫描资料目录，当前包含可检索的文档、网页、PDF 和图片记录。
          “已关联来源”表示已被核心 Wiki 条目引用、可在结果卡中点击查看的证据。
        </span>
      </section>

      <section className="graph-section">
        <div className="section-heading">
          <span className="eyebrow">Archive graph</span>
          <h2>人物、空间、事件的关系网络</h2>
        </div>
        <KnowledgeGraph entries={entries} selectedId={selectedId} onSelect={onEntrySelect} />
      </section>
    </div>
  );
}
