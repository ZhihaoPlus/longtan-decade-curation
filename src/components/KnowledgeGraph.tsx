import type { WikiEntry } from "../data/types";

interface KnowledgeGraphProps {
  entries: WikiEntry[];
  selectedId?: string;
  onSelect: (entryId: string) => void;
}

const TYPE_LABEL = {
  person: "人物",
  space: "空间",
  event: "事件",
  theme: "主题"
};

export default function KnowledgeGraph({ entries, selectedId, onSelect }: KnowledgeGraphProps) {
  const width = 920;
  const height = 520;
  const centerX = width / 2;
  const centerY = height / 2;
  const radiusX = 350;
  const radiusY = 190;
  const positions = new Map(
    entries.map((entry, index) => {
      const angle = -Math.PI / 2 + (index / entries.length) * Math.PI * 2;
      return [
        entry.id,
        {
          x: centerX + Math.cos(angle) * radiusX,
          y: centerY + Math.sin(angle) * radiusY
        }
      ];
    })
  );

  const links = entries.flatMap((entry) =>
    (entry.relations || [])
      .filter((relation) => positions.has(relation.targetId))
      .map((relation) => ({
        source: entry.id,
        target: relation.targetId,
        type: relation.type
      }))
  );

  return (
    <div className="graph-wrap">
      <svg className="graph-canvas" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="龙潭档案关系图">
        {links.map((link) => {
          const source = positions.get(link.source);
          const target = positions.get(link.target);
          if (!source || !target) return null;
          return (
            <line
              key={`${link.source}-${link.target}-${link.type}`}
              className="graph-link"
              x1={source.x}
              y1={source.y}
              x2={target.x}
              y2={target.y}
            />
          );
        })}
        <circle className="graph-core" cx={centerX} cy={centerY} r="62" />
        <text className="graph-core-text" x={centerX} y={centerY - 4} textAnchor="middle">
          龙潭
        </text>
        <text className="graph-core-sub" x={centerX} y={centerY + 20} textAnchor="middle">
          Living Archive
        </text>
      </svg>

      {entries.map((entry) => {
        const position = positions.get(entry.id);
        if (!position) return null;
        return (
          <button
            className={`graph-node graph-node--${entry.type} ${selectedId === entry.id ? "is-active" : ""}`}
            key={entry.id}
            style={{
              left: `${(position.x / width) * 100}%`,
              top: `${(position.y / height) * 100}%`
            }}
            type="button"
            onClick={() => onSelect(entry.id)}
          >
            <span>{entry.title}</span>
            <small>{TYPE_LABEL[entry.type]}</small>
          </button>
        );
      })}
    </div>
  );
}
