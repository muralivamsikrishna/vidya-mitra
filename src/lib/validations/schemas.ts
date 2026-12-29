import { z } from "zod";

export const languageSchema = z.enum(["en", "te"]).default("en");

export const tutorRequestSchema = z.object({
  question: z
    .string()
    .trim()
    .min(3, "Please enter a question with at least 3 characters.")
    .max(1000, "Question is too long (maximum 1000 characters)."),
  language: languageSchema,
  subject: z.string().trim().max(80).optional(),
  gradeLevel: z.string().trim().max(40).optional(),
});

export const assessmentRequestSchema = z.object({
  originalQuestion: z.string().trim().min(3).max(1000),
  conceptId: z.string().trim().min(1).max(100),
  prerequisiteConcept: z.string().trim().min(1).max(200),
  assessmentQuestion: z.string().trim().min(3).max(600),
  studentAnswer: z
    .string()
    .trim()
    .min(1, "Please provide your answer so Vidya Mitra can assess your understanding.")
    .max(1000),
  language: languageSchema,
});

export const practiceGenerateSchema = z.object({
  topic: z.string().trim().min(2).max(200),
  originalQuestion: z.string().trim().min(3).max(1000),
  difficulty: z.enum(["easy", "medium", "challenging"]).default("medium"),
  language: languageSchema,
});

export const practiceEvaluateSchema = z.object({
  question: z.string().trim().min(3).max(800),
  expectedAnswer: z.string().trim().min(1).max(600),
  studentAnswer: z.string().trim().min(1).max(800),
  language: languageSchema,
});

export const noticeTextAnalyzeSchema = z.object({
  title: z.string().trim().max(180).optional(),
  fileName: z.string().trim().min(1).max(200).default("school-notice.txt"),
  extractedText: z
    .string()
    .trim()
    .min(20, "Notice text is too short to analyze.")
    .max(25000, "Notice text exceeds maximum supported length."),
  language: languageSchema,
});

export const noticeQaSchema = z.object({
  noticeText: z.string().trim().min(10).max(25000),
  noticeTitle: z.string().trim().max(200).optional(),
  question: z
    .string()
    .trim()
    .min(2, "Please type or speak a question about the notice.")
    .max(600),
  language: languageSchema,
});

export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB

export const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "image/png",
  "image/jpeg",
  "image/webp",
]);

export const ALLOWED_EXTENSIONS = new Set([
  ".pdf",
  ".docx",
  ".txt",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
]);
