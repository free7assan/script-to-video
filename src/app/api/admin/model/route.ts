import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getAiModelStatus, setAiModel } from "@/lib/settings";

export const PRESET_MODELS = [
  { value: "auto", label: "Auto — Try all providers (recommended)" },
  { value: "zen:big-pickle", label: "OpenCode Zen — Big Pickle" },
  { value: "gemini:gemini-2.0-flash", label: "Google Gemini 2.0 Flash" },
  { value: "openrouter:openrouter/auto", label: "OpenRouter Auto" },
  { value: "openrouter:google/gemma-4-31b-it:free", label: "OpenRouter — Gemma 4 31B (free)" },
  { value: "openrouter:meta-llama/llama-3.3-70b-instruct:free", label: "OpenRouter — Llama 3.3 70B (free)" },
  { value: "openrouter:qwen/qwen3-coder:free", label: "OpenRouter — Qwen 3 Coder (free)" },
  { value: "apinex:apinex-1", label: "APInex AI — Apinex 1" },
  { value: "local:qwen3.5:4b", label: "Local — Qwen 3.5 4B (Ollama)" },
] as const;

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  const { value: current, tableMissing } = await getAiModelStatus();

  return NextResponse.json({
    current,
    presets: PRESET_MODELS,
    needsSetup: tableMissing,
    setupError: tableMissing
      ? "Table 'app_settings' is missing. Run supabase/migrations/00013_app_settings.sql in the Supabase SQL editor."
      : null,
  });
}

export async function POST(request: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;

  let body: { model?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { model } = body;
  if (!model || typeof model !== "string" || model.length > 200) {
    return NextResponse.json({ error: "A valid model string is required" }, { status: 400 });
  }

  const saved = await setAiModel(model);
  if (!saved.ok) {
    if (saved.reason === "missing_table") {
      return NextResponse.json(
        {
          error:
            "Table 'app_settings' is missing. Run supabase/migrations/00013_app_settings.sql in the Supabase SQL editor.",
          needsSetup: true,
        },
        { status: 500 }
      );
    }
    return NextResponse.json({ error: `Failed to save model setting: ${saved.message}` }, { status: 500 });
  }

  return NextResponse.json({ current: model });
}
