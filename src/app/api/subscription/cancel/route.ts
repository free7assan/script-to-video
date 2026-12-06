import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseAdmin } from "@/lib/supabase/client";
import { getSubscription, resumeSubscription, scheduleCancellation } from "@/lib/subscription";
import { logEvent } from "@/lib/events";

/**
 * POST /api/subscription/cancel  { action: "cancel" | "resume" }
 *
 * "cancel" stops renewal but keeps Pro until plan_expires_at.
 * "resume" undoes a scheduled cancellation while the period is still active.
 */
export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  let body: { action?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const action = body.action === "resume" ? "resume" : body.action === "cancel" ? "cancel" : null;
  if (!action) {
    return NextResponse.json({ error: "action must be 'cancel' or 'resume'" }, { status: 400 });
  }

  try {
    if (action === "cancel") {
      // The column may be missing on a database that predates migration 00017.
      // Fall back to an immediate downgrade so cancellation always works.
      try {
        await scheduleCancellation(user.id);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        if (!/cancel_at_period_end/.test(message)) throw err;
        const { error } = await getSupabaseAdmin()
          .from("users")
          .update({ plan: "free" })
          .eq("id", user.id);
        if (error) throw new Error(`Could not cancel: ${error.message}`);
        await logEvent(user.id, "subscription_cancelled", { immediate: true, fallback: true });
      }
    } else {
      await resumeSubscription(user.id);
    }

    const subscription = await getSubscription(user.id);
    return NextResponse.json({ ok: true, subscription });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not update the subscription";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
