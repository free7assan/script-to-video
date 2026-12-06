import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseAdmin } from "@/lib/supabase/client";
import { getYouCanPayConfig, tokenizePayment } from "@/lib/youcanpay";
import { PLANS, isPaidPlan, isPlanId, normalizePlan, type PlanId } from "@/lib/plans";
import { logEvent } from "@/lib/events";

export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const requested: PlanId = isPlanId(body?.plan) ? body.plan : "pro";
  const plan = PLANS[requested];
  if (plan.amount <= 0) {
    return NextResponse.json({ error: "That plan is not billable", code: "NOT_BILLABLE" }, { status: 400 });
  }

  const config = getYouCanPayConfig();
  if (!config) {
    return NextResponse.json(
      {
        error:
          "Payments are not configured. Set YOUCANPAY_PUBLIC_KEY and YOUCANPAY_PRIVATE_KEY.",
        code: "PAYMENTS_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const admin = getSupabaseAdmin();

  // Already on a paid plan: nothing to buy.
  const { data: profile, error: profileError } = await admin
    .from("users")
    .select("plan, plan_expires_at")
    .eq("id", user.id)
    .maybeSingle();
  const expiresAt = (profile as { plan_expires_at?: string | null } | null)?.plan_expires_at;
  const stillActive = expiresAt ? Date.parse(expiresAt) > Date.now() : false;
  const currentPlan = normalizePlan(profile?.plan as string | null | undefined);
  if (!profileError && isPaidPlan(currentPlan) && stillActive && currentPlan === plan.id) {
    return NextResponse.json(
      { error: "You already have an active paid plan", code: "ALREADY_PAID", plan: currentPlan, expires_at: expiresAt },
      { status: 409 }
    );
  }
  const renewal = !profileError && isPaidPlan(currentPlan) && !stillActive;

  const orderId = `${plan.id}_${user.id.slice(0, 8)}_${Date.now()}`;
  const origin = request.nextUrl.origin;

  const { error: insertError } = await admin.from("payments").insert({
    user_id: user.id,
    order_id: orderId,
    plan: plan.id,
    amount: plan.amount,
    currency: plan.currency,
    status: "pending",
    sandbox: config.sandbox,
    renewal,
  });
  if (insertError) {
    const missing = insertError.code === "42P01" || insertError.code === "PGRST205";
    return NextResponse.json(
      {
        error: missing
          ? "Table 'payments' is missing. Run supabase/migrations/00016_youcanpay.sql."
          : `Could not create the payment: ${insertError.message}`,
        needsSetup: missing,
      },
      { status: 500 }
    );
  }

  try {
    const result = await tokenizePayment(config, {
      orderId,
      amount: plan.amount,
      currency: plan.currency,
      successUrl: `${origin}/pricing/success?order=${encodeURIComponent(orderId)}`,
      errorUrl: `${origin}/pricing?payment=failed`,
      customer: { email: user.email ?? undefined },
      metadata: { order_id: orderId, user_id: user.id, plan: plan.id },
    });

    await admin
      .from("payments")
      .update({ transaction_id: result.transactionId || null })
      .eq("order_id", orderId);

    await logEvent(user.id, "page_view", { checkout: plan.id, order_id: orderId }, "/pricing");

    return NextResponse.json({
      orderId,
      token: result.token,
      publicKey: config.publicKey,
      sandbox: result.sandbox,
      amount: plan.amount,
      currency: plan.currency,
      interval: plan.interval,
      periodDays: plan.periodDays,
      renewal,
    });
  } catch (e: any) {
    await admin.from("payments").update({ status: "failed" }).eq("order_id", orderId);
    return NextResponse.json(
      { error: e?.message || "Could not start the payment" },
      { status: 502 }
    );
  }
}
