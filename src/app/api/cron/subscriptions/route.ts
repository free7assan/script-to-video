import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/client";

/**
 * Daily subscription maintenance. Downgrades users whose Pro period ended.
 * Call from a scheduler (Vercel Cron, GitHub Actions, cron-job.org) with
 * `Authorization: Bearer $CRON_SECRET`.
 */
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const auth = request.headers.get("authorization");
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = getSupabaseAdmin();
  const now = new Date().toISOString();

  const { data: lapsed, error } = await admin
    .from("users")
    .select("id")
    .eq("plan", "pro")
    .not("plan_expires_at", "is", null)
    .lt("plan_expires_at", now);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const ids = (lapsed ?? []).map((u) => u.id);
  if (ids.length > 0) {
    const { error: updateError } = await admin
      .from("users")
      .update({ plan: "free" })
      .in("id", ids);
    if (updateError) {
      return NextResponse.json({ error: updateError.message }, { status: 500 });
    }
  }

  return NextResponse.json({ ok: true, expired: ids.length, checked_at: now });
}
