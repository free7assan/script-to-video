import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { DAY_MS, buildSessions, columnExists, type EventRow } from "@/lib/admin-users";

export const EVENT_LABELS: Record<string, string> = {
  signup: "Signed up",
  login: "Logged in",
  login_failed: "Failed login",
  logout: "Logged out",
  password_changed: "Password changed",
  channel_added: "Added channel",
  analysis_started: "Started analysis",
  analysis_paused: "Paused analysis",
  analysis_cancelled: "Cancelled analysis",
  analysis_completed: "Completed analysis",
  analysis_failed: "Analysis failed",
  script_headings_generated: "Generated headings",
  script_generated: "Generated script",
  script_saved: "Saved script",
  script_deleted: "Deleted script",
  ideas_generated: "Generated ideas",
  idea_saved: "Saved idea",
  video_analyzed: "Analyzed video",
  limit_hit: "Hit plan limit",
  page_view: "Viewed page",
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAdmin();
  if (error) return error;

  const { id } = await params;
  const url = request.nextUrl;
  const days = Math.min(Math.max(parseInt(url.searchParams.get("days") || "90", 10) || 90, 1), 3650);
  const since = new Date(Date.now() - days * DAY_MS).toISOString();
  const supabase = await createSupabaseAdminClient();

  const [hasPlan, hasArchived] = await Promise.all([
    columnExists(supabase, "users", "plan"),
    columnExists(supabase, "users", "archived_at"),
  ]);

  const { data: authData, error: authErr } = await supabase.auth.admin.getUserById(id);
  if (authErr || !authData?.user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }
  const authUser = authData.user;

  const profileColumns = ["id", "name", hasPlan && "plan", hasArchived && "archived_at"]
    .filter(Boolean)
    .join(", ");
  const [
    profileRes,
    adminRes,
    eventsRes,
    channelsRes,
    scriptsRes,
    analysesRes,
    ideasRes,
    allScriptsRes,
    allChannelsRes,
    allAnalysesRes,
    allIdeasRes,
  ] = await Promise.all([
    supabase.from("users").select(profileColumns).eq("id", id).maybeSingle(),
    supabase.from("admins").select("id").eq("id", id).maybeSingle(),
    supabase
      .from("user_events")
      .select("id, user_id, event_name, properties, path, created_at")
      .eq("user_id", id)
      .gte("created_at", since)
      .order("created_at", { ascending: true })
      .limit(5000),
    supabase
      .from("channels")
      .select("id, name, youtube_url, thumbnail_url, subscriber_count, status, created_at, updated_at")
      .eq("user_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("scripts")
      .select("id, title, duration_minutes, mode, archived, created_at")
      .eq("user_id", id)
      .order("created_at", { ascending: false })
      .limit(50),
    supabase
      .from("saved_analyses")
      .select("id, video_title, youtube_url, created_at")
      .eq("user_id", id)
      .order("created_at", { ascending: false })
      .limit(50),
    supabase
      .from("saved_ideas")
      .select("id, title, created_at")
      .eq("user_id", id)
      .order("created_at", { ascending: false })
      .limit(50),
    supabase.from("scripts").select("id", { count: "exact", head: true }).eq("user_id", id),
    supabase.from("channels").select("id", { count: "exact", head: true }).eq("user_id", id),
    supabase.from("saved_analyses").select("id", { count: "exact", head: true }).eq("user_id", id),
    supabase.from("saved_ideas").select("id", { count: "exact", head: true }).eq("user_id", id),
  ]);

  const events = (eventsRes.data ?? []) as EventRow[];
  const sessions = buildSessions(events);
  const eventNames: Record<string, number> = {};
  const activeDays = new Set<string>();
  for (const e of events) {
    eventNames[e.event_name] = (eventNames[e.event_name] || 0) + 1;
    activeDays.add(e.created_at.slice(0, 10));
  }

  const failures = events.filter((e) => e.event_name === "analysis_failed" || e.event_name === "login_failed");
  const lastEvent = events.length ? events[events.length - 1] : null;
  const profile = (profileRes.data ?? {}) as Record<string, unknown>;

  const dailyMap = new Map<string, number>();
  const chartDays = Math.min(days, 30);
  for (let i = chartDays - 1; i >= 0; i--) {
    dailyMap.set(new Date(Date.now() - i * DAY_MS).toISOString().slice(0, 10), 0);
  }
  for (const e of events) {
    const key = e.created_at.slice(0, 10);
    if (dailyMap.has(key)) dailyMap.set(key, (dailyMap.get(key) || 0) + 1);
  }
  const daily = [...dailyMap.entries()].map(([date, count]) => ({ date, label: date.slice(5), count }));

  return NextResponse.json({
    user: {
      id: authUser.id,
      email: authUser.email ?? null,
      name: (profile.name as string) || null,
      plan: hasPlan ? ((profile.plan as string) || "free") : "free",
      isAdmin: !!adminRes.data,
      provider: (authUser.app_metadata?.provider as string) || "email",
      created_at: authUser.created_at,
      last_sign_in_at: authUser.last_sign_in_at ?? null,
      email_confirmed_at: authUser.email_confirmed_at ?? null,
      banned_until: authUser.banned_until ?? null,
      archived_at: hasArchived ? ((profile.archived_at as string) || null) : null,
    },
    totals: {
      scripts: allScriptsRes.count ?? 0,
      channels: allChannelsRes.count ?? 0,
      analyses: allAnalysesRes.count ?? 0,
      ideas: allIdeasRes.count ?? 0,
    },
    activity: {
      events: events.length,
      event_names: eventNames,
      sessions,
      daily,
      active_days: [...activeDays].sort(),
      first_event_at: events.length ? events[0].created_at : null,
      last_event_at: lastEvent?.created_at ?? null,
      sessions_ms: sessions.reduce((s, x) => s + x.duration_ms, 0),
      failures: failures.length,
    },
    channels: channelsRes.data ?? [],
    scripts: scriptsRes.data ?? [],
    analyses: analysesRes.data ?? [],
    ideas: ideasRes.data ?? [],
    timeline: [...events].reverse().slice(0, 200).map((e) => ({
      id: e.id,
      event: e.event_name,
      label: EVENT_LABELS[e.event_name] ?? e.event_name,
      properties: e.properties ?? {},
      path: e.path,
      created_at: e.created_at,
    })),
    range_days: days,
    events_missing: !!eventsRes.error,
    events_error: eventsRes.error?.message ?? null,
    schema: { plan_column: hasPlan, archived_column: hasArchived },
  });
}
