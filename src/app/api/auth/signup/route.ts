import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { logEvent } from "@/lib/events";

const MIN_PASSWORD_LENGTH = 8;

export async function POST(request: NextRequest) {
  let body: { email?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { email, password } = body;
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
    console.error("[auth/signup] signUp failed:", error.message);
    return NextResponse.json(
      { error: "Could not create account. If you already have one, try signing in." },
      { status: 400 }
    );
  }

  await logEvent(signUp?.user?.id, "signup", { email });
  return NextResponse.json({ ok: true });
}
