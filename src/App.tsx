import { useState, useRef } from "react";
import { AlertCircle, RotateCcw } from "lucide-react";
import Header from "./components/Header";
import JobSearchForm from "./components/JobSearchForm";
import PipelineProgress from "./components/PipelineProgress";
import PipelineLaunched from "./components/PipelineLaunched";
import ResultsPanel from "./components/ResultsPanel";
import { runPipeline } from "./lib/api";
import type { AppState, FormData, RunResult } from "./types";

export default function App() {
  const [appState, setAppState] = useState<AppState>("idle");
  const [params, setParams]     = useState<FormData | null>(null);
  const [result, setResult]     = useState<RunResult | null>(null);
  const [error, setError]       = useState<string | null>(null);
  const startTime               = useRef<number>(0);
  const [duration, setDuration] = useState<number | undefined>();

  const handleSubmit = async (formData: FormData) => {
    setParams(formData);
    setAppState("running");
    setError(null);
    startTime.current = Date.now();

    try {
      const res = await runPipeline(formData);
      const elapsed = Math.round((Date.now() - startTime.current) / 1000);
      setDuration(elapsed);
      setResult(res);
      setAppState("success");
    } catch (err) {
      let msg = err instanceof Error ? err.message : "An unexpected error occurred.";
      if (msg === "Failed to fetch") {
        msg = "Cannot reach n8n. Make sure your n8n instance is running and the webhook is active.";
      }
      setError(msg);
      setAppState("error");
    }
  };

  const handleReset = () => {
    setAppState("idle");
    setParams(null);
    setResult(null);
    setError(null);
    setDuration(undefined);
  };

  return (
    <div className="min-h-screen bg-[hsl(220_18%_8%)]">
      <Header liveIndicator={appState === "running"} />

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* IDLE — search form */}
        {appState === "idle" && (
          <JobSearchForm onSubmit={handleSubmit} />
        )}

        {/* RUNNING — pipeline animation */}
        {appState === "running" && params && (
          <PipelineProgress params={params} />
        )}

        {/* SUCCESS — async launch (n8n "Immediately" mode, no job data yet) */}
        {appState === "success" && params && result && result.jobs.length === 0 && (
          <PipelineLaunched params={params} onReset={handleReset} />
        )}

        {/* SUCCESS — sync results (n8n returned full job data) */}
        {appState === "success" && result && result.jobs.length > 0 && params && (
          <ResultsPanel
            result={result}
            params={params}
            onReset={handleReset}
            durationSeconds={duration}
          />
        )}

        {/* ERROR */}
        {appState === "error" && (
          <div className="max-w-2xl mx-auto animate-fade-in">
            <div className="card border-[hsl(0_84%_60%/0.3)] bg-[hsl(0_84%_60%/0.05)] p-8 text-center">
              <AlertCircle className="w-10 h-10 text-[hsl(0_84%_60%)] mx-auto mb-4" />
              <h2 className="text-xl font-bold text-white mb-2">Pipeline Failed</h2>
              <p className="text-sm text-[hsl(215_20%_60%)] mb-2 leading-relaxed max-w-md mx-auto">
                {error}
              </p>
              {error?.includes("VITE_N8N_WEBHOOK_URL") && (
                <div className="mt-4 p-3 rounded-lg bg-[hsl(220_15%_9%)] border border-[hsl(220_15%_20%)] text-left">
                  <p className="text-xs font-mono text-[hsl(215_20%_50%)] mb-1">Quick fix:</p>
                  <p className="text-xs font-mono text-[hsl(188_94%_55%)]">
                    Create a <span className="text-white">.env</span> file and add:
                  </p>
                  <code className="block mt-1 text-xs font-mono text-[hsl(38_92%_60%)] whitespace-pre">
                    VITE_N8N_WEBHOOK_URL=https://your-n8n.com/webhook/xxx
                  </code>
                </div>
              )}
              <button
                onClick={handleReset}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white bg-[hsl(220_15%_16%)] hover:bg-[hsl(220_15%_20%)] border border-[hsl(220_15%_24%)] px-4 py-2.5 rounded-lg transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                Try Again
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
