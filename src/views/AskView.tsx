import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { askLongtan, fetchApiHealth, type ApiHealth } from "../api/askClient";
import ResultCard from "../components/ResultCard";
import type { AskLongtanResult, SourceIndexRecord, WikiEntry } from "../data/types";

interface AskViewProps {
  entriesById: Record<string, WikiEntry>;
  sourcesById: Record<string, SourceIndexRecord>;
  onSourceSelect: (sourceId: string) => void;
  onEntrySelect: (entryId: string) => void;
  onImageOpen: (image: { src: string; alt: string }) => void;
}

export default function AskView({ entriesById, sourcesById, onSourceSelect, onEntrySelect, onImageOpen }: AskViewProps) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<AskLongtanResult | null>(null);
  const [health, setHealth] = useState<ApiHealth | null>(null);
  const [useAi, setUseAi] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const didAsk = useRef(false);

  async function runAsk(nextQuery = query, forceTemplate = false) {
    const cleanQuery = nextQuery.trim();
    if (!cleanQuery) return;
    setIsLoading(true);
    setError("");
    try {
      const answer = await askLongtan(cleanQuery, { forceTemplate });
      setResult(answer);
    } catch (askError) {
      setError(askError instanceof Error ? askError.message : "Ask Longtan failed");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (didAsk.current) return;
    didAsk.current = true;
    void fetchApiHealth().then(setHealth);
    void runAsk("我想了解曾伟", true);
  }, []);

  return (
    <div className="ask-layout">
      <section className="ask-panel">
        <span className="eyebrow">Ask Longtan</span>
        <h1>搜索一个人、空间、事件，得到一组可追溯档案输出</h1>
        <div className="api-status-row">
          <span className={health?.mode === "ai-ready" ? "api-status is-ai" : "api-status"}>
            {health?.mode === "ai-ready" ? "AI 已连接" : "模板模式"}
          </span>
          {health?.model && <small>{health.model}</small>}
        </div>
        <label className="ai-toggle">
          <input
            type="checkbox"
            checked={useAi}
            disabled={health?.mode !== "ai-ready"}
            onChange={(event) => setUseAi(event.target.checked)}
          />
          <span>AI 搜索</span>
        </label>

        <form
          className="ask-box"
          onSubmit={(event) => {
            event.preventDefault();
            void runAsk(query, !useAi);
          }}
        >
          <label htmlFor="ask-query">档案查询</label>
          <div className="ask-input-row">
            <input
              id="ask-query"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="例如：我想了解曾伟"
            />
            <button className="primary-button" type="submit" disabled={isLoading}>
              <Search size={18} />
              {isLoading ? "检索中" : "查询"}
            </button>
          </div>
        </form>
      </section>

      <section className="answer-panel">
        {error && <div className="error-state">{error}</div>}
        {isLoading && (
          <div className="loading-state">
            <span />
            <p>正在从 Wiki 条目和来源索引中组织答案</p>
          </div>
        )}
        {!isLoading && result && (
          <ResultCard
            result={result}
            entriesById={entriesById}
            sourcesById={sourcesById}
            onSourceSelect={onSourceSelect}
            onEntrySelect={onEntrySelect}
            onOutputRequest={(prompt) => {
              setQuery(prompt);
              void runAsk(prompt, !useAi);
            }}
            onImageOpen={onImageOpen}
          />
        )}
      </section>
    </div>
  );
}
