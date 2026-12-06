export const COLORS = {
  purple: "#1e1e29",
  orange: "#5b5b6b",
  emerald: "#3f7d5c",
  sky: "#3f6d8f",
  amber: "#8a6a2f",
  rose: "#a8443a",
  slate: "#94a3b8",
};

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

export const eventLabel = (name: string) => EVENT_LABELS[name] ?? name;

const NEGATIVE = new Set(["analysis_failed", "login_failed", "limit_hit", "analysis_cancelled"]);
const POSITIVE = new Set(["analysis_completed", "script_generated", "script_saved", "signup", "idea_saved"]);

export function eventTone(name: string): string {
  if (NEGATIVE.has(name)) return COLORS.rose;
  if (POSITIVE.has(name)) return COLORS.emerald;
  if (name.startsWith("analysis")) return COLORS.sky;
  if (name.startsWith("script")) return COLORS.amber;
  if (name.startsWith("login") || name === "logout" || name === "password_changed") return COLORS.purple;
  return COLORS.slate;
}

export function timeAgo(iso: string | null | undefined): string {
  if (!iso) return "never";
  const diff = Date.now() - Date.parse(iso);
  if (Number.isNaN(diff)) return "unknown";
  if (diff < 0) return "just now";
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

export function formatDuration(ms: number): string {
  if (!ms || ms < 0) return "0s";
  const secs = Math.round(ms / 1000);
  if (secs < 60) return `${secs}s`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ${mins % 60}m`;
  return `${Math.floor(hours / 24)}d ${hours % 24}h`;
}

export function initials(email: string | null | undefined, name?: string | null): string {
  if (name && name.trim()) {
    const parts = name.trim().split(/\s+/);
    return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
  }
  if (!email) return "?";
  return email.slice(0, 2).toUpperCase();
}

const AVATAR_COLORS = [COLORS.orange, COLORS.purple, COLORS.sky, COLORS.emerald, COLORS.amber, COLORS.rose];

export function avatarColor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export interface AdminUser {
  id: string;
  email: string | null;
  name: string | null;
  plan: string;
  isAdmin: boolean;
  provider: string;
  created_at: string;
  last_sign_in_at: string | null;
  email_confirmed_at: string | null;
  banned_until: string | null;
  archived_at: string | null;
  counts: { scripts: number; channels: number; analyses: number; ideas: number };
  activity: {
    events: number;
    sessions: number;
    active_days: number;
    active_today: boolean;
    last_event_at: string | null;
    last_event_name: string | null;
    event_names: Record<string, number>;
    sessions_ms: number;
  };
}

export interface UserSession {
  started_at: string;
  ended_at: string;
  duration_ms: number;
  events: number;
  event_names: string[];
  paths: string[];
}

export interface TimelineItem {
  id: string;
  event: string;
  label: string;
  properties: Record<string, unknown>;
  path: string | null;
  created_at: string;
}

export interface UserDetail {
  user: {
    id: string;
    email: string | null;
    name: string | null;
    plan: string;
    isAdmin: boolean;
    provider: string;
    created_at: string;
    last_sign_in_at: string | null;
    email_confirmed_at: string | null;
    banned_until: string | null;
    archived_at: string | null;
  };
  totals: { scripts: number; channels: number; analyses: number; ideas: number };
  activity: {
    events: number;
    event_names: Record<string, number>;
    sessions: UserSession[];
    daily: Array<{ date: string; label: string; count: number }>;
    active_days: string[];
    first_event_at: string | null;
    last_event_at: string | null;
    sessions_ms: number;
    failures: number;
  };
  channels: Array<{
    id: string;
    name: string;
    youtube_url: string | null;
    thumbnail_url: string | null;
    subscriber_count: number | null;
    status: string;
    created_at: string;
    updated_at: string | null;
  }>;
  scripts: Array<{ id: string; title: string; duration_minutes: number; mode: string; archived: boolean; created_at: string }>;
  analyses: Array<{ id: string; video_title: string; youtube_url: string; created_at: string }>;
  ideas: Array<{ id: string; title: string; created_at: string }>;
  timeline: TimelineItem[];
  range_days: number;
  events_missing: boolean;
  events_error: string | null;
  schema: { plan_column: boolean; archived_column: boolean };
}

export const isSuspended = (u: { banned_until: string | null }) =>
  !!u.banned_until && Date.parse(u.banned_until) > Date.now();

/** Rough engagement score used only to rank users in the list. */
export function engagementScore(u: AdminUser): number {
  return u.activity.events * 2 + u.activity.sessions * 3 + u.activity.active_days * 5 +
    u.counts.scripts * 4 + u.counts.channels * 3;
}
