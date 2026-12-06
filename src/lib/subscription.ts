import { cookies } from "next/headers";
import { getSupabaseAdmin } from "./supabase/client";
import { PLANS, normalizePlan, isPaidPlan, isPlanId, planLimits, nextPlan, type PlanId } from "./plans";
import { logEvent } from "./events";

export interface UsageInfo {
  channels: number;
  channelsLimit: number;
  videos: number;
  videosLimit: number;
  scripts: number;
  scriptsLimit: number;
}

export interface SubscriptionInfo {
  plan: PlanId;
  isPaid: boolean;
  startedAt: string | null;
  expiresAt: string | null;
  daysLeft: number | null;
  /** User asked to stop renewing; access continues until expiresAt. */
  cancelAtPeriodEnd: boolean;
  limits: { channels: number; videos: number; scripts: number };
}

const DAY_MS = 86400000;

interface UserPlanRow {
  plan: string | null;
  plan_started_at: string | null;
  plan_expires_at: string | null;
  cancel_at_period_end: boolean | null;
}

async function readPlanRow(userId: string): Promise<UserPlanRow> {
  const { data, error } = await getSupabaseAdmin()
    .from("users")
    .select("plan, plan_started_at, plan_expires_at, cancel_at_period_end")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    // Optional columns from migrations 00010 / 00016 / 00017 may be absent.
    const { data: minimal, error: minimalError } = await getSupabaseAdmin()
      .from("users")
      .select("plan")
      .eq("id", userId)
      .maybeSingle();
    if (minimalError) {
      return { plan: "free", plan_started_at: null, plan_expires_at: null, cancel_at_period_end: false };
    }
    return {
      plan: minimal?.plan ?? "free",
      plan_started_at: null,
      plan_expires_at: null,
      cancel_at_period_end: false,
    };
  }

  return {
    plan: data?.plan ?? "free",
    plan_started_at: data?.plan_started_at ?? null,
    plan_expires_at: data?.plan_expires_at ?? null,
    cancel_at_period_end: data?.cancel_at_period_end ?? false,
  };
}

/**
 * Effective plan for a user. A Pro period that has ended is free immediately,
 * even before the nightly expiry job runs.
 */
export async function getUserPlan(userId: string): Promise<PlanId> {
  const row = await readPlanRow(userId);
  const plan = normalizePlan(row.plan);
  const expired = !!row.plan_expires_at && Date.parse(row.plan_expires_at) < Date.now();

  if (isPaidPlan(plan) && expired) {
    await getSupabaseAdmin().from("users").update({ plan: "free" }).eq("id", userId);
    await logEvent(userId, "subscription_expired", { previous_plan: plan });
    return "free";
  }
  return plan;
}

/**
 * A paid payment whose user has no row in `users` (the signup trigger only runs
 * for accounts created after migration 00004). Without this the activation
 * update matches zero rows and the customer stays on Free after paying.
 */
async function ensureUserRow(userId: string): Promise<void> {
  const admin = getSupabaseAdmin();
  const { data } = await admin.from("users").select("id").eq("id", userId).maybeSingle();
  if (data) return;

  const { data: authUser } = await admin.auth.admin.getUserById(userId);
  const email = authUser?.user?.email ?? null;
  const name =
    (authUser?.user?.user_metadata?.name as string | undefined) ??
    (email ? email.split("@")[0] : null);

  const { error } = await admin
    .from("users")
    .insert({ id: userId, email, name, plan: "free" })
    .select("id");
  // A concurrent insert is fine — the row exists either way.
  if (error && error.code !== "23505") {
    console.warn(`[subscription] could not create users row for ${userId}: ${error.message}`);
  }
}

export async function getSubscription(userId: string): Promise<SubscriptionInfo> {
  const plan = await getUserPlan(userId);
  const row = await readPlanRow(userId);
  const paid = isPaidPlan(plan);
  const expiresAt = paid ? row.plan_expires_at : null;
  const daysLeft = expiresAt
    ? Math.max(0, Math.ceil((Date.parse(expiresAt) - Date.now()) / DAY_MS))
    : null;

  return {
    plan,
    isPaid: paid,
    startedAt: row.plan_started_at,
    expiresAt,
    daysLeft,
    cancelAtPeriodEnd: paid && !!row.cancel_at_period_end,
    limits: planLimits(plan),
  };
}

export interface ActivationResult {
  plan: PlanId;
  periodStart: string;
  periodEnd: string;
  renewal: boolean;
}

/**
 * The ONLY place a user is moved onto Pro. Called from the verified payment
 * webhook, never from the browser.
 *
 * If a period is still active the new month is added on top of it, so paying
 * early never loses time the user already bought.
 */
export async function activatePaidPeriod(
  userId: string,
  opts: { plan?: PlanId; periodDays?: number } = {}
): Promise<ActivationResult> {
  const plan: PlanId = isPlanId(opts.plan) && isPaidPlan(opts.plan) ? opts.plan : "pro";
  const periodDays = opts.periodDays ?? PLANS[plan].periodDays ?? 30;
  await ensureUserRow(userId);
  const row = await readPlanRow(userId);
  const admin = getSupabaseAdmin();

  const stillActive =
    normalizePlan(row.plan) === "pro" &&
    !!row.plan_expires_at &&
    Date.parse(row.plan_expires_at) > Date.now();

  const periodStart = stillActive ? new Date(row.plan_expires_at!) : new Date();
  const periodEnd = new Date(periodStart.getTime() + periodDays * DAY_MS);

  const { error } = await admin
    .from("users")
    .update({
      plan,
      plan_started_at: stillActive ? row.plan_started_at ?? periodStart.toISOString() : periodStart.toISOString(),
      plan_expires_at: periodEnd.toISOString(),
      cancel_at_period_end: false,
    })
    .eq("id", userId);
  if (error) {
    // users.cancel_at_period_end is optional (migration 00017); retry without it.
    const { error: retryError } = await admin
      .from("users")
      .update({
        plan,
        plan_started_at: stillActive ? row.plan_started_at ?? periodStart.toISOString() : periodStart.toISOString(),
        plan_expires_at: periodEnd.toISOString(),
      })
      .eq("id", userId);
    if (retryError) throw new Error(`Could not activate the plan: ${retryError.message}`);
  }

  return {
    plan,
    periodStart: periodStart.toISOString(),
    periodEnd: periodEnd.toISOString(),
    renewal: stillActive,
  };
}

export interface MarkPaidResult {
  alreadyPaid: boolean;
  plan: PlanId;
  periodEnd: string | null;
}

/**
 * Mark a pending payment as paid and activate the plan for that user.
 * Idempotent: a payment already marked paid never extends the period twice.
 *
 * Used by the verified webhook and by the checkout confirm endpoint (the
 * gateway's server-side transaction lookup is not usable, so the browser's
 * signed-in session is the fallback when the webhook cannot reach us).
 */
export async function markPaymentPaid(
  orderId: string,
  opts: { transactionId?: string | null; metadata?: Record<string, unknown> } = {}
): Promise<MarkPaidResult | null> {
  const admin = getSupabaseAdmin();
  const { data: payment, error } = await admin
    .from("payments")
    .select("id, user_id, status, plan, amount, currency")
    .eq("order_id", orderId)
    .maybeSingle();
  if (error) throw new Error(`Could not read the payment: ${error.message}`);
  if (!payment) return null;

  if (payment.status === "paid") {
    const current = await getSubscription(payment.user_id);
    return { alreadyPaid: true, plan: current.plan, periodEnd: current.expiresAt };
  }

  const activation = await activatePaidPeriod(payment.user_id, { plan: "pro" });

  const update: Record<string, unknown> = {
    status: "paid",
    paid_at: new Date().toISOString(),
    period_start: activation.periodStart,
    period_end: activation.periodEnd,
    renewal: activation.renewal,
  };
  if (opts.transactionId) update.transaction_id = opts.transactionId;
  if (opts.metadata) update.metadata = opts.metadata;

  const { error: payError } = await admin.from("payments").update(update).eq("order_id", orderId);
  if (payError) throw new Error(`Could not record the payment: ${payError.message}`);

  await logEvent(payment.user_id, "payment_succeeded", {
    plan: activation.plan,
    order_id: orderId,
    amount: payment.amount,
    currency: payment.currency,
    renewal: activation.renewal,
    period_end: activation.periodEnd,
  });

  return { alreadyPaid: false, plan: activation.plan, periodEnd: activation.periodEnd };
}

/**
 * Record the plan a new account chose at signup.
 *
 * Free is applied immediately. Pro is only *requested*: the account stays on
 * Free until a payment is confirmed, so nobody gets Pro for free. The choice is
 * kept in user_events so the user is sent straight to checkout after signup.
 */
export async function applySignupPlan(userId: string, plan: PlanId): Promise<void> {
  const admin = getSupabaseAdmin();
  await ensureUserRow(userId);

  const { error } = await admin.from("users").update({ plan: "free" }).eq("id", userId);
  if (error) throw new Error(`Could not set the plan: ${error.message}`);
  await logEvent(
    userId,
    "plan_selected",
    isPaidPlan(plan) ? { signup_plan: plan, checkout_pending: true } : { signup_plan: plan },
    "/signup",
  );
}

/**
 * True when the account signed up for Pro but has not paid yet. Read from the
 * signup event, so it survives the email-confirmation step.
 */
export async function hasPendingProCheckout(userId: string): Promise<PlanId | null> {
  const plan = await getUserPlan(userId);
  if (isPaidPlan(plan)) return null;

  const admin = getSupabaseAdmin();
  const { data, error } = await admin
    .from("user_events")
    .select("properties")
    .eq("user_id", userId)
    .eq("event_name", "plan_selected")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) return null;

  const props = (data?.properties ?? {}) as { signup_plan?: string; checkout_pending?: boolean };
  if (!props.checkout_pending) return null;
  return isPlanId(props.signup_plan) && isPaidPlan(props.signup_plan) ? props.signup_plan : null;
}

/**
 * The plan a new account picked, carried through the OAuth round trip in a
 * cookie. Free is applied immediately; Pro stays pending until payment.
 */
export const SIGNUP_PLAN_COOKIE = "signup_plan";

export async function applyOAuthSignupPlan(userId: string): Promise<PlanId> {
  const store = await cookies();
  const chosen = store.get(SIGNUP_PLAN_COOKIE)?.value;
  const plan: PlanId = chosen === "pro" ? "pro" : "free";
  store.delete(SIGNUP_PLAN_COOKIE);
  await applySignupPlan(userId, plan);
  return plan;
}

/** Immediately return a user to Free (refund, or admin action). */export async function downgradeToFree(userId: string, reason: string): Promise<void> {
  const { error } = await getSupabaseAdmin()
    .from("users")
    .update({ plan: "free", cancel_at_period_end: false })
    .eq("id", userId);
  if (error) throw new Error(`Could not downgrade: ${error.message}`);
  await logEvent(userId, "subscription_cancelled", { reason, immediate: true });
}

/** Stop renewing, but keep Pro until the paid period ends. */
export async function scheduleCancellation(userId: string): Promise<SubscriptionInfo> {
  const current = await getSubscription(userId);
  if (!current.isPaid) throw new Error("Only an active Pro subscription can be cancelled");

  const { error } = await getSupabaseAdmin()
    .from("users")
    .update({ cancel_at_period_end: true })
    .eq("id", userId);
  if (error) throw new Error(`Could not cancel: ${error.message}`);

  await logEvent(userId, "subscription_cancelled", { expires_at: current.expiresAt });
  return getSubscription(userId);
}

/** Undo a scheduled cancellation while the period is still active. */
export async function resumeSubscription(userId: string): Promise<SubscriptionInfo> {
  const current = await getSubscription(userId);
  if (!current.isPaid) throw new Error("There is no active subscription to resume");

  const { error } = await getSupabaseAdmin()
    .from("users")
    .update({ cancel_at_period_end: false })
    .eq("id", userId);
  if (error) throw new Error(`Could not resume: ${error.message}`);

  await logEvent(userId, "subscription_resumed", { expires_at: current.expiresAt });
  return getSubscription(userId);
}

export function getPlanLimits(plan: string = "free") {
  return planLimits(plan);
}

/**
 * Start of the user's current monthly usage period. Falls back to the epoch
 * when the column is missing (migration 00018 not applied yet), which keeps
 * the old lifetime-counting behaviour instead of blocking everyone.
 */
export async function getUsagePeriodStart(userId: string): Promise<string> {
  const { data, error } = await getSupabaseAdmin()
    .from("users")
    .select("usage_period_start")
    .eq("id", userId)
    .maybeSingle();
  if (error || !data?.usage_period_start) return new Date(0).toISOString();
  return data.usage_period_start as string;
}

export async function getUsage(userId: string): Promise<UsageInfo> {
  const [plan, periodStart] = await Promise.all([
    getUserPlan(userId),
    getUsagePeriodStart(userId),
  ]);
  const limits = planLimits(plan);

  const [{ count: channelCount }, { count: analysisCount }, { count: scriptCount }] =
    await Promise.all([
      getSupabaseAdmin().from("channels").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("created_at", periodStart),
      getSupabaseAdmin().from("saved_analyses").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("created_at", periodStart),
      getSupabaseAdmin().from("scripts").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("created_at", periodStart),
    ]);

  return {
    channels: channelCount ?? 0,
    channelsLimit: limits.channels,
    videos: analysisCount ?? 0,
    videosLimit: limits.videos,
    scripts: scriptCount ?? 0,
    scriptsLimit: limits.scripts,
  };
}

export async function checkChannelLimit(userId: string) {
  const usage = await getUsage(userId);
  return { allowed: usage.channels < usage.channelsLimit, usage };
}

export async function checkVideoLimit(userId: string) {
  const usage = await getUsage(userId);
  return { allowed: usage.videos < usage.videosLimit, usage };
}

export async function checkScriptLimit(userId: string) {
  const usage = await getUsage(userId);
  return { allowed: usage.scripts < usage.scriptsLimit, usage };
}

/**
 * Saved-script cap: how many scripts the user may keep in the library.
 * Counts every saved script (not just this period), because the library is a
 * standing collection rather than a monthly allowance.
 */
export async function checkSavedScriptLimit(userId: string) {
  const plan = await getUserPlan(userId);
  const cap = PLANS[plan].limits.savedScripts;
  if (!Number.isFinite(cap)) return { allowed: true, count: 0, cap };
  const { count } = await getSupabaseAdmin()
    .from("scripts")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId);
  return { allowed: (count ?? 0) < cap, count: count ?? 0, cap };
}

export function limitError(item: string, plan: string = "free") {
  const current = PLANS[normalizePlan(plan)];
  const up = nextPlan(plan);
  const upgrade = up
    ? ` Upgrade to ${PLANS[up].name} to create more.`
    : "";
  return {
    error: `${current.name} plan limit reached. You've used all available ${item} this month.${upgrade}`,
    code: "LIMIT_REACHED",
    upgrade_url: up ? `/pricing/pro?plan=${up}` : "/pricing",
  };
}

export { isPaidPlan, normalizePlan };
export type { PlanId };
