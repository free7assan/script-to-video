import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseAdmin } from "@/lib/supabase/client";
import { getYouCanPayConfig } from "@/lib/youcanpay";
import { markPaymentPaid } from "@/lib/subscription";

/**
 * Called by the checkout page right after yp.js reports a successful card
 * confirmation. The gateway's webhook is authoritative in production, but it
 * cannot reach a local/dev origin, so this keeps the account in sync.
 *
 * Safety: the caller must be signed in and must own the order, and the order
 * must be a pending payment created by our own create endpoint.
 */
export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!getYouCanPayConfig()) {
    return NextResponse.json({ error: "Payments not configured" }, { status: 503 });
  }

  let orderId: string | null = null;
  try {
    const body = await request.json();
    orderId = typeof body?.orderId === "string" ? body.orderId : null;
  } catch {
    orderId = null;
  }
  if (!orderId) return NextResponse.json({ error: "orderId is required" }, { status: 400 });

  const admin = getSupabaseAdmin();
  const { data: payment, error } = await admin
    .from("payments")
    .select("order_id, user_id, status")
    .eq("order_id", orderId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!payment) return NextResponse.json({ error: "Payment not found" }, { status: 404 });

  try {
    const result = await markPaymentPaid(orderId, { metadata: { confirmed_by: "client" } });
    if (!result) return NextResponse.json({ error: "Payment not found" }, { status: 404 });
    return NextResponse.json({
      ok: true,
      plan: result.plan,
      period_end: result.periodEnd,
      already_paid: result.alreadyPaid,
    });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Could not activate the plan" }, { status: 500 });
  }
}
