import type { FormData, RunResult } from "../types";

const LINKEDIN_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL as string;
const INDEED_WEBHOOK_URL = import.meta.env
  .VITE_N8N_INDEED_WEBHOOK_URL as string;

export async function runPipeline(params: FormData): Promise<RunResult> {
  const isIndeed = params.source === "indeed";
  const webhookUrl = isIndeed ? INDEED_WEBHOOK_URL : LINKEDIN_WEBHOOK_URL;
  const envKey = isIndeed
    ? "VITE_N8N_INDEED_WEBHOOK_URL"
    : "VITE_N8N_WEBHOOK_URL";

  if (!webhookUrl) {
    throw new Error(`${envKey} is not set. Add it to your .env file.`);
  }

  const body = isIndeed
    ? { indeedUrl: params.indeedUrl, count: params.jobCount }
    : { linkedinUrl: params.linkedinUrl, count: params.jobCount };

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    const clean = text
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const message =
      clean.length > 0 && clean.length < 200
        ? clean
        : `HTTP ${response.status} error from n8n`;
    throw new Error(message);
  }

  const raw = await response.json();
  return normalizeResult(raw);
}

function normalizeResult(raw: Record<string, unknown>): RunResult {
  const stats = (raw.stats as Record<string, number>) ?? {};

  return {
    stats: {
      total_scraped: Number(raw.total_scraped ?? stats.total_scraped ?? 0),
      total_evaluated: Number(
        raw.total_evaluated ?? stats.total_evaluated ?? 0,
      ),
      total_passed: Number(raw.total_passed ?? stats.total_passed ?? 0),
      total_resumes: Number(raw.total_resumes ?? stats.total_resumes ?? 0),
    },
    jobs: Array.isArray(raw.jobs) ? (raw.jobs as import("../types").Job[]) : [],
    execution_id: (raw.execution_id ?? raw.executionId ?? undefined) as
      | string
      | undefined,
    timestamp: (raw.timestamp ?? new Date().toISOString()) as string,
    run_duration_seconds: raw.run_duration_seconds as number | undefined,
  };
}
