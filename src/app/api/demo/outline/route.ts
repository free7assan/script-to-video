import { NextRequest, NextResponse } from "next/server";
import { callLLM } from "@/lib/analysis/llm";
import { STANDARD_HEADINGS_PROMPT } from "@/lib/analysis/script-prompt";
import { rateLimit } from "@/lib/rateLimit";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_IP = 5;
const MIN_TOPIC = 3;
const MAX_TOPIC = 160;

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

/**
 * Public demo used by the landing page hero: topic in, section outline out.
 * No account, no persistence — rate limited per IP so it cannot be farmed.
 */
export async function POST(request: NextRequest) {
  let body: { topic?: unknown; duration_minutes?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  if (topic.length < MIN_TOPIC) {
    return NextResponse.json({ error: "Describe your video in a few words." }, { status: 400 });
  }
  if (topic.length > MAX_TOPIC) {
    return NextResponse.json({ error: "Keep the topic under 160 characters." }, { status: 400 });
  }

  const duration = Math.min(Math.max(Number(body.duration_minutes) || 10, 5), 20);

  if (!rateLimit(`demo:outline:${getClientIp(request)}`, MAX_PER_IP, WINDOW_MS)) {
    return NextResponse.json(
      { error: "You've tried the demo a few times. Create a free account to keep going." },
      { status: 429 }
    );
  }

  try {
    const result = (await callLLM(
      STANDARD_HEADINGS_PROMPT,
      `Video description: ${topic}\n\nTarget duration: ${duration} minutes\n\nSuggest section headings for this video script following the inverted narrative format. The total should fit within ${duration} minutes.`
    )) as { headings?: { heading?: unknown; estimated_duration_seconds?: unknown }[] } | null;

    const headings = (result?.headings ?? [])
      .filter((h) => typeof h?.heading === "string" && h.heading.trim())
      .slice(0, 12)
      .map((h) => ({
        heading: String(h.heading).trim(),
        estimated_duration_seconds: Number(h.estimated_duration_seconds) || 0,
      }));

    if (headings.length === 0) {
      return NextResponse.json(
        { error: "Could not build an outline this time. Try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ headings, duration_minutes: duration });
  } catch (e: any) {
    console.error("[demo/outline]", e?.message || e);
    return NextResponse.json(
      { error: "Could not build an outline this time. Try again." },
      { status: 502 }
    );
  }
}
