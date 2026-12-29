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
2. STRICT SAME-SUBJECT & FOUNDATIONAL LEVEL: First identify the exact subject of the student's question (e.g., Physics, Mathematics, Biology, Chemistry, English, History, Computer Science). ALL prerequisites, the knowledgeCheck question, and the practiceQuestion MUST belong strictly to that SAME subject.
3. Build 3 to 4 prerequisites ordered from most basic to target:
   - "pre-1" (level: "foundational"): a simpler, basic concept strictly BELOW the difficulty of the student's question that the student must already know to understand their question.
   - "pre-2" (level: "foundational" or "intermediate"): the next stepping-stone concept.
   - "pre-3" (level: "target"): the student's actual question concept.
4. DIAGNOSTIC KNOWLEDGE CHECK (CRITICAL):
   - "knowledgeCheck.conceptId" MUST be "pre-1" (the most basic foundational prerequisite BELOW the user's question).
   - "knowledgeCheck.question" MUST be a simple, basic, concrete question in the SAME subject that tests whether the student knows that foundational building block before attempting their harder question.
   - Provide 4 specific, plausible multiple-choice options (3 subject-specific options + 1 "Not sure yet" / Telugu equivalent). NEVER ask generic meta-questions like "what comes to mind first?" or "what do you already know?".
5. Provide a gentle, clear foundational mini-lesson (missingConceptLesson) on that basic concept and a step-by-step explanation of the original question.
6. Generate ONE concrete, solvable practiceQuestion in the SAME subject directly reinforcing the concept, with a helpful hint and a concise expectedAnswer.
7. Write spokenSummary in 2 short natural sentences suitable for text-to-speech.
8. Respond strictly in valid JSON matching the schema. Output language: ${langLabel}.`;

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
