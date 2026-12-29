import "server-only";
import { isGeminiConfigured } from "@/lib/env";
import { generateGeminiJson } from "./gemini-client";
import { buildDemoNoticeSummary } from "./demo-engine";
import { normalizeActionChecklist } from "./action-items";
import type { Language, NoticeDateItem, NoticeSummaryPayload } from "@/types";

export async function summarizeSchoolNotice(input: {
  extractedText: string;
  language: Language;
  title?: string;
}): Promise<NoticeSummaryPayload> {
  if (!isGeminiConfigured()) {
    return buildDemoNoticeSummary(input.extractedText, input.language);
  }

  const langLabel =
    input.language === "te"
      ? "simple, warm, easy-to-read Telugu (suitable for parents with limited digital literacy)"
      : "simple, clear, jargon-free English (suitable for parents with limited digital literacy)";

  const systemInstruction = `You are Vidya Mitra's Parent-School Communication Bridge.
Explain school circulars and notices strictly from the provided document text.
CRITICAL GROUNDING RULES:
1. NEVER invent dates, fees, phone numbers, document names, or instructions that are NOT in the text.
2. If important details (e.g., exam fee, timetable, contact phone) are missing from the notice, explicitly list them in "missingInfoNote".
3. Extract exact dates and clearly flag deadlines (isDeadline: true).
4. Convert actions into a simple step-by-step checklist.
5. Output language: ${langLabel}.
6. Return strictly valid JSON.`;

  const prompt = `Notice title (if known): ${input.title || "School Notice"}

--- NOTICE TEXT START ---
${input.extractedText}
--- NOTICE TEXT END ---

Return ONLY JSON:
{
  "whatItSays": "2-3 plain-language sentences",
  "importantInfo": ["fact 1", "fact 2"],
  "whatToDo": ["clear action 1", "clear action 2"],
  "importantDates": [{ "label": "string", "date": "string", "isDeadline": true | false }],
  "requiredDocuments": ["doc 1", "doc 2"],
  "actionChecklist": [{ "id": "chk-1", "task": "string", "completed": false, "priority": "high" | "medium" | "low", "dueBy": "optional date string" }],
  "missingInfoNote": "string or null if nothing notable is missing",
  "spokenSummary": "2-3 short natural sentences to read aloud to a parent"
}`;

  const result = await generateGeminiJson<{
    whatItSays: string;
    importantInfo: string[];
    whatToDo: string[];
    importantDates: NoticeDateItem[];
    requiredDocuments: string[];
    actionChecklist: Array<{ id?: string; task: string; priority?: "high" | "medium" | "low"; dueBy?: string }>;
    missingInfoNote?: string | null;
    spokenSummary: string;
  }>({
    systemInstruction,
    prompt,
    temperature: 0.15,
  });

  if (!result?.whatItSays) {
    return buildDemoNoticeSummary(input.extractedText, input.language);
  }

  return {
    mode: "live",
    language: input.language,
    whatItSays: result.whatItSays,
    importantInfo: Array.isArray(result.importantInfo) ? result.importantInfo : [],
    whatToDo: Array.isArray(result.whatToDo) ? result.whatToDo : [],
    importantDates: Array.isArray(result.importantDates) ? result.importantDates : [],
    requiredDocuments: Array.isArray(result.requiredDocuments) ? result.requiredDocuments : [],
    actionChecklist: normalizeActionChecklist(result.actionChecklist ?? []),
    missingInfoNote: result.missingInfoNote ?? null,
    spokenSummary: result.spokenSummary || result.whatItSays,
  };
}
