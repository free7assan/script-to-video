import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SIGNUP_PLAN_COOKIE } from "@/lib/subscription";
import { isPlanId, type PlanId } from "@/lib/plans";

/**
 * Starts the Google sign-in flow. `?plan=pro` remembers the choice in a cookie
 * so the callback can send the user straight to checkout after signup.
 */
export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  const requested = request.nextUrl.searchParams.get("plan");
  const plan: PlanId = isPlanId(requested) ? requested : "free";

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${origin}/auth/callback`,
      queryParams: { prompt: "select_account" },
    },
  });

  if (error || !data.url) {
    return NextResponse.redirect(
      `${origin}/login?error=${encodeURIComponent(
        error?.message || "Google sign-in is not available right now"
      )}`
    );
  }

  const response = NextResponse.redirect(data.url);
  response.cookies.set(SIGNUP_PLAN_COOKIE, plan, {
    path: "/",
    maxAge: 60 * 30,
    sameSite: "lax",
    httpOnly: true,
  });
  return response;
}
