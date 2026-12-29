import "server-only";
import { isGeminiConfigured } from "@/lib/env";
import { generateGeminiJson } from "./gemini-client";
import { buildDemoAssessmentResult } from "./demo-engine";
import { analyzeGapFromEvaluation } from "./gap-analysis";
import { generateConceptExplanation } from "./explanation";
import type { AssessmentResult, Language } from "@/types";

export async function evaluatePrerequisiteAssessment(input: {
  originalQuestion: string;
  conceptId: string;
  prerequisiteConcept: string;
  assessmentQuestion: string;
  studentAnswer: string;
  language: Language;
}): Promise<AssessmentResult> {
  if (!isGeminiConfigured()) {
    return buildDemoAssessmentResult(input);
  }

  const langLabel = input.language === "te" ? "Telugu" : "English";

  const systemInstruction = `You are Vidya Mitra's evidence-based prerequisite assessor.
Evaluate ONLY what the student's actual answer reveals. Do NOT flatter incorrect answers or pretend to know more than the answer shows.
If the answer is vague or too short, mark evaluationStatus as "insufficient_evidence".
If the answer shows a clear misconception or "I don't know", mark "gap_detected".
If partially right, mark "partial". If solidly correct, mark "verified".
Respond strictly in valid JSON in ${langLabel}.`;

  const prompt = `Original student question: "${input.originalQuestion}"
Prerequisite concept checked: "${input.prerequisiteConcept}"
Assessment question asked: "${input.assessmentQuestion}"
Student's actual answer: "${input.studentAnswer}"

Return ONLY JSON:
{
  "evaluationStatus": "verified" | "partial" | "gap_detected" | "insufficient_evidence",
  "confidenceNote": "Explain concisely what evidence in the student's answer led to this status.",
  "feedback": "Encouraging, honest feedback.",
  "needsRemediationLesson": true | false,
  "nextStepSuggestion": "string",
  "spokenSummary": "1-2 short natural sentences for TTS."
}`;

  const raw = await generateGeminiJson<{
    evaluationStatus: AssessmentResult["evaluationStatus"];
    confidenceNote: string;
    feedback: string;
    needsRemediationLesson?: boolean;
    nextStepSuggestion: string;
    spokenSummary: string;
  }>({
    systemInstruction,
    prompt,
    temperature: 0.2,
  });

  if (!raw || !raw.evaluationStatus) {
    return buildDemoAssessmentResult(input);
  }

  const gapSignal = analyzeGapFromEvaluation({
    concept: input.prerequisiteConcept,
    status: raw.evaluationStatus,
    evidence: raw.confidenceNote,
  });

  const missingConceptLesson =
    gapSignal.shouldTeachConcept || raw.needsRemediationLesson
      ? await generateConceptExplanation({
          concept: input.prerequisiteConcept,
          originalQuestion: input.originalQuestion,
          studentAnswer: input.studentAnswer,
          language: input.language,
        })
      : null;

  return {
    mode: "live",
    language: input.language,
    conceptId: input.conceptId,
    prerequisiteConcept: input.prerequisiteConcept,
    studentAnswer: input.studentAnswer,
    evaluationStatus: raw.evaluationStatus,
    confidenceNote: raw.confidenceNote,
    feedback: raw.feedback,
    missingConceptLesson,
    nextStepSuggestion: raw.nextStepSuggestion,
    spokenSummary: raw.spokenSummary,
  };
}
