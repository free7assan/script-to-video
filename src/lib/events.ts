import { getSupabaseAdmin } from "@/lib/supabase/client";

export type EventName =
  | "signup"
  | "plan_selected"
  | "login"
  | "login_failed"
  | "logout"
  | "password_changed"
  | "channel_added"
  | "analysis_started"
  | "analysis_paused"
  | "analysis_cancelled"
  | "analysis_completed"
  | "analysis_failed"
  | "script_headings_generated"
  | "script_generated"
  | "script_saved"
  | "script_deleted"
  | "ideas_generated"
  | "idea_saved"
  | "video_analyzed"
  | "limit_hit"
  | "payment_succeeded"
  | "subscription_expired"
  | "subscription_cancelled"
  | "subscription_resumed"
  | "account_deleted"
  | "page_view";

/**
 * Record a user action for the admin analytics page.
 * Never throws and never blocks the caller on failure. Store IDs and small
 * metadata only: no transcripts, script text, passwords or tokens.
 */
export async function logEvent(
  userId: string | null | undefined,
  name: EventName,
  properties: Record<string, unknown> = {},
  path?: string
): Promise<void> {
  try {
    const { error } = await getSupabaseAdmin().from("user_events").insert({
      user_id: userId ?? null,
      event_name: name,
      properties,
      path: path ?? null,
    });
    if (error) console.warn(`[events] ${name} not logged: ${error.message}`);
  } catch (e: any) {
    console.warn(`[events] ${name} not logged: ${e?.message || e}`);
  }
}
