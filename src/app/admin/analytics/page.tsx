"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  Filter,
  Gauge,
  RefreshCw,
  TrendingUp,
  UserPlus,
  Users,
  Video,
  Zap,
} from "lucide-react";
import { Donut, Legend, LineChart, Sparkline, StackedBars } from "./charts";

interface FeedItem {
  id: string;
  user_id: string | null;
  user: string;
  event: string;
  properties: Record<string, unknown>;
  created_at: string;
}

interface AnalyticsData {
  range: string;
  range_days: number;
  generated_at: string;
  truncated: boolean;
  kpis: {
    activeUsers: number;
    events: number;
    signups: number;
    analysesCompleted: number;
    scriptsGenerated: number;
    failureRate: number;
  };
  pages: Array<{ path: string; views: number; users: number }>;
  daily: Array<{
    date: string;
    label: string;
    users: number;
    events: number;
    signups: number;
    analyses: number;
    scripts: number;
  }>;
  usage: Array<{ event: string; count: number }>;
  funnel: Array<{ step: string; label: string; users: number }>;
  reliability: {
    started: number;
    completed: number;
    failed: number;
    failureRate: number;
    topErrors: Array<{ message: string; count: number }>;
  };
  content: {
    daily: Array<{
      date: string;
      label: string;
      channels: number;
      videos: number;
      blueprints: number;
      analyses: number;
      scripts: number;
    }>;
    totals: {
      users: number;
      channels: number;
      videos: number;
      blueprints: number;
      analyses: number;
      scripts: number;
    };
  };
  topUsers: Array<{ user_id: string; user: string; events: number; last_seen: string }>;
  limitUsers: Array<{ user_id: string; user: string; hits: number }>;
  feed: FeedItem[];
}

const COLORS = {
  purple: "#1e1e29",
  orange: "#5b5b6b",
  emerald: "#3f7d5c",
  sky: "#3f6d8f",
  amber: "#8a6a2f",
  rose: "#a8443a",
  slate: "#94a3b8",
};

const EVENT_LABELS: Record<string, string> = {
  signup: "Signup",
  login: "Login",
  login_failed: "Failed login",
  logout: "Logout",
  password_changed: "Password changed",
  channel_added: "Channel added",
  analysis_started: "Analysis started",
  analysis_paused: "Analysis paused",
  analysis_cancelled: "Analysis cancelled",
  analysis_completed: "Analysis completed",
  analysis_failed: "Analysis failed",
  script_headings_generated: "Script headings",
  script_generated: "Script generated",
  script_saved: "Script saved",
  script_deleted: "Script deleted",
  ideas_generated: "Ideas generated",
  idea_saved: "Idea saved",
  video_analyzed: "Video analyzed",
  limit_hit: "Plan limit hit",
  page_view: "Page view",
};

const eventLabel = (name: string) => EVENT_LABELS[name] ?? name;

function Panel({
  title,
  subtitle,
  icon: Icon,
  action,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  icon?: typeof Activity;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-xl border border-border/40 bg-card/40 p-5 ${className}`}>
      <div className="flex items-start gap-2 mb-4">
        {Icon && (
          <div className="w-7 h-7 rounded-lg bg-orange/10 flex items-center justify-center shrink-0">
            <Icon className="w-3.5 h-3.5 text-orange" />
          </div>
        )}
        <div className="min-w-0">
          <h4 className="text-sm font-medium leading-tight">{title}</h4>
          {subtitle && <p className="text-[11px] text-muted-foreground mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex-1" />
        {action}
      </div>
      {children}
    </section>
  );
}

function Empty({ label = "No data in this range" }: { label?: string }) {
  return <p className="text-xs text-muted-foreground py-6 text-center">{label}</p>;
}

export default function AnalyticsPage() {
  const [range, setRange] = useState("today");
  const [userId, setUserId] = useState("");
  const [eventName, setEventName] = useState("");
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const requestId = useRef(0);

  const load = useCallback(
    (silent = false) => {
      const id = ++requestId.current;
      if (!silent) setLoading(true);
      const qs = new URLSearchParams({ range });
      if (userId) qs.set("user_id", userId);
      if (eventName) qs.set("event", eventName);
      fetch(`/api/admin/analytics?${qs}`)
        .then(async (res) => {
          const json = await res.json();
          if (id !== requestId.current) return;
          if (!res.ok) throw new Error(json.error || "Failed to load analytics");
          setData(json);
          setError(null);
          setNeedsSetup(false);
        })
        .catch((e: Error) => {
          if (id !== requestId.current) return;
          setError(e.message);
          setNeedsSetup(e.message.includes("00015_user_events.sql"));
        })
        .finally(() => {
          if (id === requestId.current) setLoading(false);
        });
    },
    [range, userId, eventName]
  );

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!autoRefresh) return;
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      load(true);
    }, 30000);
    return () => clearInterval(timer);
  }, [autoRefresh, load]);

  const daily = data?.daily ?? [];
  const labels = daily.map((d) => d.label);

  const usage = useMemo(() => data?.usage ?? [], [data]);
  const maxUsage = Math.max(1, ...usage.map((u) => u.count));
  const usageTop = usage.slice(0, 8);
  const usageOther = usage.slice(8).reduce((sum, u) => sum + u.count, 0);

  const donutData = useMemo(() => {
    const palette = [COLORS.purple, COLORS.orange, COLORS.emerald, COLORS.sky, COLORS.amber, COLORS.rose];
    const top = usage.slice(0, 5).map((u, i) => ({
      label: eventLabel(u.event),
      value: u.count,
      color: palette[i],
    }));
    const rest = usage.slice(5).reduce((sum, u) => sum + u.count, 0);
    if (rest > 0) top.push({ label: "Other", value: rest, color: COLORS.slate });
    return top;
  }, [usage]);

  const funnelTop = Math.max(data?.funnel?.[0]?.users ?? 0, 1);
  const contentDaily = data?.content.daily ?? [];
  const contentLabels = contentDaily.map((d) => d.label);

  return (
    <div className="space-y-6 animate-in">
      {/* Header */}
      <div className="rounded-xl border border-border/50 bg-card/50 p-5">
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/admin" className="btn-ghost p-1.5 -ml-1.5">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="w-8 h-8 rounded-lg bg-orange/10 flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-orange" />
          </div>
          <div>
            <h1 className="font-display font-semibold text-sm">Activity</h1>
            <p className="text-xs text-muted-foreground">User and website activity overview</p>
          </div>
          <div className="flex-1" />
          <select
            className="text-xs rounded-md border border-border/50 bg-card/50 px-2 py-1.5"
            value={range}
            onChange={(e) => setRange(e.target.value)}
          >
            <option value="today">Today</option>
            <option value="yesterday">Yesterday</option>
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
          <label className="flex items-center gap-1.5 text-[11px] text-muted-foreground select-none">
            <input
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="accent-orange"
            />
            Auto 30s
          </label>
          <button
            onClick={() => load()}
            disabled={loading}
            className="text-xs rounded-md border border-border/50 px-2 py-1.5 hover:bg-foreground/5 inline-flex items-center gap-1.5 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2 mt-3 text-[11px] text-muted-foreground">
          <span>
            {data ? `Updated ${new Date(data.generated_at).toLocaleTimeString()}` : "Loading..."}
          </span>
          {userId && (
            <button
              onClick={() => setUserId("")}
              className="rounded-full border border-border/50 px-2 py-0.5 hover:bg-foreground/5"
            >
              User: {data?.feed.find((f) => f.user_id === userId)?.user ?? userId.slice(0, 8)} ✕
            </button>
          )}
          {eventName && (
            <button
              onClick={() => setEventName("")}
              className="rounded-full border border-border/50 px-2 py-0.5 hover:bg-foreground/5"
            >
              Event: {eventLabel(eventName)} ✕
            </button>
          )}
          {data?.truncated && (
            <span className="text-amber-600">
              Showing the latest 20,000 events only; totals may be understated.
            </span>
          )}
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-300/40 bg-red-50/40 p-4 text-xs text-red-700 space-y-1">
          <p className="font-medium">{needsSetup ? "Activity log is not set up yet" : "Could not load analytics"}</p>
          <p>{error}</p>
        </div>
      )}

      {!data && loading && !error && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Activity className="w-4 h-4 animate-spin text-orange" />
          Loading activity...
        </div>
      )}

      {data && (
        <>
          {/* KPIs */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
            <Kpi
              label="Active users"
              value={data.kpis.activeUsers}
              icon={Users}
              spark={daily.map((d) => d.users)}
              color={COLORS.purple}
            />
            <Kpi
              label="Events"
              value={data.kpis.events}
              icon={Zap}
              spark={daily.map((d) => d.events)}
              color={COLORS.orange}
            />
            <Kpi
              label="Signups"
              value={data.kpis.signups}
              icon={UserPlus}
              spark={daily.map((d) => d.signups)}
              color={COLORS.sky}
            />
            <Kpi
              label="Analyses done"
              value={data.kpis.analysesCompleted}
              icon={CheckCircle2}
              spark={daily.map((d) => d.analyses)}
              color={COLORS.emerald}
            />
            <Kpi
              label="Scripts generated"
              value={data.kpis.scriptsGenerated}
              icon={Video}
              spark={daily.map((d) => d.scripts)}
              color={COLORS.amber}
            />
            <Kpi
              label="Analysis failure rate"
              value={`${Math.round(data.kpis.failureRate * 100)}%`}
              icon={Gauge}
              color={data.kpis.failureRate > 0.2 ? COLORS.rose : COLORS.emerald}
            />
          </div>

          {/* Daily charts */}
          <div className="grid lg:grid-cols-2 gap-4">
            <Panel title="Active users per day" subtitle="Distinct users who performed an action" icon={Users}>
              {daily.some((d) => d.users > 0) ? (
                <LineChart
                  labels={labels}
                  series={[{ label: "Users", color: COLORS.purple, values: daily.map((d) => d.users), fill: true }]}
                />
              ) : (
                <Empty />
              )}
            </Panel>

            <Panel title="Visited pages" subtitle="Page views in range" icon={Activity}>
              {data.pages.length ? (
                <div className="space-y-2">
                  {data.pages.map((p) => (
                    <div key={p.path} className="flex items-center justify-between gap-3 text-xs">
                      <span className="truncate font-mono text-[11px] text-foreground/80">{p.path}</span>
                      <span className="shrink-0 text-muted-foreground tabular-nums">
                        {p.views} view{p.views === 1 ? "" : "s"} · {p.users} user{p.users === 1 ? "" : "s"}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <Empty label="No page views in this range" />
              )}
            </Panel>
            <Panel title="Events per day" subtitle="All tracked actions" icon={Activity}>
              {daily.some((d) => d.events > 0) ? (
                <LineChart
                  labels={labels}
                  series={[{ label: "Events", color: COLORS.orange, values: daily.map((d) => d.events), fill: true }]}
                />
              ) : (
                <Empty />
              )}
            </Panel>
          </div>

          {/* Funnel + reliability */}
          <div className="grid lg:grid-cols-2 gap-4">
            <Panel title="Activation funnel" subtitle="Distinct users reaching each step" icon={TrendingUp}>
              <div className="space-y-3">
                {data.funnel.map((step, i) => {
                  const prev = i === 0 ? null : data.funnel[i - 1].users;
                  const conversion = prev && prev > 0 ? Math.round((step.users / prev) * 100) : null;
                  return (
                    <div key={step.step}>
                      <div className="flex justify-between text-xs mb-1">
                        <span>{step.label}</span>
                        <span className="text-muted-foreground tabular-nums">
                          {step.users}
                          {conversion !== null && ` · ${conversion}% of previous`}
                        </span>
                      </div>
                      <div className="h-2.5 rounded bg-foreground/10 overflow-hidden">
                        <div
                          className="h-full rounded bg-emerald-500/70"
                          style={{ width: `${(step.users / funnelTop) * 100}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Panel>

            <Panel title="Analysis reliability" subtitle="Started vs completed vs failed" icon={Gauge}>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  ["Started", data.reliability.started, COLORS.sky],
                  ["Completed", data.reliability.completed, COLORS.emerald],
                  ["Failed", data.reliability.failed, COLORS.rose],
                ].map(([label, value, color]) => (
                  <div key={label as string} className="rounded-lg border border-border/30 bg-background/30 p-3">
                    <p className="text-[10px] text-muted-foreground">{label}</p>
                    <p className="text-lg font-display font-bold tabular-nums" style={{ color: color as string }}>
                      {value}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Top errors</p>
              {data.reliability.topErrors.length ? (
                <div className="space-y-1">
                  {data.reliability.topErrors.map((e) => (
                    <p key={e.message} className="text-[11px] text-muted-foreground truncate">
                      <span className="font-medium text-foreground">{e.count}×</span> {e.message}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-muted-foreground">No failures recorded</p>
              )}
            </Panel>
          </div>

          {/* Usage + mix */}
          <div className="grid lg:grid-cols-2 gap-4">
            <Panel title="Feature usage" subtitle="Events by type" icon={BarChart3}>
              {usageTop.length ? (
                <div className="space-y-2.5">
                  {usageTop.map((u) => (
                    <div key={u.event} className="text-xs">
                      <div className="flex justify-between mb-0.5">
                        <span className="truncate">{eventLabel(u.event)}</span>
                        <span className="text-muted-foreground tabular-nums">{u.count}</span>
                      </div>
                      <div className="h-1.5 rounded bg-foreground/10 overflow-hidden">
                        <div
                          className="h-full rounded bg-orange-500/70"
                          style={{ width: `${(u.count / maxUsage) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                  {usageOther > 0 && (
                    <p className="text-[10px] text-muted-foreground pt-1">
                      + {usageOther} events across {usage.length - usageTop.length} other types
                    </p>
                  )}
                </div>
              ) : (
                <Empty />
              )}
            </Panel>

            <Panel title="Event mix" subtitle="Share of tracked actions" icon={Activity}>
              {donutData.length ? (
                <Donut data={donutData} centerLabel="events" centerValue={data.kpis.events} />
              ) : (
                <Empty />
              )}
            </Panel>
          </div>

          {/* Content growth */}
          <Panel
            title="Content created per day"
            subtitle="Channels, videos, blueprints, analyses and scripts"
            icon={TrendingUp}
            action={
              <Legend
                items={[
                  { label: "Channels", color: COLORS.purple },
                  { label: "Videos", color: COLORS.orange },
                  { label: "Blueprints", color: COLORS.emerald },
                  { label: "Analyses", color: COLORS.sky },
                  { label: "Scripts", color: COLORS.amber },
                ]}
              />
            }
          >
            {contentDaily.some((d) => d.channels + d.videos + d.blueprints + d.analyses + d.scripts > 0) ? (
              <StackedBars
                labels={contentLabels}
                series={[
                  { label: "Channels", color: COLORS.purple, values: contentDaily.map((d) => d.channels) },
                  { label: "Videos", color: COLORS.orange, values: contentDaily.map((d) => d.videos) },
                  { label: "Blueprints", color: COLORS.emerald, values: contentDaily.map((d) => d.blueprints) },
                  { label: "Analyses", color: COLORS.sky, values: contentDaily.map((d) => d.analyses) },
                  { label: "Scripts", color: COLORS.amber, values: contentDaily.map((d) => d.scripts) },
                ]}
              />
            ) : (
              <Empty />
            )}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-4">
              {[
                ["Users", data.content.totals.users],
                ["Channels", data.content.totals.channels],
                ["Videos", data.content.totals.videos],
                ["Blueprints", data.content.totals.blueprints],
                ["Analyses", data.content.totals.analyses],
                ["Scripts", data.content.totals.scripts],
              ].map(([label, value]) => (
                <div key={label as string} className="rounded-lg border border-border/30 bg-background/30 px-3 py-2">
                  <p className="text-[10px] text-muted-foreground">{label}</p>
                  <p className="text-sm font-display font-bold tabular-nums">{value}</p>
                </div>
              ))}
            </div>
          </Panel>

          {/* Users */}
          <div className="grid lg:grid-cols-2 gap-4">
            <Panel title="Most active users" subtitle="Click a user to filter the feed" icon={Users}>
              {data.topUsers.length ? (
                <div className="space-y-1">
                  {data.topUsers.map((u) => (
                    <button
                      key={u.user_id}
                      onClick={() => setUserId(u.user_id)}
                      className={`w-full flex items-center justify-between gap-3 text-xs rounded-md px-2 py-1.5 text-left hover:bg-foreground/5 ${
                        userId === u.user_id ? "bg-orange/10 text-orange" : ""
                      }`}
                    >
                      <span className="truncate">{u.user}</span>
                      <span className="text-muted-foreground tabular-nums shrink-0">{u.events} events</span>
                    </button>
                  ))}
                </div>
              ) : (
                <Empty />
              )}
            </Panel>

            <Panel title="Plan limit hits" subtitle="Users reaching a subscription limit" icon={Gauge}>
              {data.limitUsers.length ? (
                <div className="space-y-1">
                  {data.limitUsers.map((u) => (
                    <button
                      key={u.user_id}
                      onClick={() => setUserId(u.user_id)}
                      className="w-full flex items-center justify-between gap-3 text-xs rounded-md px-2 py-1.5 text-left hover:bg-foreground/5"
                    >
                      <span className="truncate">{u.user}</span>
                      <span className="text-muted-foreground tabular-nums shrink-0">{u.hits}×</span>
                    </button>
                  ))}
                </div>
              ) : (
                <Empty label="No limit hits in this range" />
              )}
            </Panel>
          </div>

          {/* Feed */}
          <Panel
            title="Live activity feed"
            subtitle={`Latest ${data.feed.length} events`}
            icon={Activity}
            action={
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-muted-foreground" />
                <select
                  className="text-xs rounded-md border border-border/50 bg-card/50 px-2 py-1"
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                >
                  <option value="">All events</option>
                  {usage.map((u) => (
                    <option key={u.event} value={u.event}>
                      {eventLabel(u.event)} ({u.count})
                    </option>
                  ))}
                </select>
              </div>
            }
          >
            {data.feed.length ? (
              <div className="overflow-x-auto -mx-1">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="text-left text-muted-foreground">
                      <th className="py-1.5 px-1 font-medium">Time</th>
                      <th className="py-1.5 px-1 font-medium">User</th>
                      <th className="py-1.5 px-1 font-medium">Event</th>
                      <th className="py-1.5 px-1 font-medium">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.feed.map((f) => (
                      <tr key={f.id} className="border-t border-border/20 align-top hover:bg-foreground/[0.02]">
                        <td className="py-1.5 px-1 whitespace-nowrap text-muted-foreground tabular-nums">
                          {new Date(f.created_at).toLocaleString()}
                        </td>
                        <td className="py-1.5 px-1 max-w-[180px] truncate">
                          {f.user_id ? (
                            <button className="hover:text-orange" onClick={() => setUserId(f.user_id!)}>
                              {f.user}
                            </button>
                          ) : (
                            <span className="text-muted-foreground">{f.user}</span>
                          )}
                        </td>
                        <td className="py-1.5 px-1 font-medium whitespace-nowrap">{eventLabel(f.event)}</td>
                        <td className="py-1.5 px-1 text-muted-foreground break-all">
                          {Object.keys(f.properties).length ? JSON.stringify(f.properties) : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <Empty label="No events recorded yet" />
            )}
          </Panel>
        </>
      )}
    </div>
  );
}

function Kpi({
  label,
  value,
  icon: Icon,
  spark,
  color,
}: {
  label: string;
  value: number | string;
  icon: typeof Activity;
  spark?: number[];
  color: string;
}) {
  return (
    <div className="rounded-xl border border-border/40 bg-card/40 p-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${color}1a` }}>
          <Icon className="w-3.5 h-3.5" style={{ color }} />
        </div>
        <span className="text-[11px] text-muted-foreground font-medium leading-tight">{label}</span>
      </div>
      <p className="text-2xl font-display font-bold tabular-nums">{value}</p>
      {spark && spark.some((v) => v > 0) && (
        <div className="mt-2 -mb-1">
          <Sparkline values={spark} color={color} />
        </div>
      )}
    </div>
  );
}
