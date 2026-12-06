import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { applyOAuthSignupPlan, hasPendingProCheckout } from "@/lib/subscription";
import { logEvent } from "@/lib/events";

/**
 * Google sends the user back here with a one-time code. Exchange it for a
 * session, apply the plan they picked at signup, then route them: Pro signups
 * go straight to checkout, everyone else to the dashboard.
 */
export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  const code = request.nextUrl.searchParams.get("code");
  const oauthError = request.nextUrl.searchParams.get("error_description") || request.nextUrl.searchParams.get("error");

  if (oauthError) {
    return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(oauthError)}`);
  }
  if (!code) {
    return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent("Missing Google sign-in code")}`);
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);

  if (error || !data.user) {
    return NextResponse.redirect(
      `${origin}/login?error=${encodeURIComponent(error?.message || "Could not complete Google sign-in")}`
    );
  }

  const user = data.user;

  // Google is for customer accounts only. An admin account must not be able to
  // obtain a session through OAuth — sign it out and send it to the password form.
  const { data: admin } = await supabase
    .from("admins")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (admin) {
    await supabase.auth.signOut();
    return NextResponse.redirect(
      `${origin}/login?error=${encodeURIComponent(
        "Admin accounts must sign in with email and password."
      )}`
    );
  }

  // A brand-new Google account has no signup event yet.
  const isNew = !user.last_sign_in_at || user.last_sign_in_at === user.created_at;

  try {
    if (isNew) {
      const plan = await applyOAuthSignupPlan(user.id);
      await logEvent(user.id, "signup", { email: user.email, plan, provider: "google" });
    }
  } catch (e: any) {
    console.error("[auth/callback] plan setup failed:", e?.message || e);
  }

  let destination = "/dashboard";
  try {
    if (await hasPendingProCheckout(user.id)) destination = "/pricing/pro";
  } catch {
    // Keep the dashboard.
  }

  return NextResponse.redirect(`${origin}${destination}`);
}
