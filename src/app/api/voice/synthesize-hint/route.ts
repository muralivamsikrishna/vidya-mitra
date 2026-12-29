import { NextResponse } from "next/server";
import { z } from "zod";

const voiceHintSchema = z.object({
  text: z.string().min(1).max(3000),
  language: z.enum(["en", "te"]).default("en"),
});

/**
 * Strips markdown symbols and prepares clean natural phrasing for browser SpeechSynthesis.
 * Does not claim server-side audio synthesis; synthesis executes on client Web SpeechSynthesis API.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = voiceHintSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid voice text." }, { status: 400 });
    }

    const cleanText = parsed.data.text
      .replace(/[#*_`>]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 600);

    return NextResponse.json({
      spokenText: cleanText,
      locale: parsed.data.language === "te" ? "te-IN" : "en-IN",
      engine: "browser-speech-synthesis",
    });
  } catch {
    return NextResponse.json({ error: "Failed to prepare speech text." }, { status: 400 });
  }
}
