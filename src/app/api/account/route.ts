import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseAdmin } from "@/lib/supabase/client";
import { logEvent } from "@/lib/events";

const CONFIRM_WORD = "DELETE";

/**
 * DELETE /api/account
 * Body: { password?: string, confirm: "DELETE" }
 *
 * Permanently deletes the signed-in user. Requires the account password when
 * one is set (Google-only accounts have none, so the typed confirmation is the
 * guard). Deleting the auth user cascades to `users` and every owned row.
 */
export async function DELETE(request: NextRequest) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  let body: { password?: unknown; confirm?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (body.confirm !== CONFIRM_WORD) {
    return NextResponse.json(
      { error: `Type ${CONFIRM_WORD} to confirm account deletion` },
      { status: 400 }
    );
  }

  const { data: admin } = await supabase
    .from("admins")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();
  if (admin) {
    return NextResponse.json(
      { error: "Admin accounts cannot be deleted from the app." },
      { status: 403 }
    );
  }

  // Password accounts must prove ownership before a destructive action.
  const hasPassword = (user.identities ?? []).some((i) => i.provider === "email");
  if (hasPassword) {
    if (typeof body.password !== "string" || body.password.length === 0) {
      return NextResponse.json({ error: "Password is required" }, { status: 400 });
    }
    if (!user.email) {
      return NextResponse.json({ error: "Account has no email on file" }, { status: 400 });
    }
    const { error: verifyError } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: body.password,
    });
    if (verifyError) {
      return NextResponse.json({ error: "Password is incorrect" }, { status: 400 });
    }
  }

  // Log before the row disappears — the event keeps the audit trail.
  await logEvent(user.id, "account_deleted", { email: user.email });

  const { error } = await getSupabaseAdmin().auth.admin.deleteUser(user.id);
  if (error) {
    return NextResponse.json(
      { error: `Could not delete the account: ${error.message}` },
      { status: 500 }
    );
  }

  await supabase.auth.signOut();
  return NextResponse.json({ ok: true });
}
