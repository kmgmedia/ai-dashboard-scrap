import { useEffect, useState } from "react";
import { CheckCircle2, RotateCcw, ExternalLink, Clock, Loader2 } from "lucide-react";
import type { FormData } from "../types";
import { PIPELINE_STAGES } from "../types";

interface PipelineLaunchedProps {
  params: FormData;
  onReset: () => void;
}

function formatElapsed(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s.toString().padStart(2, "0")}s` : `${s}s`;
}

export default function PipelineLaunched({ params, onReset }: PipelineLaunchedProps) {
  const [elapsed, setElapsed] = useState(0);
  const [currentStage, setCurrentStage] = useState(0);
  const [done, setDone] = useState(false);

  // Tick elapsed timer
  useEffect(() => {
    const id = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // Auto-advance stages to simulate pipeline progress
  useEffect(() => {
    let stage = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const advance = () => {
      if (stage >= PIPELINE_STAGES.length - 1) {
        setCurrentStage(PIPELINE_STAGES.length - 1);
        setDone(true);
        return;
      }
      setCurrentStage(stage);
      stage++;
      timeout = setTimeout(advance, PIPELINE_STAGES[stage - 1].duration);
    };

    advance();
    return () => clearTimeout(timeout);
  }, []);

  const progressPct = Math.round(((currentStage + 1) / PIPELINE_STAGES.length) * 100);

  return (
    <div className="max-w-2xl mx-auto animate-fade-in space-y-5">

      {/* Status card */}
      <div className="card p-6 text-center border-[hsl(142_71%_45%/0.3)] bg-[hsl(142_71%_45%/0.04)]">
        <div className="w-14 h-14 rounded-full bg-[hsl(142_71%_45%/0.15)] flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-7 h-7 text-[hsl(142_71%_45%)]" />
        </div>
        <h2 className="text-xl font-bold text-white mb-1">Pipeline Started Successfully</h2>
        <p className="text-sm text-[hsl(215_20%_55%)]">
          n8n received your request and the workflow is now running in the background.
        </p>
      </div>

      {/* What was submitted */}
      <div className="card p-5 space-y-3">
        <p className="text-xs font-mono text-[hsl(215_20%_50%)] uppercase tracking-wider">Submitted Parameters</p>
        <div className="space-y-2 text-sm">
          <div className="flex gap-3">
            <span className="text-[hsl(215_20%_45%)] w-28 flex-shrink-0">LinkedIn URL</span>
            <span className="text-white font-mono text-xs truncate">{params.linkedinUrl}</span>
          </div>
          <div className="flex gap-3">
            <span className="text-[hsl(215_20%_45%)] w-28 flex-shrink-0">Jobs to scrape</span>
            <span className="text-primary font-mono font-bold">{params.jobCount}</span>
          </div>

        </div>
      </div>

      {/* Pipeline progress */}
      <div className="card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-mono text-[hsl(215_20%_50%)] uppercase tracking-wider">
            Pipeline Progress
          </p>
          <div className="flex items-center gap-2 text-xs font-mono text-[hsl(215_20%_45%)]">
            <Clock className="w-3.5 h-3.5" />
            {formatElapsed(elapsed)} elapsed
          </div>
        </div>

        {/* Progress bar */}
        <div>
          <div className="flex justify-between text-xs font-mono mb-1.5">
            <span className="text-[hsl(215_20%_50%)]">{PIPELINE_STAGES[currentStage]?.label}</span>
            <span className="text-primary">{progressPct}%</span>
          </div>
          <div className="h-2 rounded-full bg-[hsl(220_15%_18%)] overflow-hidden">
            <div
              className="h-full gradient-primary rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Stage list */}
        <div className="space-y-1.5">
          {PIPELINE_STAGES.map((stage, index) => {
            const isDone = index < currentStage;
            const isRunning = index === currentStage && !done;
            const isFinished = done && index === currentStage;

            return (
              <div
                key={stage.id}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-all ${
                  isDone || isFinished
                    ? "text-[hsl(142_71%_45%)]"
                    : isRunning
                    ? "text-white bg-[hsl(188_94%_55%/0.06)]"
                    : "text-[hsl(215_20%_30%)]"
                }`}
              >
                {isDone || isFinished ? (
                  <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                ) : isRunning ? (
                  <Loader2 className="w-3.5 h-3.5 flex-shrink-0 animate-spin text-primary" />
                ) : (
                  <span className="w-3.5 h-3.5 flex-shrink-0 rounded-full border border-[hsl(215_20%_25%)]" />
                )}
                <span className="font-mono">{stage.label}</span>
                <span className="text-[hsl(215_20%_35%)] ml-auto">{stage.sublabel}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Where to find results */}
      <div className="card p-5 border-[hsl(188_94%_55%/0.2)] bg-[hsl(188_94%_55%/0.04)] space-y-3">
        <p className="text-xs font-mono text-primary uppercase tracking-wider">Where Are My Results?</p>
        <p className="text-sm text-[hsl(215_20%_65%)] leading-relaxed">
          n8n is running the full pipeline in the background — scraping LinkedIn,
          scoring each job with GPT-4, generating tailored resumes, and logging
          everything to your Google Sheet.
        </p>
        <p className="text-sm text-white font-medium">
          Check your Google Sheets in <span className="text-primary">2–5 minutes</span> to see all results.
        </p>
        <a
          href="https://sheets.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-mono text-primary bg-[hsl(188_94%_55%/0.1)] hover:bg-[hsl(188_94%_55%/0.18)] border border-[hsl(188_94%_55%/0.2)] hover:border-[hsl(188_94%_55%/0.4)] px-3 py-2 rounded-lg transition-all"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          Open Google Sheets
        </a>
      </div>

      {/* Run another */}
      <button
        onClick={onReset}
        className="w-full flex items-center justify-center gap-2 text-sm font-medium text-[hsl(215_20%_60%)] hover:text-white border border-[hsl(220_15%_20%)] hover:border-[hsl(220_15%_30%)] py-3 rounded-lg transition-all"
      >
        <RotateCcw className="w-4 h-4" />
        Run Another Search
      </button>
    </div>
  );
}
