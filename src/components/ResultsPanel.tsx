import { useState } from "react";
import {
  BarChart2, Clock, FileText, CheckCircle2,
  RotateCcw, SlidersHorizontal, TrendingUp,
} from "lucide-react";
import type { RunResult, FormData } from "../types";
import JobCard from "./JobCard";

interface ResultsPanelProps {
  result: RunResult;
  params: FormData;
  onReset: () => void;
  durationSeconds?: number;
}

type SortOption = "score_desc" | "score_asc" | "company";
type FilterOption = "all" | "apply" | "high" | "moderate";

export default function ResultsPanel({ result, params, onReset, durationSeconds }: ResultsPanelProps) {
  const [sort, setSort] = useState<SortOption>("score_desc");
  const [filter, setFilter] = useState<FilterOption>("all");

  const filteredJobs = result.jobs
    .filter((job) => {
      if (filter === "apply")    return job.apply_recommendation;
      if (filter === "high")     return job.score >= 80;
      if (filter === "moderate") return job.score >= 60 && job.score < 80;
      return true;
    })
    .sort((a, b) => {
      if (sort === "score_desc") return b.score - a.score;
      if (sort === "score_asc")  return a.score - b.score;
      return a.company.localeCompare(b.company);
    });

  const ts = result.timestamp
    ? new Date(result.timestamp).toLocaleString()
    : new Date().toLocaleString();

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[hsl(142_71%_45%/0.3)] bg-[hsl(142_71%_45%/0.08)] mb-3">
            <CheckCircle2 className="w-3.5 h-3.5 text-[hsl(142_71%_45%)]" />
            <span className="text-xs font-mono text-[hsl(142_71%_45%)] tracking-wide">PIPELINE COMPLETE</span>
          </div>
          <h2 className="text-2xl font-bold text-white">
            Pipeline Results
          </h2>
          <p className="text-xs text-[hsl(215_20%_45%)] font-mono mt-1 max-w-lg truncate">{params.linkedinUrl}</p>
          <p className="text-xs text-[hsl(215_20%_45%)] font-mono mt-0.5">
            {ts} · {params.jobCount} jobs requested
            {durationSeconds && <> · Completed in {durationSeconds}s</>}
            {result.execution_id && <> · Run ID: {result.execution_id}</>}
          </p>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-2 text-sm text-[hsl(215_20%_55%)] hover:text-white border border-[hsl(220_15%_20%)] hover:border-[hsl(220_15%_30%)] px-3 py-2 rounded-lg transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          New Run
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { icon: BarChart2, label: "Scraped",   value: result.stats.total_scraped,   color: "text-[hsl(215_20%_70%)]" },
          { icon: TrendingUp, label: "Evaluated", value: result.stats.total_evaluated, color: "text-[hsl(215_20%_70%)]" },
          { icon: CheckCircle2, label: "Passed",  value: result.stats.total_passed,    color: "text-primary" },
          { icon: FileText,   label: "Resumes",   value: result.stats.total_resumes,   color: "text-[hsl(142_71%_45%)]" },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="card p-4 text-center">
            <Icon className={`w-5 h-5 mx-auto mb-1.5 ${color}`} />
            <p className={`text-2xl font-bold font-mono ${color}`}>{value}</p>
            <p className="text-xs text-[hsl(215_20%_45%)] mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Filters & sort */}
      <div className="card p-3 mb-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5 text-xs text-[hsl(215_20%_50%)]">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span className="font-mono">Filter:</span>
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {(["all", "apply", "high", "moderate"] as FilterOption[]).map((opt) => (
            <button
              key={opt}
              onClick={() => setFilter(opt)}
              className={`text-xs font-mono px-2.5 py-1 rounded transition-all ${
                filter === opt
                  ? "bg-[hsl(188_94%_55%/0.15)] text-primary border border-[hsl(188_94%_55%/0.3)]"
                  : "text-[hsl(215_20%_45%)] border border-[hsl(220_15%_20%)] hover:border-[hsl(220_15%_30%)] hover:text-white"
              }`}
            >
              {opt === "all" ? "All" : opt === "apply" ? "Apply Only" : opt === "high" ? "Score ≥ 80" : "Score 60–79"}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-[hsl(215_20%_45%)]" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="text-xs font-mono bg-[hsl(220_15%_9%)] border border-[hsl(220_15%_20%)] text-[hsl(215_20%_60%)] rounded px-2 py-1 focus:outline-none focus:border-[hsl(188_94%_55%)]"
          >
            <option value="score_desc">Score: High → Low</option>
            <option value="score_asc">Score: Low → High</option>
            <option value="company">Company A–Z</option>
          </select>
        </div>
      </div>

      {/* Job count */}
      <p className="text-xs text-[hsl(215_20%_45%)] font-mono mb-3">
        Showing {filteredJobs.length} of {result.jobs.length} results
      </p>

      {/* Job list */}
      {filteredJobs.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="text-[hsl(215_20%_45%)] text-sm">No jobs match the current filter.</p>
          <button
            onClick={() => setFilter("all")}
            className="mt-3 text-xs text-primary font-mono hover:underline"
          >
            Clear filter
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredJobs.map((job, i) => (
            <JobCard key={job.job_id ?? i} job={job} index={i} />
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="mt-8 pt-6 border-t border-[hsl(220_15%_18%)] flex items-center justify-between">
        <p className="text-xs text-[hsl(215_20%_35%)] font-mono">
          Full audit trail logged to Google Sheets
        </p>
        <button
          onClick={onReset}
          className="flex items-center gap-2 text-sm font-medium text-primary hover:text-white border border-[hsl(188_94%_55%/0.3)] hover:border-[hsl(188_94%_55%)] px-4 py-2 rounded-lg transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          Run Another Search
        </button>
      </div>
    </div>
  );
}
