import { useEffect, useMemo, useState } from "react";
import { BookOpen, Clock3, Database, Network, Search } from "lucide-react";
import { fetchSourceIndex } from "./api/askClient";
import ImageLightbox, { type LightboxImage } from "./components/ImageLightbox";
import SourceViewer from "./components/SourceViewer";
import type { SourceIndexRecord } from "./data/types";
import { wikiEntries } from "./data/wikiEntries";
import AskView from "./views/AskView";
import OverviewView from "./views/OverviewView";
import SourcesView from "./views/SourcesView";
import TimelineView from "./views/TimelineView";
import WikiView from "./views/WikiView";

type ViewId = "ask" | "overview" | "wiki" | "timeline" | "sources";

const NAV_ITEMS = [
  { id: "ask", label: "查询", icon: Search },
  { id: "overview", label: "总览", icon: Network },
  { id: "wiki", label: "Wiki", icon: BookOpen },
  { id: "timeline", label: "时间线", icon: Clock3 },
  { id: "sources", label: "来源库", icon: Database }
] as const;

function sourceRefsFromEntries(): SourceIndexRecord[] {
  return wikiEntries.flatMap((entry) =>
    entry.sources.map((source) => ({
      id: source.sourceId,
      path: source.path,
      filename: source.path.split("/").pop() || source.path,
      type: source.type,
      title: source.note,
      textPreview: source.quote || source.note,
      years: entry.years,
      keywords: [entry.title, ...entry.tags],
      relatedEntryIds: [entry.id]
    }))
  );
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>("ask");
  const [selectedEntryId, setSelectedEntryId] = useState(wikiEntries[0]?.id);
  const [sources, setSources] = useState<SourceIndexRecord[]>([]);
  const [selectedSourceId, setSelectedSourceId] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<LightboxImage | null>(null);

  useEffect(() => {
    void fetchSourceIndex().then(setSources).catch(() => setSources([]));
  }, []);

  const entriesById = useMemo(
    () => Object.fromEntries(wikiEntries.map((entry) => [entry.id, entry])),
    []
  );

  const sourcesById = useMemo(() => {
    const merged = [...sources, ...sourceRefsFromEntries()];
    return Object.fromEntries(merged.map((source) => [source.id, source]));
  }, [sources]);

  const selectedSource = selectedSourceId ? sourcesById[selectedSourceId] : null;

  function selectEntry(entryId: string) {
    setSelectedEntryId(entryId);
    setActiveView("wiki");
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand-lockup">
          <span>龙潭拾年策展</span>
          <small>Longtan Decade Curation</small>
        </div>
        <nav className="app-nav" aria-label="主导航">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                className={activeView === item.id ? "is-active" : ""}
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <main className="app-main">
        {activeView === "ask" && (
          <AskView
            entriesById={entriesById}
            sourcesById={sourcesById}
            onSourceSelect={setSelectedSourceId}
            onEntrySelect={selectEntry}
            onImageOpen={setSelectedImage}
          />
        )}
        {activeView === "overview" && (
          <OverviewView
            entries={wikiEntries}
            sourceCount={sources.length}
            selectedId={selectedEntryId}
            onEntrySelect={selectEntry}
            onImageOpen={setSelectedImage}
          />
        )}
        {activeView === "wiki" && (
          <WikiView
            entries={wikiEntries}
            selectedId={selectedEntryId}
            onEntrySelect={selectEntry}
            onSourceSelect={setSelectedSourceId}
            onImageOpen={setSelectedImage}
          />
        )}
        {activeView === "timeline" && <TimelineView entries={wikiEntries} onEntrySelect={selectEntry} />}
        {activeView === "sources" && <SourcesView sources={sources} onSourceSelect={setSelectedSourceId} />}
      </main>

      <SourceViewer source={selectedSource} onClose={() => setSelectedSourceId(null)} />
      <ImageLightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
    </div>
  );
}
