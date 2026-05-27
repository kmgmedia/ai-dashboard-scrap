import { useState } from "react";
import { Link, Hash, Zap, ExternalLink, AlertCircle } from "lucide-react";
import type { FormData } from "../types";

interface JobSearchFormProps {
  onSubmit: (data: FormData) => void;
  loading?: boolean;
}

export default function JobSearchForm({ onSubmit, loading }: JobSearchFormProps) {
  const [form, setForm] = useState<FormData>({
    linkedinUrl: "",
    jobCount: 20,
  });
  const [urlError, setUrlError] = useState("");

  const isValidLinkedInUrl = (url: string) =>
    url.includes("linkedin.com/jobs");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUrlError("");

    if (!form.linkedinUrl.trim()) {
      setUrlError("Please paste a LinkedIn job search URL.");
      return;
    }
    if (!isValidLinkedInUrl(form.linkedinUrl)) {
      setUrlError("URL must be a LinkedIn Jobs search link (linkedin.com/jobs/...)");
      return;
    }

    onSubmit(form);
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">

      {/* Intro */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[hsl(188_94%_55%/0.3)] bg-[hsl(188_94%_55%/0.08)] mb-4">
          <Zap className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-mono text-primary tracking-wide">PIPELINE READY</span>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">
          AI Job Intelligence Dashboard
        </h1>
        <p className="text-[hsl(215_20%_60%)] text-sm leading-relaxed max-w-lg mx-auto">
          Set up your LinkedIn search, paste your resume, describe your target role —
          then the pipeline scrapes, scores, and tailors everything automatically.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* ── SECTION 1: LinkedIn URL ── */}
        <div className="card p-5 space-y-4">
          <p className="text-xs font-mono text-[hsl(215_20%_50%)] uppercase tracking-wider">
            Step 1 — LinkedIn Search
          </p>

          {/* How-to hint */}
          <div className="flex gap-3 p-3 rounded-lg bg-[hsl(188_94%_55%/0.05)] border border-[hsl(188_94%_55%/0.12)]">
            <ExternalLink className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-xs text-[hsl(215_20%_60%)] leading-relaxed">
              Go to{" "}
              <span className="text-primary font-mono">linkedin.com/jobs</span>
              {" "}→ search your role → apply filters → copy the full URL from your browser.
            </p>
          </div>

          {/* LinkedIn URL */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[hsl(215_20%_60%)] uppercase tracking-wider flex items-center gap-1.5">
              <Link className="w-3.5 h-3.5" />
              LinkedIn Job Search URL <span className="text-[hsl(0_84%_60%)]">*</span>
            </label>
            <textarea
              value={form.linkedinUrl}
              onChange={(e) => {
                setForm({ ...form, linkedinUrl: e.target.value });
                if (urlError) setUrlError("");
              }}
              placeholder="https://www.linkedin.com/jobs/search/?keywords=AI+Engineer&location=Remote&f_WT=2"
              rows={2}
              className={`w-full bg-[hsl(220_15%_9%)] border rounded-lg px-4 py-3 text-sm text-white placeholder:text-[hsl(215_20%_30%)] focus:outline-none focus:ring-1 transition-colors resize-none font-mono text-xs leading-relaxed ${
                urlError
                  ? "border-[hsl(0_84%_60%/0.6)] focus:border-[hsl(0_84%_60%)] focus:ring-[hsl(0_84%_60%/0.2)]"
                  : "border-[hsl(220_15%_20%)] focus:border-[hsl(188_94%_55%)] focus:ring-[hsl(188_94%_55%/0.3)]"
              }`}
            />
            {urlError && (
              <div className="flex items-center gap-1.5 text-xs text-[hsl(0_84%_60%)]">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                {urlError}
              </div>
            )}
          </div>

          {/* Job Count */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[hsl(215_20%_60%)] uppercase tracking-wider flex items-center gap-1.5">
              <Hash className="w-3.5 h-3.5" />
              Number of Jobs to Scrape
            </label>
            <div className="grid grid-cols-5 gap-2">
              {[10, 20, 30, 50, 100].map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => setForm({ ...form, jobCount: count })}
                  className={`py-2.5 rounded-lg border text-sm font-mono font-medium transition-all ${
                    form.jobCount === count
                      ? "border-[hsl(188_94%_55%)] bg-[hsl(188_94%_55%/0.12)] text-primary"
                      : "border-[hsl(220_15%_20%)] bg-[hsl(220_15%_9%)] text-[hsl(215_20%_55%)] hover:border-[hsl(220_15%_30%)] hover:text-white"
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
            <p className="text-xs text-[hsl(215_20%_40%)]">
              Higher counts take longer — GPT-4 scores every listing individually.
            </p>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full gradient-primary text-[hsl(220_18%_8%)] font-semibold py-4 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 active:scale-[0.99] transition-all text-sm"
        >
          <Zap className="w-4 h-4" />
          Start Pipeline
        </button>
      </form>

      {/* Footer */}
      <p className="text-center text-xs text-[hsl(215_20%_35%)] mt-5 font-mono">
        Powered by n8n · Apify · OpenAI GPT-4 · Google Docs API
      </p>
    </div>
  );
}
