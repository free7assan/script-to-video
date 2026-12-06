"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity, ArrowLeft, ArrowUpDown, Ban, Clock, Crown, Loader2, RefreshCw,
  Search, Shield, Sparkles, Trash2, TrendingUp, UserX, Users,
} from "lucide-react";
import { AdminGuard } from "@/components/AdminGuard";
import { PLANS, isPaidPlan, normalizePlan } from "@/lib/plans";
import { UserDetailPanel } from "./UserDetailPanel";
import {
  COLORS, avatarColor, engagementScore, initials, isSuspended, timeAgo,
  type AdminUser, type UserDetail,
} from "./shared";

interface UsersResponse {
  users: AdminUser[];
  range_days: number;
  events_missing: boolean;
  events_error: string | null;
  schema: { plan_column: boolean; archived_column: boolean };
  summary: {
    total: number;
    admins: number;
    active_today: number;
    active_in_range: number;
    suspended: number;
    unconfirmed: number;
    events: number;
    sessions: number;
  };
}

type Filter = "all" | "admins" | "paying" | "free" | "leads" | "at_limit" | "suspended" | "unconfirmed" | "active_today";
type Sort = "recent" | "engagement" | "events" | "scripts" | "newest";

const planLimits = (u: AdminUser) => PLANS[normalizePlan(u.plan)].limits;

const atPlanLimit = (u: AdminUser) => {
  const l = planLimits(u);
  return (
    u.counts.channels >= l.channels ||
    u.counts.scripts >= l.scripts ||
    u.counts.analyses >= l.videos
  );
};

const isLead = (u: AdminUser) => (u.activity.event_names.limit_hit ?? 0) > 0;

export default function AdminUsersPage() {
  const [data, setData] = useState<UsersResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [days, setDays] = useState(30);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("recent");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<UserDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; email: string | null } | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [sqlCopied, setSqlCopied] = useState(false);

  const loadUsers = useCallback((silent = false) => {
    if (!silent) setLoading(true);
    fetch(`/api/admin/users?days=${days}`)
      .then(async (r) => {
        const json = await r.json();
        if (!r.ok) throw new Error(json.error || `HTTP ${r.status}`);
        setData(json);
        setListError(null);
      })
      .catch((e: Error) => setListError(e.message))
      .finally(() => setLoading(false));
  }, [days]);

  useEffect(() => { loadUsers(); }, [loadUsers]);

  const loadDetail = useCallback((id: string) => {
    setDetailLoading(true);
    fetch(`/api/admin/users/${id}?days=90`)
      .then(async (r) => {
        const json = await r.json();
        if (!r.ok) throw new Error(json.error || `HTTP ${r.status}`);
        setDetail(json);
        setActionError(null);
      })
      .catch((e: Error) => setActionError(e.message))
      .finally(() => setDetailLoading(false));
  }, []);

  useEffect(() => {
    if (selectedId) loadDetail(selectedId);
    else setDetail(null);
  }, [selectedId, loadDetail]);

  const performAction = async (userId: string, action: string, extra?: Record<string, unknown>) => {
    setActionLoading(`${userId}-${action}`);
    setActionError(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, action, ...extra }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setActionError(json.error || `Action failed (HTTP ${res.status})`);
      } else {
        loadUsers(true);
        loadDetail(userId);
      }
    } catch (e: any) {
      setActionError(e?.message || "Could not reach the server");
    }
    setActionLoading(null);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setActionError(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: deleteTarget.id }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Delete failed");
      if (selectedId === deleteTarget.id) setSelectedId(null);
      loadUsers(true);
      setDeleteTarget(null);
    } catch (e: any) {
      setActionError(e?.message || "Delete failed");
      setDeleteTarget(null);
    }
    setDeleting(false);
  };
  const users = data?.users ?? [];

  const counts = useMemo(() => ({
    all: users.length,
    admins: users.filter((u) => u.isAdmin).length,
    paying: users.filter((u) => isPaidPlan(u.plan)).length,
    free: users.filter((u) => !isPaidPlan(u.plan)).length,
    leads: users.filter(isLead).length,
    at_limit: users.filter(atPlanLimit).length,
    suspended: users.filter((u) => isSuspended(u)).length,
    unconfirmed: users.filter((u) => !u.email_confirmed_at).length,
    active_today: users.filter((u) => u.activity.active_today).length,
  }), [users]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = users.filter((u) => {
      if (q && !(u.email?.toLowerCase().includes(q) || u.name?.toLowerCase().includes(q))) return false;
      switch (filter) {
        case "admins": return u.isAdmin;
        case "paying": return isPaidPlan(u.plan);
        case "free": return !isPaidPlan(u.plan);
        case "leads": return isLead(u);
        case "at_limit": return atPlanLimit(u);
        case "suspended": return isSuspended(u);
        case "unconfirmed": return !u.email_confirmed_at;
        case "active_today": return u.activity.active_today;
        default: return true;
      }
    });
    const by = {
      recent: (u: AdminUser) => Date.parse(u.activity.last_event_at ?? u.last_sign_in_at ?? u.created_at),
      engagement: (u: AdminUser) => engagementScore(u),
      events: (u: AdminUser) => u.activity.events,
      scripts: (u: AdminUser) => u.counts.scripts,
      newest: (u: AdminUser) => Date.parse(u.created_at),
    }[sort];
    return [...list].sort((a, b) => by(b) - by(a));
  }, [users, search, filter, sort]);

  const exportCsv = () => {
    const header = ["email", "name", "plan", "admin", "created", "last_sign_in", "events", "sessions", "active_days", "channels", "scripts", "analyses", "ideas", "limit_hits"];
    const rows = filtered.map((u) => [
      u.email ?? "", u.name ?? "", u.plan, String(u.isAdmin), u.created_at, u.last_sign_in_at ?? "",
      u.activity.events, u.activity.sessions, u.activity.active_days,
      u.counts.channels, u.counts.scripts, u.counts.analyses, u.counts.ideas,
      u.activity.event_names.limit_hit ?? 0,
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `users-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const FILTERS: Array<{ id: Filter; label: string; tone?: string }> = [
    { id: "all", label: "All" },
    { id: "paying", label: "Pro", tone: COLORS.emerald },
    { id: "free", label: "Starter" },
    { id: "leads", label: "Upgrade leads", tone: COLORS.amber },
    { id: "at_limit", label: "At limit", tone: COLORS.rose },
    { id: "active_today", label: "Active today", tone: COLORS.purple },
    { id: "admins", label: "Admins", tone: COLORS.orange },
    { id: "suspended", label: "Suspended", tone: COLORS.rose },
    { id: "unconfirmed", label: "Unconfirmed", tone: COLORS.amber },
  ];

  return (
    <AdminGuard>
      <div className="space-y-5 animate-in">
        {/* Header */}
        <div className="rounded-xl border border-border/50 bg-card/50 p-4">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/admin" className="btn-ghost p-1.5 -ml-1.5">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="w-8 h-8 rounded-lg bg-orange/10 flex items-center justify-center">
              <Users className="w-4 h-4 text-orange" />
            </div>
            <div>
              <h1 className="font-display font-semibold text-sm">Users &amp; subscriptions</h1>
              <p className="text-xs text-muted-foreground">
                {data ? `${data.summary.total} accounts · ${data.summary.events} events in ${days}d` : "Loading..."}
              </p>
            </div>
            <div className="flex-1" />
            <select
              className="text-xs rounded-md border border-border/50 bg-card/50 px-2 py-1.5"
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
            >
              <option value={7}>Activity: 7 days</option>
              <option value={30}>Activity: 30 days</option>
              <option value={90}>Activity: 90 days</option>
            </select>
            <button onClick={exportCsv} disabled={!filtered.length} className="text-xs rounded-md border border-border/50 px-2.5 py-1.5 hover:bg-foreground/5 disabled:opacity-40">
              Export CSV
            </button>
            <button
              onClick={() => loadUsers()}
              disabled={loading}
              className="text-xs rounded-md border border-border/50 px-2.5 py-1.5 hover:bg-foreground/5 inline-flex items-center gap-1.5 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
          {data?.events_missing && (
            <p className="text-[11px] text-amber-600 mt-2">
              Activity unavailable — run supabase/migrations/00015_user_events.sql.{" "}
              {data.events_error ? `(${data.events_error})` : ""}
            </p>
          )}
          {(data?.events_missing || !data?.schema.plan_column || !data?.schema.archived_column) && !loading && (
            <div className="mt-3 rounded-lg border border-amber-300/40 bg-amber-50/40 p-3 text-[11px] text-amber-800 space-y-2">
              <p className="font-medium">
                Database setup incomplete — run this once in the Supabase SQL editor (Dashboard → SQL → Run):
              </p>
              <pre className="rounded-md bg-amber-950/5 border border-amber-300/30 p-2.5 text-[10px] font-mono overflow-x-auto whitespace-pre">{`ALTER TABLE users ADD COLUMN IF NOT EXISTS plan TEXT NOT NULL DEFAULT 'free';
ALTER TABLE users ADD COLUMN IF NOT EXISTS archived_at TIMESTAMPTZ;
NOTIFY pgrst, 'reload schema';`}</pre>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(
                      "ALTER TABLE users ADD COLUMN IF NOT EXISTS plan TEXT NOT NULL DEFAULT 'free';\nALTER TABLE users ADD COLUMN IF NOT EXISTS archived_at TIMESTAMPTZ;\nNOTIFY pgrst, 'reload schema';"
                    );
                    setSqlCopied(true);
                    setTimeout(() => setSqlCopied(false), 2000);
                  }}
                  className="rounded-md border border-amber-400/40 px-2 py-1 font-medium hover:bg-amber-100/60"
                >
                  {sqlCopied ? "Copied!" : "Copy SQL"}
                </button>
                <button onClick={() => loadUsers()} className="rounded-md border border-amber-400/40 px-2 py-1 hover:bg-amber-100/60">
                  Re-check after running
                </button>
              </div>
              <p className="text-amber-700/80">
                Until then: plan changes and archive/restore are disabled
                {data?.events_missing ? ", and activity tracking is unavailable (also run 00015_user_events.sql)" : ""}.
              </p>
            </div>
          )}
        </div>

        {(listError || actionError) && (
          <div className="rounded-xl border border-red-300/40 bg-red-50/40 p-3 text-xs text-red-700 space-y-1">
            {listError && <p>{listError}</p>}
            {actionError && <p>{actionError}</p>}
            <button onClick={() => { setListError(null); setActionError(null); }} className="underline">
              Dismiss
            </button>
          </div>
        )}

        {/* Subscription KPIs */}
        {data && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <Kpi label="Total users" value={data.summary.total} icon={Users} color={COLORS.orange} onClick={() => setFilter("all")} />
            <Kpi label="Pro" value={counts.paying} icon={Crown} color={COLORS.emerald} onClick={() => setFilter("paying")} />
            <Kpi label="Upgrade leads" value={counts.leads} icon={Sparkles} color={COLORS.amber} hint="hit a plan limit" onClick={() => setFilter("leads")} />
            <Kpi label="At free limit" value={counts.at_limit} icon={TrendingUp} color={COLORS.rose} onClick={() => setFilter("at_limit")} />
            <Kpi label="Active today" value={data.summary.active_today} icon={Activity} color={COLORS.purple} onClick={() => setFilter("active_today")} />
            <Kpi label="Suspended" value={data.summary.suspended} icon={Ban} color={COLORS.slate} onClick={() => setFilter("suspended")} />
          </div>
        )}
        {/* Master-detail */}
        <div className="grid lg:grid-cols-[minmax(320px,400px)_1fr] gap-4 items-start">
          <div className="rounded-xl border border-border/40 bg-card/40 overflow-hidden lg:sticky lg:top-4">
            <div className="p-3 border-b border-border/30 space-y-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/50" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search email or name..."
                  className="input-base pl-9 h-9 text-xs"
                />
              </div>
              <div className="flex flex-wrap gap-1">
                {FILTERS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFilter(f.id)}
                    className={`px-2 py-1 rounded-md text-[10px] font-medium border transition-colors ${
                      filter === f.id
                        ? "border-orange/40 bg-orange/10 text-orange"
                        : "border-border/30 text-muted-foreground hover:bg-foreground/5"
                    }`}
                  >
                    {f.label}
                    <span className="ml-1 tabular-nums opacity-60">{counts[f.id]}</span>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <ArrowUpDown className="w-3 h-3" />
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="bg-transparent border border-border/30 rounded px-1.5 py-1"
                >
                  <option value="recent">Recently active</option>
                  <option value="engagement">Engagement score</option>
                  <option value="events">Most events</option>
                  <option value="scripts">Most scripts</option>
                  <option value="newest">Newest accounts</option>
                </select>
                <span className="ml-auto tabular-nums">{filtered.length} shown</span>
              </div>
            </div>

            <div className="max-h-[70vh] overflow-y-auto divide-y divide-border/20">
              {loading && !data ? (
                <div className="p-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="w-4 h-4 animate-spin text-orange" />
                  Loading users...
                </div>
              ) : filtered.length === 0 ? (
                <div className="p-8 text-center text-sm text-muted-foreground">
                  <UserX className="w-5 h-5 mx-auto mb-2 opacity-40" />
                  No users match
                </div>
              ) : (
                filtered.map((u) => (
                  <UserRow
                    key={u.id}
                    user={u}
                    selected={selectedId === u.id}
                    onSelect={() => setSelectedId(u.id)}
                  />
                ))
              )}
            </div>
          </div>

          <div className="min-w-0">
            <UserDetailPanel
              detail={detail}
              loading={detailLoading}
              actionLoading={actionLoading}
              onAction={performAction}
              onDelete={(id, email) => setDeleteTarget({ id, email })}
              onClose={() => setSelectedId(null)}
            />
          </div>
        </div>
      </div>

      {/* Delete confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => !deleting && setDeleteTarget(null)} />
          <div className="relative w-full max-w-sm rounded-2xl border border-border/40 bg-background/95 backdrop-blur-xl shadow-2xl p-6 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center mx-auto">
              <Trash2 className="w-5 h-5 text-red-400" />
            </div>
            <div className="text-center">
              <h3 className="font-display font-semibold text-sm">Delete user</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Permanently deletes <strong>{deleteTarget.email ?? deleteTarget.id}</strong> and all their content,
                sessions and events. This cannot be undone.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="flex-1 h-9 rounded-lg text-xs font-medium border border-border/20 hover:bg-foreground/5 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={deleting}
                className="flex-1 h-9 rounded-lg text-xs font-medium bg-red-500 text-white hover:bg-red-600 disabled:opacity-50 flex items-center justify-center gap-1.5"
              >
                {deleting && <Loader2 className="w-3 h-3 animate-spin" />}
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminGuard>
  );
}

function UserRow({ user, selected, onSelect }: { user: AdminUser; selected: boolean; onSelect: () => void }) {
  const suspended = isSuspended(user);
  const lead = isLead(user);
  const atLimit = atPlanLimit(user);
  const limitHits = user.activity.event_names.limit_hit ?? 0;

  return (
    <button
      onClick={onSelect}
      className={`w-full text-left p-3 transition-colors ${
        selected ? "bg-orange/[0.07]" : "hover:bg-foreground/[0.02]"
      }`}
    >
      <div className="flex items-center gap-2.5">
        <div className="relative shrink-0">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-semibold text-white"
            style={{ background: avatarColor(user.id) }}
          >
            {initials(user.email, user.name)}
          </div>
          {user.activity.active_today && (
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-500 ring-2 ring-background" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="text-xs font-medium truncate">{user.email ?? user.id.slice(0, 8)}</p>
            {user.isAdmin && <Shield className="w-3 h-3 text-orange shrink-0" />}
          </div>
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground mt-0.5">
            <span className="flex items-center gap-1">
              <Clock className="w-2.5 h-2.5" />
              {timeAgo(user.activity.last_event_at ?? user.last_sign_in_at)}
            </span>
            <span>{user.activity.events} events</span>
            <span>{user.activity.sessions} sessions</span>
          </div>
        </div>
        <div className="shrink-0 flex flex-col items-end gap-1">
          <span
            className="badge"
            style={{
              color: isPaidPlan(user.plan) ? COLORS.emerald : COLORS.slate,
              borderColor: "currentColor",
            }}
          >
            {PLANS[normalizePlan(user.plan)].name.toLowerCase()}
          </span>
          {lead && <span className="text-[9px] text-amber-500 font-medium">{limitHits}× limit</span>}
          {!lead && atLimit && <span className="text-[9px] text-rose-500 font-medium">at limit</span>}
          {suspended && <span className="text-[9px] text-amber-500 font-medium">suspended</span>}
        </div>
      </div>

      <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground/70 tabular-nums">
        <span>{user.counts.channels} ch</span>
        <span>{user.counts.scripts} scripts</span>
        <span>{user.counts.analyses} analyses</span>
        <span>{user.counts.ideas} ideas</span>
        <span className="ml-auto">{user.activity.active_days} active days</span>
      </div>
    </button>
  );
}

function Kpi({
  label,
  value,
  icon: Icon,
  color,
  hint,
  onClick,
}: {
  label: string;
  value: number;
  icon: typeof Activity;
  color: string;
  hint?: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="text-left rounded-xl border border-border/40 bg-card/40 p-3.5 hover:bg-foreground/[0.02] transition-colors"
    >
      <div className="flex items-center gap-2 mb-1.5">
        <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: `${color}1a` }}>
          <Icon className="w-3 h-3" style={{ color }} />
        </div>
        <span className="text-[10px] text-muted-foreground font-medium">{label}</span>
      </div>
      <p className="text-xl font-display font-bold tabular-nums">{value}</p>
      {hint && <p className="text-[9px] text-muted-foreground/60 mt-0.5">{hint}</p>}
    </button>
  );
}
