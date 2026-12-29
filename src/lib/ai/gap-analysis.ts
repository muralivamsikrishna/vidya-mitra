import "server-only";
import type { AssessmentResult } from "@/types";

export interface GapAnalysisSignal {
  hasGap: boolean;
  shouldTeachConcept: boolean;
  severity: "foundational" | "moderate" | "minor" | "none";
  summary: string;
}

/**
 * Evidence-based gap analyzer.
 * Strictly derives gap status from actual student assessment results.
 */
export function analyzeGapFromEvaluation(input: {
  concept: string;
  status: AssessmentResult["evaluationStatus"];
  evidence: string;
}): GapAnalysisSignal {
  switch (input.status) {
    case "gap_detected":
      return {
        hasGap: true,
        shouldTeachConcept: true,
        severity: "foundational",
        summary: `Gap identified in "${input.concept}". Evidence: ${input.evidence}`,
      };
    case "partial":
      return {
        hasGap: true,
        shouldTeachConcept: true,
        severity: "moderate",
        summary: `Partial understanding of "${input.concept}". Evidence: ${input.evidence}`,
      };
    case "insufficient_evidence":
      return {
        hasGap: false,
        shouldTeachConcept: true,
        severity: "minor",
        summary: `Not enough evidence yet to confirm mastery of "${input.concept}". Evidence: ${input.evidence}`,
      };
    case "verified":
    default:
      return {
        hasGap: false,
        shouldTeachConcept: false,
        severity: "none",
        summary: `Understanding of "${input.concept}" verified from student answer.`,
      };
  }
}
