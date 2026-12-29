import { NextResponse } from "next/server";
import { getGeminiModel, isGeminiConfigured, isSupabaseConfigured } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function GET() {
  const geminiConfigured = isGeminiConfigured();
  const supabaseConfigured = isSupabaseConfigured();

  return NextResponse.json({
    geminiConfigured,
    supabaseConfigured,
    modelName: geminiConfigured ? getGeminiModel() : "demo-engine",
    modeLabel: geminiConfigured
      ? "Live Gemini AI Connected"
      : "Demonstration Mode (No API key configured)",
  });
}
