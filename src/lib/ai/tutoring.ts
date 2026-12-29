import "server-only";
import { isGeminiConfigured } from "@/lib/env";
import { generateGeminiJson } from "./gemini-client";
import { buildDemoTutorResponse } from "./demo-engine";
import type { Language, TutorResponsePayload } from "@/types";

export async function runStudentTutoring(input: {
  question: string;
  language: Language;
  subject?: string;
  gradeLevel?: string;
}): Promise<TutorResponsePayload> {
  if (!isGeminiConfigured()) {
    return buildDemoTutorResponse(input.question, input.language);
  }

  const langLabel = input.language === "te" ? "Telugu (simple, clear, natural Telugu script with standard math/science symbols)" : "English (simple, student-friendly Indian school context)";

  const systemInstruction = `You are Vidya Mitra, a patient, diagnostic AI tutor for students in the Andhra Pradesh School Education ecosystem.
CORE PEDAGOGICAL RULES:
1. NEVER pretend to know what a student understands before they answer. Every prerequisite node MUST start with status "unassessed", and gapAnalysis.status MUST start as "awaiting_evidence" with identifiedGap: null.
2. Identify 3 to 4 prerequisite concepts leading up to the student's question.
3. Ask ONE concise diagnostic knowledgeCheck question testing the most foundational prerequisite.
4. Provide a gentle, clear foundational mini-lesson (missingConceptLesson) and a step-by-step explanation of the original question.
5. Generate ONE practice question with hint and expectedAnswer.
6. Write spokenSummary in 2 short natural sentences suitable for text-to-speech.
7. Respond strictly in valid JSON matching the schema. Output language: ${langLabel}.`;

  const prompt = `Student question: "${input.question}"
Subject hint: ${input.subject || "Auto-detect"}
Grade level hint: ${input.gradeLevel || "AP School (Class 6-12)"}

Return ONLY JSON with this exact shape:
{
  "subject": "string",
  "topic": "string",
  "understandingQuestion": "string",
  "prerequisites": [
    { "id": "pre-1", "concept": "string", "description": "string", "level": "foundational" | "intermediate" | "target", "status": "unassessed", "dependsOn": ["optional-id"] }
  ],
  "knowledgeCheck": {
    "conceptId": "pre-1",
    "concept": "string",
    "question": "string",
    "options": ["opt1", "opt2", "opt3", "Not sure yet"],
    "whyAsked": "string"
  },
  "gapAnalysis": {
    "status": "awaiting_evidence",
    "identifiedGap": null,
    "evidenceNote": "string",
    "uncertaintyNote": "string"
  },
  "missingConceptLesson": {
    "title": "string",
    "simpleExplanation": "string",
    "analogy": "string",
    "keyTakeaway": "string"
  },
  "originalQuestionSolution": {
    "stepByStep": ["step 1", "step 2"],
    "finalAnswer": "string",
    "summary": "string"
  },
  "practiceQuestion": {
    "id": "prac-1",
    "question": "string",
    "hint": "string",
    "expectedAnswer": "string",
    "difficulty": "easy" | "medium" | "challenging"
  },
  "spokenSummary": "string"
}`;

  const result = await generateGeminiJson<Omit<TutorResponsePayload, "mode" | "language" | "originalQuestion">>({
    systemInstruction,
    prompt,
    temperature: 0.35,
  });

  if (!result || !Array.isArray(result.prerequisites) || !result.knowledgeCheck) {
    return buildDemoTutorResponse(input.question, input.language);
  }

  return {
    ...result,
    mode: "live",
    language: input.language,
    originalQuestion: input.question,
    prerequisites: result.prerequisites.map((p) => ({
      ...p,
      status: "unassessed",
    })),
    gapAnalysis: {
      ...result.gapAnalysis,
      status: "awaiting_evidence",
      identifiedGap: null,
    },
  };
}
