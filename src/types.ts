export type JobSource = "linkedin" | "indeed";

export interface FormData {
  source: JobSource;
  linkedinUrl: string;
  indeedUrl: string;
  jobCount: number;
}

export interface Job {
  job_id?: string;
  title: string;
  company: string;
  location?: string;
  score: number;
  rationale: string;
  matched_skills: string[];
  missing_skills: string[];
  apply_recommendation: boolean;
  doc_url?: string;
  posted_date?: string;
  salary_range?: string;
}

export interface PipelineStats {
  total_scraped: number;
  total_evaluated: number;
  total_passed: number;
  total_resumes: number;
}

export interface RunResult {
  stats: PipelineStats;
  jobs: Job[];
  execution_id?: string;
  timestamp?: string;
  run_duration_seconds?: number;
}

export type AppState = "idle" | "running" | "success" | "error";

export interface PipelineStage {
  id: number;
  label: string;
  sublabel: string;
  duration: number;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  { id: 0, label: "Trigger", sublabel: "Pipeline started", duration: 1500 },
  {
    id: 1,
    label: "Apify Scrape",
    sublabel: "Collecting job listings",
    duration: 28000,
  },
  {
    id: 2,
    label: "Normalize",
    sublabel: "Deduplicating results",
    duration: 6000,
  },
  {
    id: 3,
    label: "AI Evaluate",
    sublabel: "GPT-4 scoring each job",
    duration: 55000,
  },
  {
    id: 4,
    label: "Resume Rewrite",
    sublabel: "Tailoring for top matches",
    duration: 28000,
  },
  {
    id: 5,
    label: "Generate Docs",
    sublabel: "Creating Google Docs",
    duration: 14000,
  },
  {
    id: 6,
    label: "Log to Sheets",
    sublabel: "Writing audit trail",
    duration: 3500,
  },
];
