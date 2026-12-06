import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { logEvent } from "@/lib/events";
import { applySignupPlan } from "@/lib/subscription";
import { isPlanId, type PlanId } from "@/lib/plans";

const MIN_PASSWORD_LENGTH = 8;

export async function POST(request: NextRequest) {
  let body: { email?: unknown; password?: unknown; plan?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { email, password } = body;
  const plan: PlanId = isPlanId(body.plan) ? body.plan : "free";
  if (typeof email !== "string" || !email.includes("@")) {
    return NextResponse.json({ error: "A valid email is required" }, { status: 400 });
  }
  if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
    return NextResponse.json(
      { error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters` },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();
  const { data: signUp, error } = await supabase.auth.signUp({ email, password });

  if (error) {
    console.error("[auth/signup] signUp failed:", error.message, (error as { code?: string }).code);
    const code = (error as { code?: string }).code ?? "";
    const message = error.message ?? "";

    // Supabase's built-in email sender is rate limited (default: a few per hour).
    if (code === "over_email_send_rate_limit" || /rate limit/i.test(message)) {
      return NextResponse.json(
        {
          error:
            "Too many signups right now — the confirmation email could not be sent. Please try again in a few minutes.",
          code: "EMAIL_RATE_LIMIT",
        },
        { status: 429 }
      );
    }

    if (code === "user_already_exists" || /already registered/i.test(message)) {
      return NextResponse.json(
        { error: "An account with this email already exists. Try signing in.", code: "USER_EXISTS" },
        { status: 409 }
      );
    }

    if (code === "signup_disabled") {
      return NextResponse.json(
        { error: "Signups are currently disabled. Please contact support.", code: "SIGNUP_DISABLED" },
        { status: 403 }
      );
    }

    if (code === "weak_password" || /password/i.test(message)) {
      return NextResponse.json(
        { error: message || `Password must be at least ${MIN_PASSWORD_LENGTH} characters`, code: "WEAK_PASSWORD" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: `Could not create the account: ${message || "unknown error"}`, code: code || "SIGNUP_FAILED" },
      { status: 400 }
    );
  }

  const userId = signUp?.user?.id;
  if (userId) {
    // Free is granted right away; Pro stays pending until a payment is confirmed.
    try {
      await applySignupPlan(userId, plan);
    } catch (e: any) {
      console.error("[auth/signup] plan setup failed:", e?.message || e);
    }
  }

  await logEvent(userId, "signup", { email, plan });
  return NextResponse.json({ ok: true, plan });
}
