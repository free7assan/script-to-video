import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient, createSupabaseAdminClient } from "@/lib/supabase/server";
import type { SaveScriptInput } from "@/types";
import { checkSavedScriptLimit, checkScriptLimit, getUserPlan, limitError } from "@/lib/subscription";
import { PLANS, nextPlan } from "@/lib/plans";
import { logEvent } from "@/lib/events";

export async function GET() {
  const supabase = await createSupabaseServerClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: scripts, error } = await supabase
    .from("scripts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(scripts ?? []);
}

export async function POST(request: NextRequest) {
  let body: SaveScriptInput;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.title && !body.description) {
    return NextResponse.json({ error: "title or description required" }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { allowed } = await checkScriptLimit(user.id);
  if (!allowed) {
    await logEvent(user.id, "limit_hit", { limit: "scripts" });
    return NextResponse.json(limitError("scripts", await getUserPlan(user.id)), { status: 403 });
  }

  // Library cap: how many scripts the account may keep saved.
  const saved = await checkSavedScriptLimit(user.id);
  if (!saved.allowed) {
    await logEvent(user.id, "limit_hit", { limit: "saved_scripts" });
    return NextResponse.json(
      {
        error: `You can keep ${saved.cap} saved script${saved.cap === 1 ? "" : "s"} on the ${PLANS[await getUserPlan(user.id)].name} plan. Delete one or upgrade to save more.`,
        code: "LIMIT_REACHED",
        upgrade_url: nextPlan(await getUserPlan(user.id)) ? `/pricing/pro?plan=${nextPlan(await getUserPlan(user.id))}` : "/pricing",
      },
      { status: 403 }
    );
  }

  const admin = await createSupabaseAdminClient();

  const { data, error } = await admin
    .from("scripts")
    .insert({
      user_id: user.id,
      channel_id: body.channel_id || null,
      title: body.title,
      description: body.description,
      duration_minutes: body.duration_minutes ?? 10,
      script_content: body.script_content,
      mode: body.mode || "full",
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await logEvent(user.id, "script_saved", { script_id: data.id, mode: body.mode || "full", duration_minutes: body.duration_minutes ?? 10 });
  return NextResponse.json(data, { status: 201 });
}
