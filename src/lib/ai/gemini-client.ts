import "server-only";
import { GoogleGenAI } from "@google/genai";
import { getGeminiApiKey, getGeminiModel } from "@/lib/env";
import { safeJsonParse } from "@/lib/utils";

let cachedClient: GoogleGenAI | null = null;
let cachedKey: string | null = null;

function getClient(): GoogleGenAI | null {
  const apiKey = getGeminiApiKey();
  if (!apiKey) return null;
  if (!cachedClient || cachedKey !== apiKey) {
    cachedClient = new GoogleGenAI({ apiKey });
    cachedKey = apiKey;
  }
  return cachedClient;
}

function isTransientError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? "");
  return (
    msg.includes("503") ||
    msg.includes("429") ||
    msg.includes("UNAVAILABLE") ||
    msg.includes("RESOURCE_EXHAUSTED") ||
    msg.includes("ECONNRESET") ||
    msg.includes("fetch failed")
  );
}

async function sleep(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export async function generateGeminiJson<T>(options: {
  systemInstruction: string;
  prompt: string;
  temperature?: number;
}): Promise<T | null> {
  const ai = getClient();
  if (!ai) return null;

  const model = getGeminiModel();
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: options.prompt,
        config: {
          systemInstruction: options.systemInstruction,
          temperature: options.temperature ?? 0.3,
          responseMimeType: "application/json",
        },
      });
      const text = response.text;
      if (!text) return null;
      return safeJsonParse<T>(text);
    } catch (err) {
      if (attempt < maxAttempts && isTransientError(err)) {
        await sleep(500 * attempt);
        continue;
      }
      console.error("[Vidya Mitra][Gemini JSON Error]", err instanceof Error ? err.message : err);
      return null;
    }
  }
  return null;
}

export async function extractTextFromImageWithGemini(options: {
  base64Data: string;
  mimeType: string;
}): Promise<string | null> {
  const ai = getClient();
  if (!ai) return null;

  const model = getGeminiModel();
  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          inlineData: {
            mimeType: options.mimeType,
            data: options.base64Data,
          },
        },
        {
          text: "Extract ALL visible text from this school notice/circular image faithfully, preserving dates, numbers, headings, and lists. Do NOT summarize or invent any text. Output plain text only.",
        },
      ],
    });
    return response.text?.trim() || null;
  } catch (err) {
    console.error("[Vidya Mitra][Gemini OCR Error]", err instanceof Error ? err.message : err);
    return null;
  }
}

export async function transcribeAudioWithGemini(options: {
  base64Data: string;
  mimeType: string;
  language: "en" | "te";
}): Promise<string | null> {
  const ai = getClient();
  if (!ai) return null;

  const model = getGeminiModel();
  const cleanMimeType = options.mimeType.split(";")[0].trim() || "audio/webm";
  const langPrompt =
    options.language === "te"
      ? "Transcribe the spoken audio accurately. The speaker is speaking in Telugu (or a mix of Telugu and English academic terms). Output ONLY the exact transcribed text in Telugu script (and English terms/numbers where spoken), with no commentary, no timestamps, and no quotes. If there is no intelligible speech, output an empty string."
      : "Transcribe the spoken audio accurately in English (Indian English / academic context). Output ONLY the exact transcribed text with no commentary, no timestamps, and no quotes. If there is no intelligible speech, output an empty string.";

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          inlineData: {
            mimeType: cleanMimeType,
            data: options.base64Data,
          },
        },
        {
          text: langPrompt,
        },
      ],
      config: {
        temperature: 0.1,
      },
    });
    return response.text?.trim() ?? "";
  } catch (err) {
    console.error("[Vidya Mitra][Gemini Audio Error]", err instanceof Error ? err.message : err);
    return null;
  }
}
