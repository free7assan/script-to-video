import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/client";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { runAnalysisPipeline } from "@/lib/analysis/pipeline";
import { checkChannelLimit, getUserPlan, limitError } from "@/lib/subscription";
import { logEvent } from "@/lib/events";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const { data: channel } = await getSupabaseAdmin()
    .from("channels")
    .select("*")
    .eq("id", id)
    .single();

  if (!channel) {
    return NextResponse.json({ error: "Channel not found" }, { status: 404 });
  }

  if (channel.user_id && channel.user_id !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  {
    const { allowed } = await checkChannelLimit(user.id);
    if (!allowed) {
      await logEvent(user.id, "limit_hit", { limit: "channels" });
      return NextResponse.json(limitError("analyses", await getUserPlan(user.id)), { status: 403 });
    }
  }

  let videoLimit = 10;
  let mode: "full" | "continue" = "full";
  try {
    const body = await request.json();
    if (body.video_count) videoLimit = Math.min(Math.max(body.video_count, 1), 100);
    if (body.mode === "continue" || body.mode === "full") mode = body.mode;
  } catch {}

  await getSupabaseAdmin()
    .from("channels")
    .update({ status: "fetching", error_message: null })
    .eq("id", id);

  await logEvent(user.id, "analysis_started", { channel_id: id, mode, video_limit: videoLimit });
  runAnalysisPipeline(id, videoLimit, { mode }).catch(console.error);

  return NextResponse.json({ message: "Analysis started", video_limit: videoLimit, mode });
}
