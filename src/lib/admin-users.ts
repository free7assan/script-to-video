import type { SupabaseClient } from "@supabase/supabase-js";

export const DAY_MS = 86400000;
/** A session is a run of events with no gap longer than this. */
export const SESSION_GAP_MS = 30 * 60 * 1000;

export interface EventRow {
  id: string;
  user_id: string | null;
  event_name: string;
  properties: Record<string, unknown> | null;
  path: string | null;
  created_at: string;
}

export interface Session {
  started_at: string;
  ended_at: string;
  duration_ms: number;
  events: number;
  event_names: string[];
  paths: string[];
}

export interface CountRow {
  user_id: string;
}

/**
 * Group a user's events (ascending by time) into sessions. The events table has
 * no session column, so sessions are inferred from the gap between actions.
 */
export function buildSessions(events: EventRow[]): Session[] {
  const sessions: Session[] = [];
  let current: EventRow[] = [];

  const flush = () => {
    if (current.length === 0) return;
    const first = current[0];
    const last = current[current.length - 1];
    sessions.push({
      started_at: first.created_at,
      ended_at: last.created_at,
      duration_ms: Date.parse(last.created_at) - Date.parse(first.created_at),
      events: current.length,
      event_names: [...new Set(current.map((e) => e.event_name))],
      paths: [...new Set(current.map((e) => e.path).filter((p): p is string => !!p))],
    });
    current = [];
  };

  for (const event of events) {
    if (current.length > 0) {
      const previous = current[current.length - 1];
      if (Date.parse(event.created_at) - Date.parse(previous.created_at) > SESSION_GAP_MS) flush();
    }
    current.push(event);
  }
  flush();

  return sessions.reverse();
}

export function tallyByUser(rows: CountRow[] | null): Map<string, number> {
  const map = new Map<string, number>();
  for (const row of rows ?? []) {
    if (!row.user_id) continue;
    map.set(row.user_id, (map.get(row.user_id) || 0) + 1);
  }
  return map;
}

/**
 * Select a column only when it exists; some optional migrations (users.plan,
 * users.archived_at) may not have been applied yet.
 */
export async function columnExists(
  supabase: SupabaseClient,
  table: string,
  column: string
): Promise<boolean> {
  const { error } = await supabase.from(table).select(column).limit(1);
  if (!error) return true;
  if (error.code === "42703") return false;
  // Undefined column is also surfaced as PGRST204 by PostgREST.
  return !/column/i.test(error.message ?? "");
}
