import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { logEvent } from "@/lib/events";

export async function POST(request: NextRequest) {
  let body: { email?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { email, password } = body;
  if (
    typeof email !== "string" ||
    !email.includes("@") ||
    typeof password !== "string" ||
    password.length === 0
  ) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();

  // A stale/partial session cookie makes signInWithPassword fail with a generic
  // error even when the credentials are correct. Clear it first so the password
  // sign-in always starts from a clean slate.
  await supabase.auth.signOut().catch(() => {});

  const { data: signIn, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    // Preserve the unconfirmed-email signal the login UI relies on, but avoid
    // leaking any other Supabase/DB internals to the client.
    console.error("[login] signInWithPassword failed:", (error as any)?.code, (error as any)?.message, (error as any)?.status);
    await logEvent(null, "login_failed", { email, reason: (error as { code?: string }).code ?? "invalid_credentials" });
    if ((error as { code?: string }).code === "email_not_confirmed") {
      return NextResponse.json(
        { error: "Email not confirmed", code: "email_not_confirmed" },
        { status: 401 }
      );
    }
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  await logEvent(signIn?.user?.id, "login", { email });

  // Google is for customer accounts only. Admins must use the password form.
  const userId = signIn?.user?.id;
  if (userId) {
    const { data: admin } = await supabase
      .from("admins")
      .select("id")
      .eq("id", userId)
      .maybeSingle();
    if (admin) {
      await supabase.auth.signOut();
      return NextResponse.json(
        { error: "Admin accounts must sign in with email and password." },
        { status: 403 }
      );
    }
  }

  return NextResponse.json({ ok: true });
}
