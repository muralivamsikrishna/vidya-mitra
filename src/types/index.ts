export type Language = "en" | "te";

export type UserRole = "student" | "parent" | "admin";

export type AiMode = "live" | "demo";

export type ConceptStatus = "unassessed" | "verified" | "partial" | "gap_detected";

export interface PrerequisiteNode {
  id: string;
  concept: string;
  description: string;
  level: "foundational" | "intermediate" | "target";
  status: ConceptStatus;
  evidenceNote?: string;
  dependsOn?: string[];
}

export interface PracticeQuestion {
  id: string;
  question: string;
  hint: string;
  expectedAnswer: string;
  options?: string[];
  difficulty: "easy" | "medium" | "challenging";
}

export interface KnowledgeCheck {
  conceptId: string;
  concept: string;
  question: string;
  options?: string[];
  whyAsked: string;
}

export interface TutorResponsePayload {
  mode: AiMode;
  language: Language;
  subject: string;
  topic: string;
  originalQuestion: string;
  understandingQuestion: string;
  prerequisites: PrerequisiteNode[];
  knowledgeCheck: KnowledgeCheck;
  gapAnalysis: {
    status: "awaiting_evidence" | "gap_detected" | "partial_understanding" | "verified";
    identifiedGap: string | null;
    evidenceNote: string;
    uncertaintyNote?: string;
  };
  missingConceptLesson: {
    title: string;
    simpleExplanation: string;
    analogy: string;
    keyTakeaway: string;
  } | null;
  originalQuestionSolution: {
    stepByStep: string[];
    finalAnswer: string;
    summary: string;
  };
  practiceQuestion: PracticeQuestion;
  spokenSummary: string;
}

export interface AssessmentResult {
  mode: AiMode;
  language: Language;
  conceptId: string;
  prerequisiteConcept: string;
  studentAnswer: string;
  evaluationStatus: "verified" | "partial" | "gap_detected" | "insufficient_evidence";
  confidenceNote: string;
  feedback: string;
  missingConceptLesson: {
    title: string;
    simpleExplanation: string;
    analogy: string;
    keyTakeaway: string;
  } | null;
  nextStepSuggestion: string;
  spokenSummary: string;
}

export interface PracticeFeedback {
  mode: AiMode;
  isCorrect: boolean;
  status: "correct" | "partially_correct" | "needs_review";
  feedback: string;
  solutionSteps: string[];
}

export interface LearningSession {
  id: string;
  subject: string;
  topic: string;
  originalQuestion: string;
  language: Language;
  createdAt: string;
  status: "active" | "completed";
  gapIdentified?: string | null;
  response: TutorResponsePayload;
}

export interface KnowledgeGapRecord {
  id: string;
  subject: string;
  concept: string;
  prerequisiteFor: string;
  severity: "foundational" | "moderate" | "minor";
  evidenceSummary: string;
  status: "open" | "in_progress" | "resolved";
  createdAt: string;
}

export interface NoticeDateItem {
  label: string;
  date: string;
  isDeadline: boolean;
}

export interface NoticeChecklistItem {
  id: string;
  task: string;
  completed: boolean;
  priority: "high" | "medium" | "low";
  dueBy?: string;
}

export interface NoticeSummaryPayload {
  mode: AiMode;
  language: Language;
  whatItSays: string;
  importantInfo: string[];
  whatToDo: string[];
  importantDates: NoticeDateItem[];
  requiredDocuments: string[];
  actionChecklist: NoticeChecklistItem[];
  missingInfoNote: string | null;
  spokenSummary: string;
}

export interface SchoolNoticeRecord {
  id: string;
  fileName: string;
  fileType: string;
  title: string;
  uploadedAt: string;
  extractedText: string;
  sourceLanguage: Language;
  summary: NoticeSummaryPayload;
  isSample?: boolean;
}

export interface NoticeQAResponse {
  mode: AiMode;
  language: Language;
  question: string;
  answer: string;
  groundedInDocument: boolean;
  sourceExcerpt: string | null;
  spokenSummary: string;
}

export interface AppStatusResponse {
  geminiConfigured: boolean;
  supabaseConfigured: boolean;
  modelName: string;
  modeLabel: string;
}
