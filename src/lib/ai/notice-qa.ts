import "server-only";
import { isGeminiConfigured } from "@/lib/env";
import { generateGeminiJson } from "./gemini-client";
import { buildDemoNoticeQA } from "./demo-engine";
import type { Language, NoticeQAResponse } from "@/types";

export async function answerNoticeQuestion(input: {
  noticeText: string;
  noticeTitle?: string;
  question: string;
  language: Language;
}): Promise<NoticeQAResponse> {
  if (!isGeminiConfigured()) {
    return buildDemoNoticeQA(input.noticeText, input.question, input.language);
  }

  const langLabel = input.language === "te" ? "simple Telugu" : "simple English";

  const systemInstruction = `You answer a parent's question strictly using the provided school notice text.
GROUNDING RULES:
1. Use ONLY facts explicitly written in the notice text.
2. If the answer is NOT in the notice, set groundedInDocument to false, sourceExcerpt to null, and politely tell the parent that the notice does not mention it and advise contacting the school office.
3. Never invent dates, amounts, phone numbers, or rules.
4. Reply in ${langLabel}. Return strictly valid JSON.`;

  const prompt = `Notice title: ${input.noticeTitle || "School Notice"}

--- NOTICE TEXT ---
${input.noticeText}
--- END NOTICE TEXT ---

Parent's question: "${input.question}"

Return ONLY JSON:
{
  "answer": "clear, warm answer",
  "groundedInDocument": true | false,
  "sourceExcerpt": "short exact quote from the notice supporting the answer, or null",
  "spokenSummary": "1-2 short natural sentences to speak aloud"
}`;

  const result = await generateGeminiJson<{
    answer: string;
    groundedInDocument: boolean;
    sourceExcerpt: string | null;
    spokenSummary: string;
  }>({
    systemInstruction,
    prompt,
    temperature: 0.1,
  });

  if (!result?.answer) {
    return buildDemoNoticeQA(input.noticeText, input.question, input.language);
  }

  return {
    mode: "live",
    language: input.language,
    question: input.question,
    answer: result.answer,
    groundedInDocument: Boolean(result.groundedInDocument),
    sourceExcerpt: result.sourceExcerpt ?? null,
    spokenSummary: result.spokenSummary || result.answer,
  };
}
