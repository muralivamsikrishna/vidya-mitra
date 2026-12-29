import "server-only";
import { isGeminiConfigured } from "@/lib/env";
import { generateGeminiJson } from "./gemini-client";
import {
  buildDemoPracticeFeedback,
  buildDemoPracticeQuestion,
} from "./demo-engine";
import type { Language, PracticeFeedback, PracticeQuestion } from "@/types";

export async function generatePracticeQuestion(input: {
  topic: string;
  originalQuestion: string;
  difficulty: "easy" | "medium" | "challenging";
  language: Language;
}): Promise<{ mode: "live" | "demo"; practice: PracticeQuestion }> {
  if (!isGeminiConfigured()) {
    return {
      mode: "demo",
      practice: buildDemoPracticeQuestion(input.topic, input.difficulty, input.language),
    };
  }

  const langLabel = input.language === "te" ? "Telugu" : "English";
  const result = await generateGeminiJson<PracticeQuestion>({
    systemInstruction: `Generate one clear, fair, concrete school-level practice question in ${langLabel} strictly in the SAME subject and topic as the student's original question. When difficulty is "easy", test the basic foundational concept supporting the original question. Return ONLY JSON.`,
    prompt: `Topic: "${input.topic}"
Original question context: "${input.originalQuestion}"
Difficulty: ${input.difficulty}

Return JSON:
{
  "id": "prac-live",
  "question": "string",
  "hint": "string",
  "expectedAnswer": "short concise expected answer",
  "difficulty": "${input.difficulty}"
}`,
    temperature: 0.5,
  });

  if (!result?.question || !result?.expectedAnswer) {
    return {
      mode: "demo",
      practice: buildDemoPracticeQuestion(input.topic, input.difficulty, input.language),
    };
  }

  return {
    mode: "live",
    practice: { ...result, id: `prac-${Date.now()}` },
  };
}

export async function evaluatePracticeAnswer(input: {
  question: string;
  expectedAnswer: string;
  studentAnswer: string;
  language: Language;
}): Promise<PracticeFeedback> {
  if (!isGeminiConfigured()) {
    return buildDemoPracticeFeedback(input);
  }

  const langLabel = input.language === "te" ? "Telugu" : "English";
  const result = await generateGeminiJson<Omit<PracticeFeedback, "mode">>({
    systemInstruction: `You are grading a student's practice answer gently and accurately in ${langLabel}. Accept mathematically equivalent answers. Return ONLY JSON.`,
    prompt: `Question: "${input.question}"
Expected answer: "${input.expectedAnswer}"
Student answer: "${input.studentAnswer}"

Return JSON:
{
  "isCorrect": true | false,
  "status": "correct" | "partially_correct" | "needs_review",
  "feedback": "short encouraging explanation",
  "solutionSteps": ["step 1", "step 2"]
}`,
    temperature: 0.2,
  });

  if (!result || typeof result.isCorrect !== "boolean") {
    return buildDemoPracticeFeedback(input);
  }

  return {
    mode: "live",
    ...result,
  };
}
