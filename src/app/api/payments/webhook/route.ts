import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/client";
import {
  extractOrderId,
  getYouCanPayConfig,
  verifyWebhookSignature,
  type WebhookEvent,
} from "@/lib/youcanpay";
import { markPaymentPaid, downgradeToFree } from "@/lib/subscription";
import { logEvent } from "@/lib/events";

/**
 * YouCanPay webhook. The plan is activated only from here, never from the
 * browser, so a client cannot grant itself Pro.
 */
export async function POST(request: NextRequest) {
  const config = getYouCanPayConfig();
  if (!config) {
    return NextResponse.json({ error: "Payments not configured" }, { status: 503 });
  }

  const rawBody = await request.text();
  const signature = request.headers.get("x-youcanpay-signature");

  if (!verifyWebhookSignature(rawBody, signature, config.privateKey)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: WebhookEvent;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const orderId = extractOrderId(event);
  if (!orderId) {
    return NextResponse.json({ error: "Missing order id" }, { status: 400 });
  }

  const admin = getSupabaseAdmin();
  const { data: payment } = await admin
    .from("payments")
    .select("id, user_id, status, plan, amount, currency")
    .eq("order_id", orderId)
    .maybeSingle();

  if (!payment) {
    // Acknowledge unknown orders so YouCanPay stops retrying.
    return NextResponse.json({ ok: true, ignored: "unknown order" });
  }

  const eventName = event.event_name ?? "";

  if (eventName === "transaction.paid") {
    if (payment.status === "paid") {
      return NextResponse.json({ ok: true, already: true });
    }

    // Single lifecycle entry point: extends an active period, otherwise starts one.
    try {
      const result = await markPaymentPaid(orderId, {
        transactionId: event.payload?.transaction?.id ?? null,
        metadata: event.payload ?? {},
      });
      return NextResponse.json({ ok: true, period_end: result?.periodEnd ?? null });
    } catch (e: any) {
      return NextResponse.json({ error: e?.message || "Plan activation failed" }, { status: 500 });
    }
  }

  if (eventName === "transaction.failed" || eventName === "transaction.refunded") {
    const status = eventName === "transaction.failed" ? "failed" : "refunded";
    await admin.from("payments").update({ status }).eq("order_id", orderId);

    if (status === "refunded") {
      await downgradeToFree(payment.user_id, "refund");
    }
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: true, ignored: eventName });
}
