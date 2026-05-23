import { useMemo, useState, type CSSProperties } from "react";
import type { EntryType, WikiEntry } from "../data/types";

interface KnowledgeGraphProps {
  entries: WikiEntry[];
  selectedId?: string;
  onSelect: (entryId: string) => void;
}

type GraphLane = "person" | "narrative" | "space";

interface GraphPoint {
  x: number;
  y: number;
  lane: GraphLane;
}

const width = 1120;
const height = 620;
const center = { x: width / 2, y: height / 2 };
const DEFAULT_ACTIVE_LANES: GraphLane[] = ["person", "narrative", "space"];

const GRAPH_FILTERS: Array<{ lane: GraphLane; label: string; className: string }> = [
  { lane: "person", label: "人物", className: "person" },
  { lane: "narrative", label: "事件 / 主题", className: "narrative" },
  { lane: "space", label: "空间", className: "space" }
];

const NODE_SIZE: Record<GraphLane, { width: number; height: number }> = {
  person: { width: 132, height: 52 },
  narrative: { width: 178, height: 54 },
  space: { width: 146, height: 54 }
};

const LAYOUT_BOUNDS = {
  left: 72,
  right: width - 72,
  top: 88,
  bottom: height - 58
};

const ORBIT_NODES = [
  { rx: 455, ry: 262, className: "gold", dur: "8s", begin: "0s" },
  { rx: 455, ry: 262, className: "moss", dur: "10s", begin: "-3s" },
  { rx: 332, ry: 196, className: "clay", dur: "7s", begin: "-1.5s" },
  { rx: 332, ry: 196, className: "water", dur: "9s", begin: "-4s" },
  { rx: 172, ry: 103, className: "gold", dur: "5.6s", begin: "-2s" }
];

function laneForType(type: EntryType): GraphLane {
  if (type === "person") return "person";
  if (type === "space") return "space";
  return "narrative";
}

function laneEntries(entries: WikiEntry[], lane: GraphLane) {
  return entries.filter((entry) => laneForType(entry.type) === lane);
}

function interpolate(start: number, end: number, index: number, count: number) {
  if (count <= 1) return (start + end) / 2;
  return start + ((end - start) * index) / (count - 1);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function polarPoint(angle: number, radiusX: number, radiusY: number, lane: GraphLane): GraphPoint {
  const radians = (angle * Math.PI) / 180;
  return {
    x: center.x + Math.cos(radians) * radiusX,
    y: center.y + Math.sin(radians) * radiusY,
    lane
  };
}

function seedFromId(id: string) {
  return Array.from(id).reduce((seed, char, index) => seed + char.charCodeAt(0) * (index + 3), 17);
}

function targetPointForNode(lane: GraphLane, laneIndex: number, index: number, count: number, activeLanes: GraphLane[]) {
  if (activeLanes.length === 1) {
    const angle = -118 + (360 * index) / Math.max(count, 1);
    const radiusX = index % 2 === 0 ? 350 : 410;
    const radiusY = index % 2 === 0 ? 210 : 245;
    return polarPoint(angle, radiusX, radiusY, lane);
  }

  if (activeLanes.length === 2) {
    const angle = laneIndex === 0 ? interpolate(126, 234, index, count) : interpolate(-54, 54, index, count);
    const radiusX = count > 9 ? 405 : 376;
    const radiusY = count > 9 ? 244 : 220;
    return polarPoint(angle, radiusX, radiusY, lane);
  }

  if (lane === "person") {
    return polarPoint(interpolate(132, 228, index, count), 414, 230, lane);
  }

  if (lane === "space") {
    return polarPoint(interpolate(-48, 48, index, count), 414, 230, lane);
  }

  if (count >= 12) {
    const rows = [
      { count: 3, xStart: 360, xEnd: 760, y: 116 },
      { count: 4, xStart: 320, xEnd: 800, y: 182 },
      { count: 3, xStart: 365, xEnd: 755, y: 448 },
      { count: count - 10, xStart: 330, xEnd: 790, y: 524 }
    ];
    let cursor = 0;
    for (const row of rows) {
      if (index < cursor + row.count) {
        const rowIndex = index - cursor;
        return { x: interpolate(row.xStart, row.xEnd, rowIndex, row.count), y: row.y, lane };
      }
      cursor += row.count;
    }
  }

  const topCount = Math.ceil(count / 2);
  if (index < topCount) {
    return { x: interpolate(340, 780, index, topCount), y: index % 2 === 0 ? 126 : 188, lane };
  }

  const bottomIndex = index - topCount;
  return { x: interpolate(340, 780, bottomIndex, count - topCount), y: bottomIndex % 2 === 0 ? 444 : 518, lane };
}

function graphNodeDrift(id: string, index: number) {
  const seed = seedFromId(id);
  const rawX = Math.sin(seed * 0.17);
  const rawY = Math.cos(seed * 0.13);
  const x = Math.round(Math.sign(rawX || 1) * (6 + Math.abs(rawX) * 5 + (index % 3)));
  const y = Math.round(Math.sign(rawY || 1) * (5 + Math.abs(rawY) * 4 + (index % 2)));
  return {
    x,
    y,
    duration: 5.8 + (seed % 5) * 0.42,
    begin: -((seed % 9) * 0.27)
  };
}

interface ForceNode {
  entry: WikiEntry;
  lane: GraphLane;
  width: number;
  height: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
}

function relationPairs(nodes: ForceNode[]) {
  const indexById = new Map(nodes.map((node, index) => [node.entry.id, index]));
  const seen = new Set<string>();
  const pairs: Array<[number, number]> = [];

  nodes.forEach((node, sourceIndex) => {
    (node.entry.relations || []).forEach((relation) => {
      const targetIndex = indexById.get(relation.targetId);
      if (targetIndex === undefined || targetIndex === sourceIndex) return;

      const key = sourceIndex < targetIndex ? `${sourceIndex}-${targetIndex}` : `${targetIndex}-${sourceIndex}`;
      if (seen.has(key)) return;

      seen.add(key);
      pairs.push([sourceIndex, targetIndex]);
    });
  });

  return pairs;
}

function runForceLayout(entries: WikiEntry[], activeLanes: GraphLane[]) {
  const lanes = activeLanes.length ? activeLanes : DEFAULT_ACTIVE_LANES;
  const nodes = lanes.flatMap((lane, laneIndex) => {
    const group = laneEntries(entries, lane);
    return group.map((entry, index) => {
      const target = targetPointForNode(lane, laneIndex, index, group.length, lanes);
      const size = NODE_SIZE[lane];
      const seed = seedFromId(entry.id);

      return {
        entry,
        lane,
        width: size.width,
        height: size.height,
        x: target.x + Math.cos(seed) * 12,
        y: target.y + Math.sin(seed) * 10,
        targetX: target.x,
        targetY: target.y,
        vx: 0,
        vy: 0
      };
    });
  });
  const links = relationPairs(nodes);
  const anchorStrength = lanes.length === 1 ? 0.038 : lanes.length === 2 ? 0.032 : 0.025;
  const coreClearance = lanes.length === 1 ? 146 : 128;
  const iterations = lanes.length === 3 ? 108 : 132;

  for (let tick = 0; tick < iterations; tick += 1) {
    nodes.forEach((node) => {
      const nodeAnchorStrength = node.lane === "narrative" ? anchorStrength * 1.32 : anchorStrength;
      node.vx += (node.targetX - node.x) * nodeAnchorStrength;
      node.vy += (node.targetY - node.y) * nodeAnchorStrength;

      const dx = node.x - center.x;
      const dy = node.y - center.y;
      const distance = Math.max(1, Math.hypot(dx, dy));
      if (distance < coreClearance) {
        const force = (coreClearance - distance) * 0.062;
        node.vx += (dx / distance) * force;
        node.vy += (dy / distance) * force;
      }

      if (node.x > 794 && node.y < 128) {
        node.vx -= 1.35;
        node.vy += 1.2;
      }
    });

    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const source = nodes[i];
        const target = nodes[j];
        const rawDx = target.x - source.x;
        const rawDy = target.y - source.y;
        const fallbackAngle = (i + 1) * (j + 3);
        const dx = rawDx || Math.cos(fallbackAngle) * 0.1;
        const dy = rawDy || Math.sin(fallbackAngle) * 0.1;
        const distance = Math.max(1, Math.hypot(dx, dy));
        const minDistance = (source.width + target.width) / 2 + (source.lane === target.lane ? 22 : 34);
        const overlap = minDistance - distance;
        const generalRepulsion = lanes.length === 1 ? 58 : 36;
        const force = Math.max(0, overlap) * 0.035 + generalRepulsion / (distance * distance);
        const ux = dx / distance;
        const uy = dy / distance;

        source.vx -= ux * force;
        source.vy -= uy * force;
        target.vx += ux * force;
        target.vy += uy * force;
      }
    }

    links.forEach(([sourceIndex, targetIndex]) => {
      const source = nodes[sourceIndex];
      const target = nodes[targetIndex];
      const dx = target.x - source.x;
      const dy = target.y - source.y;
      const distance = Math.max(1, Math.hypot(dx, dy));
      const preferredDistance = lanes.length === 1 ? 300 : 270;
      const force = (distance - preferredDistance) * 0.0007;
      const ux = dx / distance;
      const uy = dy / distance;

      source.vx += ux * force;
      source.vy += uy * force;
      target.vx -= ux * force;
      target.vy -= uy * force;
    });

    nodes.forEach((node) => {
      node.vx *= 0.76;
      node.vy *= 0.76;
      node.x = clamp(node.x + node.vx, LAYOUT_BOUNDS.left + node.width / 2, LAYOUT_BOUNDS.right - node.width / 2);
      node.y = clamp(node.y + node.vy, LAYOUT_BOUNDS.top + node.height / 2, LAYOUT_BOUNDS.bottom - node.height / 2);
    });
  }

  return new Map(
    nodes.map((node) => [
      node.entry.id,
      {
        x: Math.round(node.x * 10) / 10,
        y: Math.round(node.y * 10) / 10,
        lane: node.lane
      }
    ])
  );
}

function layoutEntriesForActiveLanes(entries: WikiEntry[], activeLanes: GraphLane[]) {
  return runForceLayout(entries, activeLanes);
}

function curvePath(source: GraphPoint, target: GraphPoint) {
  return `M ${source.x} ${source.y} Q ${center.x} ${center.y} ${target.x} ${target.y}`;
}

function orbitPath(rx: number, ry: number) {
  return `M ${center.x - rx} ${center.y} a ${rx} ${ry} 0 1 0 ${rx * 2} 0 a ${rx} ${ry} 0 1 0 ${-rx * 2} 0`;
}

function titleLines(title: string, lane: GraphLane) {
  const maxLength = lane === "narrative" ? 9 : 7;
  if (title.length <= maxLength) return [title];
  return [title.slice(0, maxLength), title.slice(maxLength, maxLength * 2)];
}

function nodeShape(lane: GraphLane) {
  if (lane === "person") {
    return (
      <>
        <rect className="graph-node-shape" x="-59" y="-21" width="118" height="42" rx="21" />
        <circle className="graph-node-mark" cx="-43" cy="0" r="5" />
      </>
    );
  }

  if (lane === "space") {
    return <path className="graph-node-shape" d="M -63 20 L -63 -2 Q -63 -22 -43 -22 H 43 Q 63 -22 63 -2 L 63 20 Z" />;
  }

  return <path className="graph-node-shape" d="M -73 -21 H 76 L 63 21 H -86 Z" />;
}

export default function KnowledgeGraph({ entries, selectedId, onSelect }: KnowledgeGraphProps) {
  const [activeLanes, setActiveLanes] = useState<GraphLane[]>(DEFAULT_ACTIVE_LANES);
  const activeLaneSet = useMemo(() => new Set(activeLanes), [activeLanes]);
  const orderedActiveLanes = useMemo(
    () => DEFAULT_ACTIVE_LANES.filter((lane) => activeLaneSet.has(lane)),
    [activeLaneSet]
  );
  const visibleEntries = useMemo(
    () => entries.filter((entry) => activeLaneSet.has(laneForType(entry.type))),
    [activeLaneSet, entries]
  );
  const positions = useMemo(
    () => layoutEntriesForActiveLanes(visibleEntries, orderedActiveLanes),
    [orderedActiveLanes, visibleEntries]
  );
  const links = visibleEntries.flatMap((entry) =>
    (entry.relations || [])
      .filter((relation) => positions.has(relation.targetId))
      .map((relation) => ({
        source: entry.id,
        target: relation.targetId,
        type: relation.type
      }))
  );

  function toggleLane(lane: GraphLane) {
    setActiveLanes((current) => {
      if (current.includes(lane)) {
        return current.length === 1 ? current : current.filter((item) => item !== lane);
      }

      return [...current, lane];
    });
  }

  return (
    <div className="graph-wrap">
      <div className="graph-filterbar" aria-label="关系图筛选">
        {GRAPH_FILTERS.map((filter) => {
          const isActive = activeLaneSet.has(filter.lane);

          return (
            <button
              className={`graph-filter-button graph-filter-button--${filter.className} ${isActive ? "is-active" : ""}`}
              key={filter.lane}
              type="button"
              aria-pressed={isActive}
              onClick={() => toggleLane(filter.lane)}
            >
              <span>{filter.label}</span>
            </button>
          );
        })}
      </div>

      <svg className="graph-canvas" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="龙潭拾年策展关系图">
        <ellipse className="graph-orbit graph-orbit--outer" cx={center.x} cy={center.y} rx="455" ry="262" />
        <ellipse className="graph-orbit graph-orbit--middle" cx={center.x} cy={center.y} rx="332" ry="196" />
        <ellipse className="graph-orbit graph-orbit--inner" cx={center.x} cy={center.y} rx="172" ry="103" />

        {ORBIT_NODES.map((node, index) => (
          <circle className={`graph-orbit-node graph-orbit-node--${node.className}`} key={`${node.className}-${index}`} r="3.8">
            <animateMotion
              begin={node.begin}
              dur={node.dur}
              path={orbitPath(node.rx, node.ry)}
              repeatCount="indefinite"
            />
          </circle>
        ))}

        {links.map((link, index) => {
          const source = positions.get(link.source);
          const target = positions.get(link.target);
          if (!source || !target) return null;
          return (
            <path
              key={`${link.source}-${link.target}-${link.type}`}
              className="graph-link"
              d={curvePath(source, target)}
              style={{ "--link-delay": `${index * -0.11}s` } as CSSProperties}
            />
          );
        })}

        {links.slice(0, 28).map((link, index) => {
          const source = positions.get(link.source);
          const target = positions.get(link.target);
          if (!source || !target) return null;
          return (
            <circle className="graph-flow-particle" key={`${link.source}-${link.target}-flow`} r="2.6">
              <animateMotion
                begin={`${(index % 8) * 0.26}s`}
                dur={`${4.4 + (index % 5) * 0.3}s`}
                path={curvePath(source, target)}
                repeatCount="indefinite"
              />
            </circle>
          );
        })}

        <circle className="graph-core-halo" cx={center.x} cy={center.y} r="90" />
        <circle className="graph-core" cx={center.x} cy={center.y} r="63" />
        <text className="graph-core-text" x={center.x} y={center.y - 6} textAnchor="middle">
          龙潭拾年
        </text>
        <text className="graph-core-sub" x={center.x} y={center.y + 20} textAnchor="middle">
          Decade Curation
        </text>

        {visibleEntries.map((entry, index) => {
          const position = positions.get(entry.id);
          if (!position) return null;
          const lines = titleLines(entry.title, position.lane);
          const drift = graphNodeDrift(entry.id, index);
          return (
            <g
              className={`graph-node graph-node--${position.lane} ${selectedId === entry.id ? "is-active" : ""}`}
              key={entry.id}
              role="button"
              tabIndex={0}
              transform={`translate(${position.x} ${position.y})`}
              onClick={() => onSelect(entry.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelect(entry.id);
                }
              }}
            >
              <title>{entry.title}</title>
              <g className="graph-node-drift">
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values={`0 0; ${drift.x} ${drift.y}; ${Math.round(drift.x * -0.45)} ${Math.round(
                    drift.y * -0.45
                  )}; 0 0`}
                  dur={`${drift.duration}s`}
                  begin={`${drift.begin}s`}
                  repeatCount="indefinite"
                />
                {nodeShape(position.lane)}
                <text className="graph-node-text" textAnchor="middle" y={lines.length > 1 ? -4 : 5}>
                  {lines.map((line, lineIndex) => (
                    <tspan key={line} x="0" dy={lineIndex === 0 ? 0 : 15}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
