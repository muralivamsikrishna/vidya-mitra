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

export async function generateGeminiJson<T>(options: {
  systemInstruction: string;
  prompt: string;
  temperature?: number;
}): Promise<T | null> {
  const ai = getClient();
  if (!ai) return null;

  const model = getGeminiModel();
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
    console.error("[Vidya Mitra][Gemini JSON Error]", err instanceof Error ? err.message : err);
    return null;
  }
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
