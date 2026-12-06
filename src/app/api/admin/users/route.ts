import { NextRequest, NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { isPlanId } from "@/lib/plans";
import {
  DAY_MS,
  buildSessions,
  columnExists,
  tallyByUser,
  type EventRow,
} from "@/lib/admin-users";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Actions an admin must never perform on their own account.
const SELF_PROTECTED_ACTIONS = new Set(["demote", "suspend", "archive"]);
// Actions that remove admin capability and could lock everyone out.
const ADMIN_REMOVING_ACTIONS = new Set(["demote"]);

async function countAdmins(supabase: SupabaseClient) {
  const { count } = await supabase
    .from("admins")
    .select("id", { count: "exact", head: true });
  return count ?? 0;
}

async function parseBody(request: NextRequest): Promise<Record<string, unknown> | null> {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;

  const supabase = await createSupabaseAdminClient();
  const params = request.nextUrl.searchParams;
  const days = Math.min(Math.max(parseInt(params.get("days") || "30", 10) || 30, 1), 90);
  const now = Date.now();
  const since = new Date(now - days * DAY_MS).toISOString();

  const allUsers: { id: string; email?: string; created_at: string; last_sign_in_at?: string | null; email_confirmed_at?: string | null; banned_until?: string | null; app_metadata?: Record<string, unknown> }[] = [];
  const perPage = 1000;
  for (let page = 1; page <= 50; page++) {
    const { data, error: listErr } = await supabase.auth.admin.listUsers({ page, perPage });
    if (listErr) {
      console.error("[admin/users] listUsers failed:", listErr.message);
      return NextResponse.json({ error: "Failed to load users" }, { status: 500 });
    }
    allUsers.push(...data.users);
    if (data.users.length < perPage) break;
  }

  const [hasPlan, hasArchived] = await Promise.all([
    columnExists(supabase, "users", "plan"),
    columnExists(supabase, "users", "archived_at"),
  ]);
  const profileColumns = ["id", "name", hasPlan && "plan", hasArchived && "archived_at"]
    .filter(Boolean)
    .join(", ");

  const [
    adminsRes,
    profilesRes,
    scriptsRes,
    channelsRes,
    analysesRes,
    ideasRes,
    eventsRes,
  ] = await Promise.all([
    supabase.from("admins").select("id"),
    supabase.from("users").select(profileColumns),
    supabase.from("scripts").select("id, user_id, title, created_at").gte("created_at", since),
    supabase.from("channels").select("id, user_id, name, status, created_at"),
    supabase.from("saved_analyses").select("id, user_id, created_at"),
    supabase.from("saved_ideas").select("id, user_id, title, created_at"),
    supabase
      .from("user_events")
      .select("id, user_id, event_name, properties, path, created_at")
      .gte("created_at", since)
      .order("created_at", { ascending: true })
      .limit(20000),
  ]);

  const eventsMissing = !!eventsRes.error;
  const events = (eventsRes.data ?? []) as EventRow[];

  const scriptCounts = tallyByUser(scriptsRes.data as { user_id: string }[] | null);
  const channelCounts = tallyByUser(channelsRes.data as { user_id: string }[] | null);
  const analysisCounts = tallyByUser(analysesRes.data as { user_id: string }[] | null);
  const ideaCounts = tallyByUser(ideasRes.data as { user_id: string }[] | null);

  // Per-user activity, grouped from the ascending event stream.
  const eventsByUser = new Map<string, EventRow[]>();
  const eventTotals = new Map<string, number>();
  const lastEvents = new Map<string, EventRow>();
  for (const event of events) {
    if (!event.user_id) continue;
    const list = eventsByUser.get(event.user_id);
    if (list) list.push(event);
    else eventsByUser.set(event.user_id, [event]);
    eventTotals.set(event.user_id, (eventTotals.get(event.user_id) || 0) + 1);
    lastEvents.set(event.user_id, event);
  }

  const adminIds = new Set(adminsRes.data?.map((a) => a.id) || []);
  const profileMap = new Map(
    ((profilesRes.data ?? []) as unknown as Record<string, unknown>[]).map((p) => [p.id as string, p])
  );

  const dayKey = (iso: string) => iso.slice(0, 10);
  const todayKey = dayKey(new Date(now).toISOString());

  const mapped = allUsers.map((u) => {
    const profile = profileMap.get(u.id);
    const userEvents = eventsByUser.get(u.id) ?? [];
    const sessions = buildSessions(userEvents);
    const activeDays = new Set(userEvents.map((e) => dayKey(e.created_at)));
    const lastEvent = lastEvents.get(u.id);
    const eventNames: Record<string, number> = {};
    for (const e of userEvents) eventNames[e.event_name] = (eventNames[e.event_name] || 0) + 1;

    return {
      id: u.id,
      email: u.email,
      name: (profile?.name as string) || null,
      plan: hasPlan ? ((profile?.plan as string) || "free") : "free",
      isAdmin: adminIds.has(u.id),
      provider: ((u.app_metadata?.provider as string) || "email"),
      created_at: u.created_at,
      last_sign_in_at: u.last_sign_in_at || null,
      email_confirmed_at: u.email_confirmed_at || null,
      banned_until: u.banned_until || null,
      archived_at: hasArchived ? ((profile?.archived_at as string) || null) : null,
      counts: {
        scripts: scriptCounts.get(u.id) || 0,
        channels: channelCounts.get(u.id) || 0,
        analyses: analysisCounts.get(u.id) || 0,
        ideas: ideaCounts.get(u.id) || 0,
      },
      activity: {
        events: eventTotals.get(u.id) || 0,
        sessions: sessions.length,
        active_days: activeDays.size,
        active_today: activeDays.has(todayKey),
        last_event_at: lastEvent?.created_at ?? null,
        last_event_name: lastEvent?.event_name ?? null,
        event_names: eventNames,
        sessions_ms: sessions.reduce((sum, s) => sum + s.duration_ms, 0),
      },
    };
  });

  const sorted = mapped.sort(
    (a, b) =>
      Date.parse(b.activity.last_event_at ?? b.last_sign_in_at ?? b.created_at) -
      Date.parse(a.activity.last_event_at ?? a.last_sign_in_at ?? a.created_at)
  );

  return NextResponse.json({
    users: sorted,
    range_days: days,
    events_missing: eventsMissing,
    events_error: eventsRes.error?.message ?? null,
    schema: { plan_column: hasPlan, archived_column: hasArchived },
    summary: {
      total: mapped.length,
      admins: mapped.filter((u) => u.isAdmin).length,
      active_today: mapped.filter((u) => u.activity.active_today).length,
      active_in_range: mapped.filter((u) => u.activity.events > 0).length,
      suspended: mapped.filter((u) => u.banned_until && new Date(u.banned_until) > new Date()).length,
      unconfirmed: mapped.filter((u) => !u.email_confirmed_at).length,
      events: events.length,
      sessions: mapped.reduce((sum, u) => sum + u.activity.sessions, 0),
    },
  });
}

export async function PATCH(request: NextRequest) {
  const { error, user: actor } = await requireAdmin();
  if (error) return error;

  const body = await parseBody(request);
  if (!body) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { userId, action } = body as { userId?: string; action?: string };
  if (!userId || typeof userId !== "string" || !UUID_RE.test(userId)) {
    return NextResponse.json({ error: "A valid userId is required" }, { status: 400 });
  }
  if (!action || typeof action !== "string") {
    return NextResponse.json({ error: "action is required" }, { status: 400 });
  }

  if (actor && userId === actor.id && SELF_PROTECTED_ACTIONS.has(action)) {
    return NextResponse.json(
      { error: `You cannot ${action} your own account` },
      { status: 400 }
    );
  }
  const supabase = await createSupabaseAdminClient();

  if (ADMIN_REMOVING_ACTIONS.has(action)) {
    const adminCount = await countAdmins(supabase);
    if (adminCount <= 1) {
      return NextResponse.json(
        { error: "Cannot remove the last admin" },
        { status: 400 }
      );
    }
  }

  switch (action) {
    case "promote": {
      const { error: insertError } = await supabase
        .from("admins")
        .upsert({ id: userId }, { onConflict: "id", ignoreDuplicates: true });
      if (insertError) {
        console.error("[admin/users] promote failed:", insertError.message);
        return NextResponse.json({ error: "Failed to promote user" }, { status: 500 });
      }
      break;
    }
    case "demote": {
      const { error: deleteError } = await supabase
        .from("admins")
        .delete()
        .eq("id", userId);
      if (deleteError) {
        console.error("[admin/users] demote failed:", deleteError.message);
        return NextResponse.json({ error: "Failed to demote user" }, { status: 500 });
      }
      break;
    }
    case "confirm": {
      const { error: confirmErr } = await supabase.auth.admin.updateUserById(userId, {
        email_confirm: true,
      });
      if (confirmErr) {
        console.error("[admin/users] confirm failed:", confirmErr.message);
        return NextResponse.json({ error: "Failed to confirm user" }, { status: 500 });
      }
      break;
    }
    case "suspend": {
      const { error: suspendErr } = await supabase.auth.admin.updateUserById(userId, {
        ban_duration: "876000h",
      });
      if (suspendErr) {
        console.error("[admin/users] suspend failed:", suspendErr.message);
        return NextResponse.json({ error: "Failed to suspend user" }, { status: 500 });
      }
      break;
    }
    case "unsuspend": {
      const { error: unsuspendErr } = await supabase.auth.admin.updateUserById(userId, {
        ban_duration: "none",
      });
      if (unsuspendErr) {
        console.error("[admin/users] unsuspend failed:", unsuspendErr.message);
        return NextResponse.json({ error: "Failed to unsuspend user" }, { status: 500 });
      }
      break;
    }
    case "archive": {
      if (!(await columnExists(supabase, "users", "archived_at"))) {
        return NextResponse.json(
          { error: "Column users.archived_at is missing. Run supabase/migrations/00006_admin_accounts.sql." },
          { status: 500 }
        );
      }
      const { error: archiveErr } = await supabase
        .from("users")
        .update({ archived_at: new Date().toISOString() })
        .eq("id", userId);
      if (archiveErr) {
        console.error("[admin/users] archive failed:", archiveErr.message);
        return NextResponse.json({ error: "Failed to archive user" }, { status: 500 });
      }
      break;
    }
    case "restore": {
      if (!(await columnExists(supabase, "users", "archived_at"))) {
        return NextResponse.json(
          { error: "Column users.archived_at is missing. Run supabase/migrations/00006_admin_accounts.sql." },
          { status: 500 }
        );
      }
      const { error: restoreErr } = await supabase
        .from("users")
        .update({ archived_at: null })
        .eq("id", userId);
      if (restoreErr) {
        console.error("[admin/users] restore failed:", restoreErr.message);
        return NextResponse.json({ error: "Failed to restore user" }, { status: 500 });
      }
      break;
    }
    case "set_plan": {
      const plan = typeof body.plan === "string" ? body.plan : "";
      if (!isPlanId(plan)) {
        return NextResponse.json({ error: "plan must be 'free', 'starter' or 'pro'" }, { status: 400 });
      }
      if (!(await columnExists(supabase, "users", "plan"))) {
        return NextResponse.json(
          { error: "Column users.plan is missing. Run supabase/migrations/00010_subscription_plan.sql." },
          { status: 500 }
        );
      }
      const patch: Record<string, unknown> = { plan };
      if (plan !== "free") {
        const start = new Date();
        patch.plan_started_at = start.toISOString();
        patch.plan_expires_at = new Date(start.getTime() + 30 * DAY_MS).toISOString();
        if (await columnExists(supabase, "users", "cancel_at_period_end")) {
          patch.cancel_at_period_end = false;
        }
      } else {
        patch.plan_expires_at = null;
        if (await columnExists(supabase, "users", "cancel_at_period_end")) {
          patch.cancel_at_period_end = false;
        }
      }
      const { error: planErr } = await supabase
        .from("users")
        .update(patch)
        .eq("id", userId);
      if (planErr) {
        console.error("[admin/users] set_plan failed:", planErr.message);
        return NextResponse.json({ error: "Failed to update plan" }, { status: 500 });
      }
      break;
    }
    default:
      return NextResponse.json({ error: `Unknown action: ${action}` }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest) {
  const { error, user: actor } = await requireAdmin();
  if (error) return error;

  const body = await parseBody(request);
  if (!body) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { userId } = body as { userId?: string };
  if (!userId || typeof userId !== "string" || !UUID_RE.test(userId)) {
    return NextResponse.json({ error: "A valid userId is required" }, { status: 400 });
  }

  if (actor && userId === actor.id) {
    return NextResponse.json({ error: "You cannot delete your own account" }, { status: 400 });
  }

  const supabase = await createSupabaseAdminClient();

  // Block deleting an admin if they are the last remaining one.
  const { data: targetAdmin } = await supabase
    .from("admins")
    .select("id")
    .eq("id", userId)
    .maybeSingle();

  if (targetAdmin) {
    const adminCount = await countAdmins(supabase);
    if (adminCount <= 1) {
      return NextResponse.json(
        { error: "Cannot delete the last admin" },
        { status: 400 }
      );
    }
  }

  const { error: deleteErr } = await supabase.auth.admin.deleteUser(userId);

  if (deleteErr) {
    console.error("[admin/users] delete failed:", deleteErr.message);
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
