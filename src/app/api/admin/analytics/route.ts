import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase/client";

const MAX_ROWS = 20000;

const FUNNEL = [
  { step: "signup", label: "Signed up" },
  { step: "channel_added", label: "Added a channel" },
  { step: "analysis_completed", label: "Completed an analysis" },
  { step: "script_generated", label: "Generated a script" },
] as const;

interface EventRow {
  id: string;
  user_id: string | null;
  event_name: string;
  properties: Record<string, unknown> | null;
  path: string | null;
  created_at: string;
}

interface DatedRow {
  created_at: string;
}

const dayKey = (iso: string) => iso.slice(0, 10);

export async function GET(request: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;

  const params = request.nextUrl.searchParams;
  const userFilter = params.get("user_id");
  const eventFilter = params.get("event");
  const feedLimit = Math.min(Math.max(parseInt(params.get("limit") || "80", 10) || 80, 1), 300);

  const supabase = getSupabaseAdmin();
  const now = Date.now();
  const { range, fromMs, toMs } = resolveRange(params.get("range") ?? params.get("days"), now);
  const since = new Date(fromMs).toISOString();
  const until = new Date(toMs).toISOString();

  // ── Events in range ──
  let eventQuery = supabase
    .from("user_events")
    .select("id, user_id, event_name, properties, path, created_at")
    .gte("created_at", since)
    .lte("created_at", until)
    .order("created_at", { ascending: false })
    .limit(MAX_ROWS);
  if (userFilter) eventQuery = eventQuery.eq("user_id", userFilter);

  const [eventsRes, channelsRes, videosRes, blueprintsRes, analysesRes, scriptsRes] = await Promise.all([
    eventQuery,
    supabase.from("channels").select("created_at").gte("created_at", since).lte("created_at", until),
    supabase.from("videos").select("created_at").gte("created_at", since).lte("created_at", until),
    supabase.from("blueprints").select("created_at").gte("created_at", since).lte("created_at", until),
    supabase.from("video_analyses").select("created_at").gte("created_at", since).lte("created_at", until),
    supabase.from("scripts").select("created_at").gte("created_at", since).lte("created_at", until),
  ]);

  if (eventsRes.error) {
    const message = eventsRes.error.message ?? "";
    const missing =
      eventsRes.error.code === "42P01" ||
      eventsRes.error.code === "PGRST205" ||
      message.includes("does not exist") ||
      message.includes("schema cache") ||
      message.includes("Could not find the table");
    return NextResponse.json(
      {
        error: missing
          ? "Table 'user_events' is missing. Run supabase/migrations/00015_user_events.sql in the Supabase SQL editor."
          : message,
        needsSetup: missing,
      },
      { status: 500 }
    );
  }

  const rows = (eventsRes.data ?? []) as EventRow[];
  const truncated = rows.length >= MAX_ROWS;

  // ── Daily buckets (users, events, and key actions) ──
  const buckets = new Map<
    string,
    { users: Set<string>; events: number; signups: number; analyses: number; scripts: number }
  >();
  const firstDay = startOfUtcDay(fromMs);
  const lastDay = startOfUtcDay(toMs - 1);
  for (let t = firstDay; t <= lastDay; t += 86400000) {
    buckets.set(dayKey(new Date(t).toISOString()), {
      users: new Set(),
      events: 0,
      signups: 0,
      analyses: 0,
      scripts: 0,
    });
  }

  const usage: Record<string, number> = {};
  const pageViews = new Map<string, { views: number; users: Set<string> }>();
  const userTotals = new Map<string, { events: number; last: string }>();
  const limitCounts = new Map<string, number>();
  const errorCounts: Record<string, number> = {};
  const funnelUsers = new Map<string, Set<string>>(FUNNEL.map((f) => [f.step, new Set<string>()]));
  const activeIds = new Set<string>();

  let started = 0;
  let completed = 0;
  let failed = 0;

  for (const row of rows) {
    usage[row.event_name] = (usage[row.event_name] || 0) + 1;

    if (row.event_name === "page_view" && row.path) {
      const entry = pageViews.get(row.path) ?? { views: 0, users: new Set<string>() };
      entry.views += 1;
      if (row.user_id) entry.users.add(row.user_id);
      pageViews.set(row.path, entry);
    }

    if (row.user_id) {
      activeIds.add(row.user_id);
      const total = userTotals.get(row.user_id);
      if (total) total.events += 1;
      else userTotals.set(row.user_id, { events: 1, last: row.created_at });
    }

    const bucket = buckets.get(dayKey(row.created_at));
    if (bucket) {
      bucket.events += 1;
      if (row.user_id) bucket.users.add(row.user_id);
      if (row.event_name === "signup") bucket.signups += 1;
      if (row.event_name === "analysis_completed") bucket.analyses += 1;
      if (row.event_name === "script_generated") bucket.scripts += 1;
    }

    if (row.event_name === "analysis_started") started += 1;
    if (row.event_name === "analysis_completed") completed += 1;
    if (row.event_name === "analysis_failed") {
      failed += 1;
      const message = String(row.properties?.error ?? "unknown").slice(0, 120);
      errorCounts[message] = (errorCounts[message] || 0) + 1;
    }

    if (row.event_name === "limit_hit" && row.user_id) {
      limitCounts.set(row.user_id, (limitCounts.get(row.user_id) || 0) + 1);
    }

    const step = funnelUsers.get(row.event_name);
    if (step && row.user_id) step.add(row.user_id);
  }

  const daily = [...buckets.entries()].map(([date, value]) => ({
    date,
    label: date.slice(5),
    users: value.users.size,
    events: value.events,
    signups: value.signups,
    analyses: value.analyses,
    scripts: value.scripts,
  }));

  // ── Content created per day (channels / videos / blueprints / analyses / scripts) ──
  const contentBuckets = new Map<string, { channels: number; videos: number; blueprints: number; analyses: number; scripts: number }>();
  for (const key of buckets.keys()) {
    contentBuckets.set(key, { channels: 0, videos: 0, blueprints: 0, analyses: 0, scripts: 0 });
  }
  const addContent = (list: DatedRow[] | null, field: keyof ReturnType<typeof emptyContent>) => {
    for (const item of list ?? []) {
      const bucket = contentBuckets.get(dayKey(item.created_at));
      if (bucket) bucket[field] += 1;
    }
  };
  addContent(channelsRes.data as DatedRow[] | null, "channels");
  addContent(videosRes.data as DatedRow[] | null, "videos");
  addContent(blueprintsRes.data as DatedRow[] | null, "blueprints");
  addContent(analysesRes.data as DatedRow[] | null, "analyses");
  addContent(scriptsRes.data as DatedRow[] | null, "scripts");

  const contentDaily = [...contentBuckets.entries()].map(([date, value]) => ({
    date,
    label: date.slice(5),
    ...value,
  }));

  // ── All-time totals ──
  const countOf = async (table: string) => {
    const { count } = await supabase.from(table).select("id", { count: "exact", head: true });
    return count ?? 0;
  };
  const [totalUsers, totalChannels, totalVideos, totalBlueprints, totalAnalyses, totalScripts] = await Promise.all([
    countOf("users"),
    countOf("channels"),
    countOf("videos"),
    countOf("blueprints"),
    countOf("video_analyses"),
    countOf("scripts"),
  ]);

  // ── Feed ──
  let feedRows = rows;
  if (eventFilter) feedRows = feedRows.filter((r) => r.event_name === eventFilter);
  feedRows = feedRows.slice(0, feedLimit);

  // ── Resolve user emails for everything returned ──
  const ids = new Set<string>();
  feedRows.forEach((r) => r.user_id && ids.add(r.user_id));
  limitCounts.forEach((_, id) => ids.add(id));
  userTotals.forEach((_, id) => ids.add(id));
  const emails = new Map<string, string>();
  if (ids.size > 0) {
    const { data: users } = await supabase
      .from("users")
      .select("id, email")
      .in("id", [...ids].slice(0, 1000));
    (users ?? []).forEach((u: { id: string; email: string | null }) => {
      if (u.email) emails.set(u.id, u.email);
    });
  }
  const who = (id: string | null) => (id ? emails.get(id) ?? id.slice(0, 8) : "anonymous");

  const topUsers = [...userTotals.entries()]
    .sort((a, b) => b[1].events - a[1].events)
    .slice(0, 8)
    .map(([id, value]) => ({ user_id: id, user: who(id), events: value.events, last_seen: value.last }));

  const limitUsers = [...limitCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([id, hits]) => ({ user_id: id, user: who(id), hits }));

  const topErrors = Object.entries(errorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([message, count]) => ({ message, count }));

  return NextResponse.json({
    range,
    range_days: Math.round((toMs - fromMs) / 86400000),
    from: since,
    to: until,
    generated_at: new Date().toISOString(),
    truncated,
    kpis: {
      activeUsers: activeIds.size,
      events: rows.length,
      signups: usage.signup ?? 0,
      analysesCompleted: completed,
      scriptsGenerated: usage.script_generated ?? 0,
      failureRate: started > 0 ? failed / started : 0,
    },
    daily,
    pages: [...pageViews.entries()]
      .map(([path, v]) => ({ path, views: v.views, users: v.users.size }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 20),
    usage: Object.entries(usage)
      .map(([event, count]) => ({ event, count }))
      .sort((a, b) => b.count - a.count),
    funnel: FUNNEL.map((f) => ({ step: f.step, label: f.label, users: funnelUsers.get(f.step)?.size ?? 0 })),
    reliability: { started, completed, failed, failureRate: started > 0 ? failed / started : 0, topErrors },
    content: {
      daily: contentDaily,
      totals: {
        users: totalUsers,
        channels: totalChannels,
        videos: totalVideos,
        blueprints: totalBlueprints,
        analyses: totalAnalyses,
        scripts: totalScripts,
      },
    },
    topUsers,
    limitUsers,
    feed: feedRows.map((r) => ({
      id: r.id,
      user_id: r.user_id,
      user: who(r.user_id),
      event: r.event_name,
      properties: r.properties ?? {},
      created_at: r.created_at,
    })),
  });
}

function emptyContent() {
  return { channels: 0, videos: 0, blueprints: 0, analyses: 0, scripts: 0 };
}

const DAY_MS = 86400000;

function startOfUtcDay(ms: number): number {
  const d = new Date(ms);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

/**
 * Resolve the requested window. `today` and `yesterday` are whole UTC days;
 * a number means "the last N days including today".
 */
function resolveRange(raw: string | null, now: number): { range: string; fromMs: number; toMs: number } {
  const todayStart = startOfUtcDay(now);

  // Default window is Today.
  if (!raw || raw === "today") {
    return { range: "today", fromMs: todayStart, toMs: now };
  }
  if (raw === "yesterday") {
    return { range: "yesterday", fromMs: todayStart - DAY_MS, toMs: todayStart };
  }

  const days = Math.min(Math.max(parseInt(raw || "30", 10) || 30, 1), 90);
  return { range: `${days}d`, fromMs: todayStart - (days - 1) * DAY_MS, toMs: now };
}
