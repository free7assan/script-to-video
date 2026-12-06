import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { hasPendingProCheckout } from "@/lib/subscription";

/**
 * Where to send a user right after they sign in. Someone who signed up for Pro
 * but has not paid is sent straight to checkout instead of the dashboard.
 */
export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ redirect: "/login" });
  }

  try {
    const pending = await hasPendingProCheckout(user.id);
    if (pending) {
      return NextResponse.json({
        redirect: `/pricing/pro?plan=${encodeURIComponent(pending)}`,
        pendingCheckout: true,
      });
    }
  } catch {
    // Fall through to the dashboard.
  }

  return NextResponse.json({ redirect: "/dashboard" });
}
