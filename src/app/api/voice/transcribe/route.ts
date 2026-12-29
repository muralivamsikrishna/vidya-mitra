import { NextResponse } from "next/server";
import { transcribeAudioWithGemini } from "@/lib/ai/gemini-client";
import { isGeminiConfigured } from "@/lib/env";
import { languageSchema } from "@/lib/validations/schemas";

const MAX_AUDIO_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_AUDIO_MIME_TYPES = new Set([
  "audio/webm",
  "audio/ogg",
  "audio/mp4",
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/aac",
  "audio/flac",
  "video/webm",
]);

export async function POST(req: Request) {
  try {
    if (!isGeminiConfigured()) {
      return NextResponse.json(
        {
          error:
            "Server voice transcription requires GEMINI_API_KEY. Please configure it in .env.local or type your question.",
          code: "GEMINI_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    const formData = await req.formData();
    const audioEntry = formData.get("audio");
    const rawLang = formData.get("language");

    const parsedLang = languageSchema.safeParse(
      typeof rawLang === "string" ? rawLang : "en"
    );
    const language = parsedLang.success ? parsedLang.data : "en";

    if (!audioEntry || !(audioEntry instanceof Blob)) {
      return NextResponse.json(
        { error: "No audio recording was received." },
        { status: 400 }
      );
    }

    if (audioEntry.size === 0) {
      return NextResponse.json(
        { error: "Recorded audio is empty. Please speak and try again." },
        { status: 400 }
      );
    }

    if (audioEntry.size > MAX_AUDIO_BYTES) {
      return NextResponse.json(
        { error: "Audio recording is too large (maximum 10 MB)." },
        { status: 400 }
      );
    }

    const rawMime = (audioEntry.type || "audio/webm").split(";")[0].trim().toLowerCase();
    const normalizedMime = rawMime === "video/webm" ? "audio/webm" : rawMime;

    if (!ALLOWED_AUDIO_MIME_TYPES.has(rawMime)) {
      return NextResponse.json(
        { error: `Unsupported audio format: ${rawMime}` },
        { status: 400 }
      );
    }

    const arrayBuffer = await audioEntry.arrayBuffer();
    const base64Data = Buffer.from(arrayBuffer).toString("base64");

    const transcript = await transcribeAudioWithGemini({
      base64Data,
      mimeType: normalizedMime,
      language,
    });

    if (transcript === null) {
      return NextResponse.json(
        { error: "Could not transcribe audio right now. Please try again or type your message." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      transcript: transcript.trim(),
      language,
      engine: "gemini-audio",
    });
  } catch (err) {
    console.error("[Vidya Mitra][Voice Transcribe Error]", err instanceof Error ? err.message : err);
    return NextResponse.json(
      { error: "Failed to process audio recording." },
      { status: 500 }
    );
  }
}
