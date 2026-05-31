import { useState } from "react";
import { Link, Hash, Zap, ExternalLink, AlertCircle } from "lucide-react";
import type { FormData, JobSource } from "../types";

interface JobSearchFormProps {
  onSubmit: (data: FormData) => void;
  loading?: boolean;
}

const JOB_SOURCES: JobSource[] = ["linkedin", "indeed"];

const PLATFORM_CONFIG = {
  linkedin: {
    label: "LinkedIn",
    hint: (
      <>
        Go to <span className="text-primary font-mono">linkedin.com/jobs</span>{" "}
        - search your role - apply filters - copy the full URL from your browser.
      </>
    ),
    validate: (url: string) => isLinkedInUrl(url),
    errorMsg: "URL must be a LinkedIn Jobs search link (linkedin.com/jobs/...)",
    placeholder:
      "https://www.linkedin.com/jobs/search/?keywords=AI+Engineer&location=Remote&f_WT=2",
    inputLabel: "LinkedIn Job Search URL",
  },
  indeed: {
    label: "Indeed",
    hint: (
      <>
        Go to <span className="text-primary font-mono">indeed.com/jobs</span> -
        search your role - apply filters - copy the full URL from your browser.
      </>
    ),
    validate: (url: string) => isIndeedUrl(url),
    errorMsg: "URL must be an Indeed job search link (indeed.com/jobs?...)",
    placeholder: "https://www.indeed.com/jobs?q=AI+Engineer&l=Remote",
    inputLabel: "Indeed Job Search URL",
  },
} as const;

export default function JobSearchForm({
  onSubmit,
  loading,
}: JobSearchFormProps) {
  const [source, setSource] = useState<JobSource>("linkedin");
  const [form, setForm] = useState<FormData>({
    source: "linkedin",
    linkedinUrl: "",
    indeedUrl: "",
    jobCount: 20,
  });
  const [urlError, setUrlError] = useState("");

  const config = PLATFORM_CONFIG[source];
  const currentUrl = source === "linkedin" ? form.linkedinUrl : form.indeedUrl;

  const handleSourceSwitch = (next: JobSource) => {
    setSource(next);
    setForm((f) => ({ ...f, source: next }));
    setUrlError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUrlError("");

    if (!currentUrl.trim()) {
      setUrlError(`Please paste a ${config.label} job search URL.`);
      return;
    }

    if (!config.validate(currentUrl)) {
      setUrlError(config.errorMsg);
      return;
    }

    onSubmit(form);
  };

  const handleUrlChange = (value: string) => {
    const detectedSource = getSourceFromUrl(value) ?? source;

    if (detectedSource !== source) {
      setSource(detectedSource);
    }

    setForm((f) =>
      detectedSource === "linkedin"
        ? { ...f, source: detectedSource, linkedinUrl: value }
        : { ...f, source: detectedSource, indeedUrl: value },
    );
    if (urlError) setUrlError("");
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sky-200 bg-sky-50 mb-4">
          <Zap className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-mono text-primary tracking-wide">
            PIPELINE READY
          </span>
        </div>
        <h1 className="text-3xl font-bold text-slate-950 mb-2">
          AI Job Intelligence Dashboard
        </h1>
        <p className="text-slate-600 text-sm leading-relaxed max-w-lg mx-auto">
          Paste your job search URL, choose how many listings to scrape - then
          the pipeline evaluates each role with GPT-4, tailors your resume, and
          logs everything to Google Sheets automatically.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="card p-5 space-y-4">
          <p className="text-xs font-mono text-slate-500 uppercase tracking-wider">
            Step 1 - Job Search
          </p>

          <div className="flex gap-2 p-1 rounded-lg bg-sky-50 border border-sky-100">
            {JOB_SOURCES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleSourceSwitch(item)}
                className={`flex-1 py-2 rounded-md text-xs font-mono font-medium uppercase tracking-wider transition-all ${
                  source === item
                    ? "bg-white border border-sky-200 text-primary shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {PLATFORM_CONFIG[item].label}
              </button>
            ))}
          </div>

          <div className="flex gap-3 p-3 rounded-lg bg-sky-50 border border-sky-100">
            <ExternalLink className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-xs text-slate-600 leading-relaxed">
              {config.hint}
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
              <Link className="w-3.5 h-3.5" />
              {config.inputLabel}{" "}
              <span className="text-[hsl(0_84%_60%)]">*</span>
            </label>
            <textarea
              value={currentUrl}
              onChange={(e) => handleUrlChange(e.target.value)}
              placeholder={config.placeholder}
              rows={2}
              className={`w-full bg-white border rounded-lg px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 transition-colors resize-none font-mono text-xs leading-relaxed ${
                urlError
                  ? "border-[hsl(0_84%_60%/0.6)] focus:border-[hsl(0_84%_60%)] focus:ring-[hsl(0_84%_60%/0.2)]"
                  : "border-sky-100 focus:border-[hsl(222_89%_56%)] focus:ring-[hsl(222_89%_56%/0.2)]"
              }`}
            />
            {urlError && (
              <div className="flex items-center gap-1.5 text-xs text-[hsl(0_84%_60%)]">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                {urlError}
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
              <Hash className="w-3.5 h-3.5" />
              Number of Jobs to Scrape
            </label>
            <div className="grid grid-cols-5 gap-2">
              {[10, 20, 30, 50, 100].map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, jobCount: count }))}
                  className={`py-2.5 rounded-lg border text-sm font-mono font-medium transition-all ${
                    form.jobCount === count
                      ? "border-[hsl(222_89%_56%)] bg-[hsl(222_89%_56%/0.1)] text-primary"
                      : "border-sky-100 bg-white text-slate-600 hover:border-sky-300 hover:text-slate-950"
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500">
              Higher counts take longer - GPT-4 scores every listing
              individually.
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full gradient-primary text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 active:scale-[0.99] transition-all text-sm shadow-lg shadow-blue-500/20"
        >
          <Zap className="w-4 h-4" />
          Start Pipeline
        </button>
      </form>

      <p className="text-center text-xs text-slate-400 mt-5 font-mono">
        Powered by n8n - Apify - OpenAI GPT-4 - Google Docs API
      </p>
    </div>
  );
}

function getSourceFromUrl(url: string): JobSource | null {
  if (isIndeedUrl(url)) return "indeed";
  if (isLinkedInUrl(url)) return "linkedin";
  return null;
}

function isIndeedUrl(url: string) {
  const host = getHostname(url);
  return host === "indeed.com" || host.endsWith(".indeed.com");
}

function isLinkedInUrl(url: string) {
  const host = getHostname(url);
  const path = getPathname(url);
  return (
    (host === "linkedin.com" || host.endsWith(".linkedin.com")) &&
    path.startsWith("/jobs")
  );
}

function getHostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return url.toLowerCase();
  }
}

function getPathname(url: string) {
  try {
    return new URL(url).pathname.toLowerCase();
  } catch {
    return "";
  }
}
