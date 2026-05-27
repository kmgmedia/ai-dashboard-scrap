import { ExternalLink, MapPin, CheckCircle2, XCircle, ThumbsUp, ThumbsDown } from "lucide-react";
import type { Job } from "../types";

interface JobCardProps {
  job: Job;
  index: number;
}

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 80
      ? "text-[hsl(142_71%_45%)] bg-[hsl(142_71%_45%/0.12)] border-[hsl(142_71%_45%/0.3)]"
      : score >= 60
      ? "text-[hsl(38_92%_50%)] bg-[hsl(38_92%_50%/0.12)] border-[hsl(38_92%_50%/0.3)]"
      : "text-[hsl(0_84%_60%)] bg-[hsl(0_84%_60%/0.12)] border-[hsl(0_84%_60%/0.3)]";

  const label = score >= 80 ? "HIGH FIT" : score >= 60 ? "MODERATE" : "LOW FIT";

  return (
    <div className={`flex items-center gap-2 px-2.5 py-1 rounded border ${color}`}>
      <span className="font-mono font-bold text-lg leading-none">{score}</span>
      <div className="text-right">
        <p className="text-[10px] font-mono leading-none opacity-70">{label}</p>
      </div>
    </div>
  );
}

export default function JobCard({ job, index }: JobCardProps) {
  return (
    <div
      className="card p-5 hover:border-[hsl(188_94%_55%/0.3)] transition-all duration-200 animate-fade-in"
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      {/* Header row */}
      <div className="flex items-start gap-4">
        <ScoreBadge score={job.score} />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-white text-base leading-tight">{job.title}</h3>
              <p className="text-sm text-[hsl(215_20%_60%)] mt-0.5">{job.company}</p>
            </div>

            {/* Apply recommendation */}
            <div className="flex-shrink-0">
              {job.apply_recommendation ? (
                <div className="flex items-center gap-1 text-xs font-mono text-[hsl(142_71%_45%)] bg-[hsl(142_71%_45%/0.1)] px-2 py-1 rounded">
                  <ThumbsUp className="w-3 h-3" />
                  Apply
                </div>
              ) : (
                <div className="flex items-center gap-1 text-xs font-mono text-[hsl(215_20%_40%)] bg-[hsl(220_15%_16%)] px-2 py-1 rounded">
                  <ThumbsDown className="w-3 h-3" />
                  Skip
                </div>
              )}
            </div>
          </div>

          {/* Location + date */}
          <div className="flex items-center gap-3 mt-1 text-xs text-[hsl(215_20%_45%)] font-mono">
            {job.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {job.location}
              </span>
            )}
            {job.posted_date && <span>Posted {job.posted_date}</span>}
            {job.salary_range && <span>{job.salary_range}</span>}
          </div>
        </div>
      </div>

      {/* Rationale */}
      {job.rationale && (
        <div className="mt-4 p-3 rounded-lg bg-[hsl(220_15%_9%)] border border-[hsl(220_15%_18%)]">
          <p className="text-xs text-[hsl(215_20%_55%)] leading-relaxed">{job.rationale}</p>
        </div>
      )}

      {/* Skills */}
      <div className="mt-4 flex flex-wrap gap-3">
        {/* Matched */}
        {job.matched_skills?.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[hsl(142_71%_45%)]" />
            {job.matched_skills.map((skill) => (
              <span
                key={skill}
                className="text-xs font-mono px-2 py-0.5 rounded bg-[hsl(142_71%_45%/0.1)] text-[hsl(142_71%_55%)] border border-[hsl(142_71%_45%/0.2)]"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* Missing */}
        {job.missing_skills?.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <XCircle className="w-3.5 h-3.5 text-[hsl(215_20%_35%)]" />
            {job.missing_skills.map((skill) => (
              <span
                key={skill}
                className="text-xs font-mono px-2 py-0.5 rounded bg-[hsl(220_15%_14%)] text-[hsl(215_20%_40%)] border border-[hsl(220_15%_20%)]"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      {job.doc_url && (
        <div className="mt-4 pt-4 border-t border-[hsl(220_15%_18%)]">
          <a
            href={job.doc_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-primary bg-[hsl(188_94%_55%/0.1)] hover:bg-[hsl(188_94%_55%/0.18)] border border-[hsl(188_94%_55%/0.2)] hover:border-[hsl(188_94%_55%/0.4)] px-3 py-2 rounded-lg transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Tailored Resume (Google Doc)
          </a>
        </div>
      )}
    </div>
  );
}
