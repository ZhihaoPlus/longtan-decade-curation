import type { WikiEntry } from "../data/types";

interface TimelineViewProps {
  entries: WikiEntry[];
  onEntrySelect: (entryId: string) => void;
}

export default function TimelineView({ entries, onEntrySelect }: TimelineViewProps) {
  const years = Array.from(new Set(entries.flatMap((entry) => entry.years))).sort();

  return (
    <div className="timeline-layout">
      <section className="section-heading">
        <span className="eyebrow">Ten-year archive</span>
        <h1>龙潭十年线索</h1>
      </section>

      <div className="timeline-list">
        {years.map((year) => {
          const yearEntries = entries.filter((entry) => entry.years.includes(year));
          return (
            <section className="timeline-year" key={year}>
              <div className="timeline-marker">{year}</div>
              <div className="timeline-items">
                {yearEntries.map((entry) => (
                  <button key={`${year}-${entry.id}`} type="button" onClick={() => onEntrySelect(entry.id)}>
                    <span>{entry.title}</span>
                    <small>{entry.summary}</small>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
