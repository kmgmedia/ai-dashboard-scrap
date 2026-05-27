import type { FormData, RunResult } from "../types";

const WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL as string;

export async function runPipeline(params: FormData): Promise<RunResult> {
  if (!WEBHOOK_URL) {
    throw new Error(
      "VITE_N8N_WEBHOOK_URL is not set. Add it to your .env file."
    );
  }

  const response = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      linkedinUrl: params.linkedinUrl,
      count: params.jobCount,
    }),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    // Strip HTML tags if n8n returns an HTML error page
    const clean = text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    const message = clean.length > 0 && clean.length < 200 ? clean : `HTTP ${response.status} error from n8n`;
    throw new Error(message);
  }

  const raw = await response.json();

  // Normalize response — handles slight variations in n8n output shape
  return normalizeResult(raw);
}

function normalizeResult(raw: Record<string, unknown>): RunResult {
  // Support both top-level and nested stats
  const stats = (raw.stats as Record<string, number>) ?? {};

  return {
    stats: {
      total_scraped:   Number(raw.total_scraped   ?? stats.total_scraped   ?? 0),
      total_evaluated: Number(raw.total_evaluated ?? stats.total_evaluated ?? 0),
      total_passed:    Number(raw.total_passed    ?? stats.total_passed    ?? 0),
      total_resumes:   Number(raw.total_resumes   ?? stats.total_resumes   ?? 0),
    },
    jobs: Array.isArray(raw.jobs) ? raw.jobs as import("../types").Job[] : [],
    execution_id: (raw.execution_id ?? raw.executionId ?? undefined) as string | undefined,
    timestamp: (raw.timestamp ?? new Date().toISOString()) as string,
    run_duration_seconds: raw.run_duration_seconds as number | undefined,
  };
}
