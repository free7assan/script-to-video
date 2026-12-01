import { getSupabaseAdmin } from "@/lib/supabase/client";

export const MODEL_SETTING_KEY = "ai_model";
export const DEFAULT_MODEL = "zen:big-pickle";

const CACHE_TTL_MS = 30_000;
let cached: { value: string; at: number } | null = null;

export type SaveModelResult =
  | { ok: true }
  | { ok: false; reason: "missing_table" | "error"; message: string };

/** PostgREST reports a missing table as PGRST205 ("schema cache") or 42P01. */
export function isMissingTable(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  const message = error.message ?? "";
  return (
    error.code === "42P01" ||
    error.code === "PGRST205" ||
    message.includes("schema cache") ||
    message.includes("Could not find the table") ||
    message.includes("does not exist")
  );
}

export async function getAiModel(): Promise<string> {
  const { value } = await getAiModelStatus();
  return value;
}

/**
 * Read the configured model together with whether the settings table exists,
 * so callers can tell "not configured" apart from "not set up".
 */
export async function getAiModelStatus(): Promise<{ value: string; tableMissing: boolean }> {
  const now = Date.now();
  if (cached && now - cached.at < CACHE_TTL_MS) {
    return { value: cached.value, tableMissing: false };
  }
  try {
    const { data, error } = await getSupabaseAdmin()
      .from("app_settings")
      .select("value")
      .eq("key", MODEL_SETTING_KEY)
      .maybeSingle();

    if (error) {
      return { value: cached?.value || DEFAULT_MODEL, tableMissing: isMissingTable(error) };
    }

    const value = data?.value || DEFAULT_MODEL;
    cached = { value, at: now };
    return { value, tableMissing: false };
  } catch {
    return { value: cached?.value || DEFAULT_MODEL, tableMissing: false };
  }
}

export async function setAiModel(value: string): Promise<SaveModelResult> {
  const { error } = await getSupabaseAdmin()
    .from("app_settings")
    .upsert(
      { key: MODEL_SETTING_KEY, value, updated_at: new Date().toISOString() },
      { onConflict: "key" }
    );

  if (error) {
    return {
      ok: false,
      reason: isMissingTable(error) ? "missing_table" : "error",
      message: error.message,
    };
  }

  cached = { value, at: Date.now() };
  return { ok: true };
}
