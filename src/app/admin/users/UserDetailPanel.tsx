"use client";

import { useMemo, useState } from "react";
import {
  Activity, Archive, Ban, Calendar, CheckCircle2, Clock, Copy, ExternalLink,
  FileText, Gauge, Lightbulb, Loader2, RotateCcw, Shield, Sparkles, Trash2,
  UserCheck, Users, Video, XCircle,
} from "lucide-react";
import { LineChart, Sparkline } from "../analytics/charts";
import { PLANS, normalizePlan, type PlanId } from "@/lib/plans";
import {
  COLORS, avatarColor, eventLabel, eventTone, formatDuration, initials,
  isSuspended, timeAgo, type UserDetail,
} from "./shared";

type Tab = "overview" | "activity" | "sessions" | "content";

const TABS: Array<{ id: Tab; label: string; icon: typeof Activity }> = [
  { id: "overview", label: "Overview", icon: Gauge },
  { id: "activity", label: "Activity", icon: Activity },
  { id: "sessions", label: "Sessions", icon: Clock },
  { id: "content", label: "Content", icon: FileText },
];

export function UserDetailPanel({
  detail,
  loading,
  actionLoading,
  onAction,
  onDelete,
  onClose,
}: {
  detail: UserDetail | null;
  loading: boolean;
  actionLoading: string | null;
  onAction: (userId: string, action: string, extra?: Record<string, unknown>) => void;
  onDelete: (userId: string, email: string | null) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<Tab>("overview");
  const [eventFilter, setEventFilter] = useState("");

  const user = detail?.user;
  const suspended = user ? isSuspended(user) : false;
  const archived = !!user?.archived_at;
  const confirmed = !!user?.email_confirmed_at;
  const busy = (action: string) => actionLoading === `${user?.id}-${action}`;

  const usage = useMemo(() => {
    if (!detail) return [];
    const limits = PLANS[normalizePlan(detail.user.plan)].limits;
    return [
      { label: "Channels", value: detail.totals.channels, limit: limits.channels, color: COLORS.purple },
      { label: "Saved analyses", value: detail.totals.analyses, limit: limits.videos, color: COLORS.sky },
      { label: "Scripts", value: detail.totals.scripts, limit: limits.scripts, color: COLORS.amber },
    ];
  }, [detail]);

  const topActions = useMemo(() => {
    if (!detail) return [];
    return Object.entries(detail.activity.event_names).sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [detail]);

  const timeline = useMemo(() => {
    if (!detail) return [];
    return eventFilter ? detail.timeline.filter((t) => t.event === eventFilter) : detail.timeline;
  }, [detail, eventFilter]);

  if (loading && !detail) {
    return (
      <div className="rounded-xl border border-border/40 bg-card/40 p-10 flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="w-4 h-4 animate-spin text-orange" />
        Loading user...
      </div>
    );
  }

  if (!detail || !user) {
    return (
      <div className="rounded-xl border border-dashed border-border/50 bg-card/20 p-10 text-center">
        <Users className="w-6 h-6 mx-auto text-muted-foreground/40 mb-2" />
        <p className="text-sm text-muted-foreground">Select a user to inspect their activity</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border/40 bg-card/40 overflow-hidden">
        <div className="p-5 border-b border-border/30">
          <div className="flex items-start gap-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-semibold text-white shrink-0"
              style={{ background: avatarColor(user.id) }}
            >
              {initials(user.email, user.name)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-display font-semibold text-sm truncate">{user.email}</h3>
                {user.isAdmin && <span className="badge-primary">admin</span>}
                <span className="badge-secondary">{user.plan}</span>
                {suspended && (
                  <span className="badge text-amber-500 border-amber-500/25 bg-amber-500/10">suspended</span>
                )}
                {archived && <span className="badge-muted">archived</span>}
                {!confirmed && (
                  <span className="badge text-amber-500 border-amber-500/25 bg-amber-500/10">unconfirmed</span>
                )}
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                {user.name ? `${user.name} · ` : ""}
                {user.provider} · joined {new Date(user.created_at).toLocaleDateString()} · last seen{" "}
                {timeAgo(detail.activity.last_event_at ?? user.last_sign_in_at)}
              </p>
            </div>
            <button onClick={onClose} className="btn-icon shrink-0 lg:hidden" aria-label="Close details">
              <XCircle className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 mt-3">
            <code className="text-[10px] font-mono text-muted-foreground/60 truncate">{user.id}</code>
            <button
              onClick={() => navigator.clipboard?.writeText(user.id)}
              className="text-muted-foreground/40 hover:text-muted-foreground"
              aria-label="Copy user ID"
            >
              <Copy className="w-3 h-3" />
            </button>
          </div>
        </div>

        <div className="px-5 py-3 flex flex-wrap gap-2 border-b border-border/20">
          <ActionButton
            label={user.isAdmin ? "Demote" : "Promote"}
            icon={Shield}
            tone={user.isAdmin ? "danger" : "primary"}
            loading={busy(user.isAdmin ? "demote" : "promote")}
            onClick={() => onAction(user.id, user.isAdmin ? "demote" : "promote")}
          />
          {!confirmed && (
            <ActionButton
              label="Confirm email"
              icon={UserCheck}
              tone="success"
              loading={busy("confirm")}
              onClick={() => onAction(user.id, "confirm")}
            />
          )}
          <ActionButton
            label={suspended ? "Unsuspend" : "Suspend"}
            icon={suspended ? RotateCcw : Ban}
            tone={suspended ? "success" : "warning"}
            loading={busy(suspended ? "unsuspend" : "suspend")}
            onClick={() => onAction(user.id, suspended ? "unsuspend" : "suspend")}
          />
          {detail.schema.archived_column && (
            <ActionButton
              label={archived ? "Restore" : "Archive"}
              icon={archived ? RotateCcw : Archive}
              tone="neutral"
              loading={busy(archived ? "restore" : "archive")}
              onClick={() => onAction(user.id, archived ? "restore" : "archive")}
            />
          )}
          {detail.schema.plan_column ? (
            <div className="flex items-center gap-1 self-center rounded-lg border border-foreground/10 p-0.5">
              {(Object.keys(PLANS) as PlanId[]).map((id) => {
                const active = normalizePlan(user.plan) === id;
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={active || busy("set_plan")}
                    onClick={() => onAction(user.id, "set_plan", { plan: id })}
                    className={`px-2.5 h-7 rounded-md text-[11px] font-medium transition-colors ${
                      active
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground hover:bg-foreground/5"
                    }`}
                    title={active ? "Current plan" : `Move to ${PLANS[id].name}`}
                  >
                    {PLANS[id].name}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="text-[10px] text-muted-foreground/60 self-center">
              Plan editing needs migration 00010
            </span>
          )}
          <div className="flex-1" />
          <ActionButton
            label="Delete"
            icon={Trash2}
            tone="danger"
            onClick={() => onDelete(user.id, user.email)}
          />
        </div>

        <div className="px-5 flex gap-1 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap ${
                tab === t.id
                  ? "border-orange text-orange"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <t.icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          ))}
        </div>
      </div>
      {detail.events_missing && (
        <div className="rounded-xl border border-amber-300/40 bg-amber-50/40 p-3 text-[11px] text-amber-700">
          Activity log unavailable: {detail.events_error ?? "user_events table missing"} — run
          supabase/migrations/00015_user_events.sql.
        </div>
      )}

      {tab === "overview" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Stat label="Events" value={detail.activity.events} icon={Activity} color={COLORS.orange} />
            <Stat label="Sessions" value={detail.activity.sessions.length} icon={Clock} color={COLORS.purple} />
            <Stat label="Active days" value={detail.activity.active_days.length} icon={Calendar} color={COLORS.emerald} />
            <Stat label="Time on site" value={formatDuration(detail.activity.sessions_ms)} icon={Gauge} color={COLORS.sky} />
          </div>

          <Panel title="Daily activity" subtitle={`Last ${detail.activity.daily.length} days`}>
            {detail.activity.daily.some((d) => d.count > 0) ? (
              <LineChart
                labels={detail.activity.daily.map((d) => d.label)}
                series={[{ label: "Events", color: COLORS.orange, values: detail.activity.daily.map((d) => d.count), fill: true }]}
                height={180}
              />
            ) : (
              <Empty label="No events recorded in this window" />
            )}
          </Panel>

          <div className="grid lg:grid-cols-2 gap-4">
            <Panel title="Plan usage" subtitle={`${PLANS[normalizePlan(user.plan)].name} plan`}>
              <div className="space-y-3">
                {usage.map((item) => {
                  const pct = item.limit === Infinity ? 0 : Math.min(100, (item.value / item.limit) * 100);
                  const atLimit = item.limit !== Infinity && item.value >= item.limit;
                  return (
                    <div key={item.label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span>{item.label}</span>
                        <span className={atLimit ? "text-rose-500 font-medium" : "text-muted-foreground"}>
                          {item.value} / {item.limit === Infinity ? "∞" : item.limit}
                        </span>
                      </div>
                      <div className="h-2 rounded bg-foreground/10 overflow-hidden">
                        <div
                          className="h-full rounded transition-all"
                          style={{ width: `${item.limit === Infinity ? 6 : pct}%`, background: atLimit ? COLORS.rose : item.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Panel>

            <Panel title="Top actions" subtitle="Most frequent events">
              {topActions.length ? (
                <div className="space-y-2">
                  {topActions.map(([name, count]) => (
                    <div key={name} className="flex items-center gap-2 text-xs">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ background: eventTone(name) }} />
                      <span className="truncate">{eventLabel(name)}</span>
                      <span className="ml-auto tabular-nums text-muted-foreground">{count}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <Empty label="No events yet" />
              )}
            </Panel>
          </div>

          <Panel title="Account">
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
              <Fact icon={Calendar} label="Created" value={new Date(user.created_at).toLocaleString()} />
              <Fact icon={Clock} label="Last sign in" value={user.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString() : "never"} />
              <Fact
                icon={confirmed ? CheckCircle2 : XCircle}
                label="Email"
                value={confirmed ? `confirmed ${new Date(user.email_confirmed_at!).toLocaleDateString()}` : "not confirmed"}
                tone={confirmed ? COLORS.emerald : COLORS.amber}
              />
              <Fact icon={Activity} label="Last action" value={detail.activity.last_event_at ? `${eventLabel(detail.timeline[0]?.event ?? "")} · ${timeAgo(detail.activity.last_event_at)}` : "none"} />
              <Fact icon={Users} label="Sign-in provider" value={user.provider} />
              <Fact icon={Ban} label="Suspension" value={suspended ? `until ${new Date(user.banned_until!).toLocaleDateString()}` : "none"} tone={suspended ? COLORS.rose : undefined} />
              <Fact icon={Archive} label="Archived" value={archived ? new Date(user.archived_at!).toLocaleString() : "no"} />
              <Fact icon={XCircle} label="Failed events" value={String(detail.activity.failures)} tone={detail.activity.failures > 0 ? COLORS.rose : undefined} />
            </div>
          </Panel>
        </div>
      )}
      {tab === "activity" && (
        <Panel
          title="Event timeline"
          subtitle={`${timeline.length} events`}
          action={
            <select
              className="text-xs rounded-md border border-border/50 bg-card/50 px-2 py-1"
              value={eventFilter}
              onChange={(e) => setEventFilter(e.target.value)}
            >
              <option value="">All events</option>
              {Object.entries(detail.activity.event_names)
                .sort((a, b) => b[1] - a[1])
                .map(([name, count]) => (
                  <option key={name} value={name}>
                    {eventLabel(name)} ({count})
                  </option>
                ))}
            </select>
          }
        >
          {timeline.length ? (
            <ol className="relative space-y-0">
              {timeline.map((item, i) => {
                const tone = eventTone(item.event);
                const details = Object.entries(item.properties).filter(
                  ([k]) => !["email", "password"].includes(k)
                );
                return (
                  <li key={item.id} className="relative flex gap-3 pb-4">
                    <div className="flex flex-col items-center">
                      <span className="w-2.5 h-2.5 rounded-full mt-1 shrink-0 ring-4 ring-background" style={{ background: tone }} />
                      {i < timeline.length - 1 && <span className="w-px flex-1 bg-border/50 mt-1" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-xs font-medium">{item.label}</span>
                        <span className="text-[10px] text-muted-foreground/60 tabular-nums">
                          {new Date(item.created_at).toLocaleString()}
                        </span>
                        <span className="text-[10px] text-muted-foreground/40">{timeAgo(item.created_at)}</span>
                      </div>
                      {item.path && (
                        <p className="text-[10px] font-mono text-muted-foreground/50 mt-0.5">{item.path}</p>
                      )}
                      {details.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {details.map(([key, value]) => (
                            <span key={key} className="tag !text-[10px] !py-0.5">
                              {key}: {String(value).slice(0, 60)}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          ) : (
            <Empty label="No events for this filter" />
          )}
        </Panel>
      )}

      {tab === "sessions" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Stat label="Sessions" value={detail.activity.sessions.length} icon={Clock} color={COLORS.purple} />
            <Stat label="Total time" value={formatDuration(detail.activity.sessions_ms)} icon={Gauge} color={COLORS.sky} />
            <Stat
              label="Avg length"
              value={formatDuration(
                detail.activity.sessions.length ? detail.activity.sessions_ms / detail.activity.sessions.length : 0
              )}
              icon={Activity}
              color={COLORS.emerald}
            />
            <Stat
              label="Longest"
              value={formatDuration(Math.max(0, ...detail.activity.sessions.map((s) => s.duration_ms)))}
              icon={Sparkles}
              color={COLORS.amber}
            />
          </div>

          <Panel title="Sessions" subtitle="Grouped from events with gaps over 30 minutes">
            {detail.activity.sessions.length ? (
              <div className="overflow-x-auto -mx-1">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="text-left text-muted-foreground">
                      <th className="py-1.5 px-1 font-medium">Started</th>
                      <th className="py-1.5 px-1 font-medium">Length</th>
                      <th className="py-1.5 px-1 font-medium">Actions</th>
                      <th className="py-1.5 px-1 font-medium">What they did</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detail.activity.sessions.map((s) => (
                      <tr key={s.started_at} className="border-t border-border/20 align-top">
                        <td className="py-2 px-1 whitespace-nowrap">
                          <div className="tabular-nums">{new Date(s.started_at).toLocaleString()}</div>
                          <div className="text-[10px] text-muted-foreground/50">{timeAgo(s.started_at)}</div>
                        </td>
                        <td className="py-2 px-1 tabular-nums whitespace-nowrap">{formatDuration(s.duration_ms)}</td>
                        <td className="py-2 px-1 tabular-nums">{s.events}</td>
                        <td className="py-2 px-1">
                          <div className="flex flex-wrap gap-1">
                            {s.event_names.slice(0, 6).map((name) => (
                              <span key={name} className="tag !text-[10px] !py-0.5" style={{ color: eventTone(name) }}>
                                {eventLabel(name)}
                              </span>
                            ))}
                          </div>
                          {s.paths.length > 0 && (
                            <p className="text-[10px] font-mono text-muted-foreground/50 mt-1 truncate">
                              {s.paths.slice(0, 3).join(" · ")}
                            </p>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <Empty label="No sessions inferred yet" />
            )}
          </Panel>
        </div>
      )}
      {tab === "content" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Stat label="Channels" value={detail.totals.channels} icon={Video} color={COLORS.purple} />
            <Stat label="Scripts" value={detail.totals.scripts} icon={FileText} color={COLORS.amber} />
            <Stat label="Analyses" value={detail.totals.analyses} icon={Gauge} color={COLORS.sky} />
            <Stat label="Saved ideas" value={detail.totals.ideas} icon={Lightbulb} color={COLORS.emerald} />
          </div>

          <Panel title="Channels" subtitle={`${detail.channels.length} connected`}>
            {detail.channels.length ? (
              <div className="space-y-1.5">
                {detail.channels.map((c) => (
                  <div key={c.id} className="flex items-center gap-3 rounded-lg border border-border/20 bg-background/30 p-2.5">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium truncate">{c.name || "Untitled channel"}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {c.subscriber_count != null ? `${c.subscriber_count.toLocaleString()} subscribers · ` : ""}
                        added {new Date(c.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className="badge shrink-0"
                      style={{
                        color: c.status === "completed" ? COLORS.emerald : c.status === "error" ? COLORS.rose : COLORS.amber,
                        borderColor: "currentColor",
                      }}
                    >
                      {c.status}
                    </span>
                    {c.youtube_url && (
                      <a href={c.youtube_url} target="_blank" rel="noopener noreferrer" className="btn-icon shrink-0" aria-label="Open channel">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <Empty label="No channels connected" />
            )}
          </Panel>

          <div className="grid lg:grid-cols-2 gap-4">
            <Panel title="Scripts" subtitle={`${detail.totals.scripts} total`}>
              {detail.scripts.length ? (
                <div className="space-y-1">
                  {detail.scripts.map((s) => (
                    <div key={s.id} className="flex items-center gap-2 text-xs py-1 border-b border-border/10 last:border-0">
                      <FileText className="w-3 h-3 text-muted-foreground/50 shrink-0" />
                      <span className="truncate flex-1">{s.title || "Untitled"}</span>
                      {s.archived && <span className="badge-muted shrink-0">archived</span>}
                      <span className="text-[10px] text-muted-foreground/60 shrink-0 tabular-nums">
                        {s.duration_minutes}m · {new Date(s.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <Empty label="No scripts saved" />
              )}
            </Panel>

            <Panel title="Saved ideas" subtitle={`${detail.totals.ideas} total`}>
              {detail.ideas.length ? (
                <div className="space-y-1">
                  {detail.ideas.map((idea) => (
                    <div key={idea.id} className="flex items-center gap-2 text-xs py-1 border-b border-border/10 last:border-0">
                      <Lightbulb className="w-3 h-3 text-muted-foreground/50 shrink-0" />
                      <span className="truncate flex-1">{idea.title}</span>
                      <span className="text-[10px] text-muted-foreground/60 shrink-0 tabular-nums">
                        {new Date(idea.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <Empty label="No ideas saved" />
              )}
            </Panel>
          </div>

          <Panel title="Standalone video analyses" subtitle={`${detail.totals.analyses} saved`}>
            {detail.analyses.length ? (
              <div className="space-y-1">
                {detail.analyses.map((a) => (
                  <div key={a.id} className="flex items-center gap-2 text-xs py-1 border-b border-border/10 last:border-0">
                    <Video className="w-3 h-3 text-muted-foreground/50 shrink-0" />
                    <span className="truncate flex-1">{a.video_title || "Untitled video"}</span>
                    <span className="text-[10px] text-muted-foreground/60 shrink-0 tabular-nums">
                      {new Date(a.created_at).toLocaleDateString()}
                    </span>
                    {a.youtube_url && (
                      <a href={a.youtube_url} target="_blank" rel="noopener noreferrer" className="btn-icon shrink-0 !h-6 !w-6" aria-label="Open video">
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <Empty label="No standalone analyses" />
            )}
          </Panel>
        </div>
      )}
    </div>
  );
}

function Panel({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border/40 bg-card/40 p-4">
      <div className="flex items-start gap-2 mb-3">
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

function Empty({ label }: { label: string }) {
  return <p className="text-xs text-muted-foreground py-5 text-center">{label}</p>;
}

function Stat({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string;
  value: number | string;
  icon: typeof Activity;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-border/40 bg-card/40 p-3.5">
      <div className="flex items-center gap-2 mb-1.5">
        <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: `${color}1a` }}>
          <Icon className="w-3 h-3" style={{ color }} />
        </div>
        <span className="text-[10px] text-muted-foreground font-medium">{label}</span>
      </div>
      <p className="text-xl font-display font-bold tabular-nums">{value}</p>
    </div>
  );
}

function Fact({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: typeof Activity;
  label: string;
  value: string;
  tone?: string;
}) {
  return (
    <div className="flex items-center gap-2 min-w-0">
      <Icon className="w-3 h-3 shrink-0" style={{ color: tone ?? undefined }} />
      <span className="text-muted-foreground shrink-0">{label}:</span>
      <span className="truncate" style={{ color: tone ?? undefined }}>{value}</span>
    </div>
  );
}

const TONES: Record<string, string> = {
  primary: "border-orange/25 text-orange hover:bg-orange/10",
  danger: "border-red-500/25 text-red-400 hover:bg-red-500/10",
  warning: "border-amber-500/25 text-amber-500 hover:bg-amber-500/10",
  success: "border-green-500/25 text-green-500 hover:bg-green-500/10",
  neutral: "border-border/40 text-muted-foreground hover:text-foreground hover:bg-foreground/5",
};

function ActionButton({
  label,
  icon: Icon,
  tone,
  loading,
  onClick,
}: {
  label: string;
  icon: typeof Activity;
  tone: keyof typeof TONES;
  loading?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-all disabled:opacity-50 ${TONES[tone]}`}
    >
      {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Icon className="w-3 h-3" />}
      {label}
    </button>
  );
}
