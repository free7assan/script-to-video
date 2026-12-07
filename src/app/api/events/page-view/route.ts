import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { logEvent } from "@/lib/events";

/**
 * Records a page visit for the signed-in user. Called by PageViewTracker on
 * every client-side route change. Anonymous visits are ignored (no user_id),
 * so this only measures activity inside the app.
 */
export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ ok: false }, { status: 204 });

  let body: { path?: string; referrer?: string } = {};
  try {
    body = await request.json();
  } catch {
    // ignore malformed bodies
  }

  const path = typeof body.path === "string" ? body.path.slice(0, 300) : null;
  if (!path || !path.startsWith("/")) {
    return NextResponse.json({ error: "path is required" }, { status: 400 });
  }

  await logEvent(
    user.id,
    "page_view",
    { referrer: typeof body.referrer === "string" ? body.referrer.slice(0, 300) : null },
    path
  );

  return NextResponse.json({ ok: true });
}
