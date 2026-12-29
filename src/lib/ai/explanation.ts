import "server-only";
import { generateGeminiJson } from "./gemini-client";
import type { Language } from "@/types";

export interface ConceptLesson {
  title: string;
  simpleExplanation: string;
  analogy: string;
  keyTakeaway: string;
}

export async function generateConceptExplanation(input: {
  concept: string;
  originalQuestion: string;
  studentAnswer: string;
  language: Language;
}): Promise<ConceptLesson> {
  const langLabel = input.language === "te" ? "Telugu" : "English";

  const result = await generateGeminiJson<ConceptLesson>({
    systemInstruction: `You are a warm, crystal-clear school teacher explaining a missing prerequisite concept in ${langLabel}. Use everyday examples relatable to students in Andhra Pradesh. Return ONLY valid JSON.`,
    prompt: `Missing prerequisite concept: "${input.concept}"
Student's original question: "${input.originalQuestion}"
Student's answer that revealed the gap: "${input.studentAnswer}"

Return ONLY JSON:
{
  "title": "short catchy lesson title",
  "simpleExplanation": "3-4 easy sentences",
  "analogy": "1 relatable everyday analogy",
  "keyTakeaway": "1 memorable rule or sentence"
}`,
    temperature: 0.4,
  });

  if (result?.title && result?.simpleExplanation) {
    return result;
  }

  return {
    title:
      input.language === "te"
        ? `పునాది భావన: ${input.concept}`
        : `Refresher: ${input.concept}`,
    simpleExplanation:
      input.language === "te"
        ? `అసలు ప్రశ్నకు తిరిగి వెళ్లే ముందు "${input.concept}" భావనను ఒక చిన్న ఉదాహరణతో పునశ్చరణ చేసుకోండి.`
        : `Before returning to "${input.originalQuestion}", take a moment to review "${input.concept}" step by step.`,
    analogy:
      input.language === "te"
        ? "పునాది బలంగా ఉంటే మిగిలిన పాఠం చాలా సులభం అవుతుంది."
        : "Mastering one small building block makes the full problem much easier to see.",
    keyTakeaway: input.concept,
  };
}
