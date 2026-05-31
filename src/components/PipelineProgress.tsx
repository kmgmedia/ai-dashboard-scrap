import { useEffect, useState } from "react";
import {
  Clock, Search, Filter, Brain, FileText, Database, BarChart2,
  CheckCircle2, Loader2,
} from "lucide-react";
import { PIPELINE_STAGES } from "../types";
import type { FormData } from "../types";

const STAGE_ICONS = [Clock, Search, Filter, Brain, FileText, Database, BarChart2];

interface PipelineProgressProps {
  params: FormData;
  onComplete?: () => void;
}

type StageStatus = "pending" | "running" | "done";

export default function PipelineProgress({ params }: PipelineProgressProps) {
  const [stageStatuses, setStageStatuses] = useState<StageStatus[]>(
    PIPELINE_STAGES.map(() => "pending")
  );
  const [currentStage, setCurrentStage] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [animationDone, setAnimationDone] = useState(false);

  // Advance through stages using each stage's duration
  useEffect(() => {
    let stage = 0;

    const advance = () => {
      if (stage >= PIPELINE_STAGES.length) return;

      setCurrentStage(stage);
      setStageStatuses((prev) => {
        const next = [...prev];
        if (stage > 0) next[stage - 1] = "done";
        next[stage] = "running";
        return next;
      });

      const duration = PIPELINE_STAGES[stage].duration;
      stage++;
      if (stage < PIPELINE_STAGES.length) {
        setTimeout(advance, duration);
      } else {
        setTimeout(() => setAnimationDone(true), duration);
      }
    };

    advance();
  }, []);

  // Elapsed timer
  useEffect(() => {
    const id = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const completedCount = stageStatuses.filter((s) => s === "done").length;
  const progressPct = Math.round((completedCount / PIPELINE_STAGES.length) * 100);
  const sourceLabel = params.source === "indeed" ? "Indeed" : "LinkedIn";
  const sourceUrl = params.source === "indeed" ? params.indeedUrl : params.linkedinUrl;

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      {/* Title */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sky-200 bg-sky-50 mb-4">
          <Loader2 className="w-3.5 h-3.5 text-primary animate-spin" />
          <span className="text-xs font-mono text-primary tracking-wide">PIPELINE EXECUTING</span>
        </div>
        <h2 className="text-2xl font-bold text-slate-950 mb-1">Processing your request</h2>
        <p className="text-sm text-slate-600">
          Scraping <span className="font-mono text-primary">{params.jobCount}</span> jobs from {sourceLabel}
        </p>
        <p className="text-xs font-mono text-slate-400 mt-1 max-w-lg mx-auto truncate px-4">
          {sourceUrl}
        </p>
      </div>

      {/* Progress bar */}
      <div className="card p-6 mb-4">
        <div className="flex items-center justify-between mb-2 text-xs font-mono">
          <span className="text-slate-500">Overall progress</span>
          <span className="text-primary">{progressPct}%</span>
        </div>
        <div className="h-2 rounded-full bg-sky-100 overflow-hidden">
          <div
            className="h-full gradient-primary rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-2 text-xs font-mono text-slate-500">
          <span>Stage {Math.min(currentStage + 1, PIPELINE_STAGES.length)} of {PIPELINE_STAGES.length}</span>
          <span>Elapsed: {elapsed}s</span>
        </div>
      </div>

      {/* Stages */}
      <div className="space-y-2">
        {PIPELINE_STAGES.map((stage, index) => {
          const Icon = STAGE_ICONS[index];
          const status = stageStatuses[index];
          const isRunning = status === "running";
          const isDone = status === "done";

          return (
            <div
              key={stage.id}
              className={`card px-4 py-3.5 flex items-center gap-4 transition-all duration-300 ${
                isRunning
                  ? "border-[hsl(222_89%_56%/0.35)] bg-[hsl(222_89%_56%/0.06)] animate-pulse-glow"
                  : isDone
                  ? "border-[hsl(142_71%_45%/0.3)] bg-[hsl(142_71%_45%/0.04)]"
                  : "opacity-40"
              }`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Icon */}
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  isDone
                    ? "bg-[hsl(142_71%_45%/0.15)]"
                    : isRunning
                    ? "bg-[hsl(188_94%_55%/0.15)]"
                    : "bg-slate-100"
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-4.5 h-4.5 text-[hsl(142_71%_45%)]" />
                ) : isRunning ? (
                  <Loader2 className="w-4 h-4 text-primary animate-spin" />
                ) : (
                  <Icon className="w-4 h-4 text-slate-400" />
                )}
              </div>

              {/* Label */}
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-medium ${
                    isDone ? "text-[hsl(142_71%_38%)]" : isRunning ? "text-slate-950" : "text-slate-400"
                  }`}
                >
                  {stage.label}
                </p>
                <p className="text-xs text-slate-500 font-mono mt-0.5">
                  {stage.id === 1 ? `Collecting ${sourceLabel} listings` : stage.sublabel}
                </p>
              </div>

              {/* Status badge */}
              <div className="flex-shrink-0">
                {isDone && (
                  <span className="text-xs font-mono text-[hsl(142_71%_45%)] bg-[hsl(142_71%_45%/0.12)] px-2 py-0.5 rounded">
                    DONE
                  </span>
                )}
                {isRunning && (
                  <span className="text-xs font-mono text-primary bg-[hsl(188_94%_55%/0.12)] px-2 py-0.5 rounded animate-pulse">
                    RUNNING
                  </span>
                )}
                {status === "pending" && (
                  <span className="text-xs font-mono text-slate-400 px-2 py-0.5">
                    PENDING
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Extended wait message — appears after animation completes */}
      {animationDone && (
        <div className="mt-4 card px-4 py-3.5 border-[hsl(38_92%_60%/0.3)] bg-[hsl(38_92%_60%/0.09)] flex items-center gap-3">
          <Loader2 className="w-4 h-4 text-[hsl(38_92%_60%)] animate-spin flex-shrink-0" />
          <div>
            <p className="text-xs font-medium text-[hsl(38_92%_60%)]">Finalizing results…</p>
            <p className="text-xs text-slate-500 font-mono mt-0.5">
              GPT-4 is still scoring — typically 2–5 min for {params.jobCount} jobs. Do not close this tab.
            </p>
          </div>
          <span className="ml-auto text-xs font-mono text-slate-500">{elapsed}s</span>
        </div>
      )}

      {!animationDone && (
        <p className="text-center text-xs text-slate-400 font-mono mt-6">
          Do not close this tab — results will load automatically
        </p>
      )}
    </div>
  );
}
