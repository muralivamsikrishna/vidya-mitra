"use client";

import React, { useState } from "react";
import {
  Brain,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  BookOpen,
  Sparkles,
  Lightbulb,
  Target,
  Loader2,
  RefreshCw,
} from "lucide-react";
import type {
  AssessmentResult,
  PracticeFeedback,
  PracticeQuestion,
  TutorResponsePayload,
} from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PrerequisiteMap } from "./prerequisite-map";
import { SpeechControls } from "@/components/voice/speech-controls";
import { VoiceButton } from "@/components/voice/voice-button";
import { useApp } from "@/components/layout/app-providers";

export function StructuredTutorResponse({
  data,
  onAssessmentComplete,
}: {
  data: TutorResponsePayload;
  onAssessmentComplete?: (result: AssessmentResult) => void;
}) {
  const { toast } = useApp();
  const isTe = data.language === "te";

  // Knowledge check state
  const [checkAnswer, setCheckAnswer] = useState("");
  const [assessing, setAssessing] = useState(false);
  const [assessment, setAssessment] = useState<AssessmentResult | null>(null);

  // Practice state
  const [practice, setPractice] = useState<PracticeQuestion>(data.practiceQuestion);
  const [practiceAnswer, setPracticeAnswer] = useState("");
  const [checkingPractice, setCheckingPractice] = useState(false);
  const [practiceFeedback, setPracticeFeedback] = useState<PracticeFeedback | null>(null);
  const [loadingNextPractice, setLoadingNextPractice] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Update prerequisite node statuses honestly from actual assessment result
  const updatedPrerequisites = data.prerequisites.map((node) => {
    if (!assessment || node.id !== assessment.conceptId) return node;
    const statusMap = {
      verified: "verified",
      partial: "partial",
      gap_detected: "gap_detected",
      insufficient_evidence: "unassessed",
    } as const;
    return {
      ...node,
      status: statusMap[assessment.evaluationStatus],
      evidenceNote: assessment.confidenceNote,
    };
  });

  const handleSubmitCheck = async (forcedAnswer?: string) => {
    const answerToSend = (forcedAnswer ?? checkAnswer).trim();
    if (!answerToSend) {
      toast(isTe ? "దయచేసి ఒక జవాబు ఇవ్వండి." : "Please type or select an answer first.", "error");
      return;
    }
    setCheckAnswer(answerToSend);
    setAssessing(true);
    try {
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          originalQuestion: data.originalQuestion,
          conceptId: data.knowledgeCheck.conceptId,
          prerequisiteConcept: data.knowledgeCheck.concept,
          assessmentQuestion: data.knowledgeCheck.question,
          studentAnswer: answerToSend,
          language: data.language,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error || "Could not assess answer.", "error");
        return;
      }
      setAssessment(json as AssessmentResult);
      onAssessmentComplete?.(json as AssessmentResult);
    } catch {
      toast("Network error while assessing answer.", "error");
    } finally {
      setAssessing(false);
    }
  };

  const handleCheckPractice = async () => {
    if (!practiceAnswer.trim()) {
      toast("Enter your practice answer first.", "error");
      return;
    }
    setCheckingPractice(true);
    try {
      const res = await fetch("/api/practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "evaluate",
          question: practice.question,
          expectedAnswer: practice.expectedAnswer,
          studentAnswer: practiceAnswer.trim(),
          language: data.language,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error || "Failed to grade practice answer.", "error");
        return;
      }
      setPracticeFeedback(json as PracticeFeedback);
    } catch {
      toast("Network error while checking practice answer.", "error");
    } finally {
      setCheckingPractice(false);
    }
  };

  const handleNewPractice = async (difficulty: "easy" | "medium" | "challenging") => {
    setLoadingNextPractice(true);
    setPracticeFeedback(null);
    setPracticeAnswer("");
    setShowHint(false);
    try {
      const res = await fetch("/api/practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate",
          topic: data.topic,
          originalQuestion: data.originalQuestion,
          difficulty,
          language: data.language,
        }),
      });
      const json = await res.json();
      if (res.ok && json.practice) {
        setPractice(json.practice);
      } else {
        toast("Could not generate a new question.", "error");
      }
    } catch {
      toast("Network error generating practice question.", "error");
    } finally {
      setLoadingNextPractice(false);
    }
  };

  const lessonToShow = assessment?.missingConceptLesson ?? data.missingConceptLesson;

  return (
    <div className="space-y-4">
      {/* Header badge bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={data.mode === "live" ? "green" : "amber"}>
            <Sparkles className="h-3 w-3" />
            {data.mode === "live" ? "Live Gemini AI" : "Demo Mode Response"}
          </Badge>
          <Badge variant="slate">{data.subject}</Badge>
        </div>
        <SpeechControls
          text={assessment?.spokenSummary || data.spokenSummary}
          language={data.language}
          label={isTe ? "వినండి" : "Listen to summary"}
        />
      </div>

      {/* 1. Understanding Your Question */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h4 className="flex items-center gap-2 text-sm font-bold text-[#14213D]">
          <Brain className="h-4 w-4 text-[#2563EB]" />
          {isTe ? "1. మీ ప్రశ్నను అర్థం చేసుకోవడం" : "1. Understanding Your Question"}
        </h4>
        <p className="mt-2 text-sm text-slate-700 leading-relaxed">
          {data.understandingQuestion}
        </p>
      </section>

      {/* 2. Prerequisite Concepts Map */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#14213D]">
            <Target className="h-4 w-4 text-[#2563EB]" />
            {isTe ? "2. పూర్వ భావనల పటం" : "2. Prerequisite Knowledge Map"}
          </h4>
          <span className="text-[11px] font-medium text-slate-500">
            {assessment
              ? "Updated from your actual answer"
              : "All nodes start unchecked until you answer"}
          </span>
        </div>
        <PrerequisiteMap
          nodes={updatedPrerequisites}
          activeConceptId={data.knowledgeCheck.conceptId}
        />
      </section>

      {/* 3. Your Knowledge Check (Interactive Evidence Gathering) */}
      <section className="rounded-2xl border-2 border-[#2563EB]/30 bg-blue-50/40 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#14213D]">
            <HelpCircle className="h-4 w-4 text-[#2563EB]" />
            {isTe ? "3. మీ అవగాహన పరీక్ష" : "3. Your Knowledge Check"}
          </h4>
          <Badge variant="default">{data.knowledgeCheck.concept}</Badge>
        </div>
        <p className="mt-2.5 text-sm font-semibold text-[#14213D]">
          {data.knowledgeCheck.question}
        </p>
        <p className="mt-1 text-xs text-slate-500">{data.knowledgeCheck.whyAsked}</p>

        {data.knowledgeCheck.options && data.knowledgeCheck.options.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {data.knowledgeCheck.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={assessing}
                onClick={() => handleSubmitCheck(opt)}
                className="rounded-xl border border-blue-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#14213D] hover:border-[#2563EB] hover:bg-blue-50 transition-all cursor-pointer disabled:opacity-50"
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        <div className="mt-3 flex flex-col sm:flex-row gap-2">
          <Input
            value={checkAnswer}
            onChange={(e) => setCheckAnswer(e.target.value)}
            placeholder={
              isTe
                ? "మీ జవాబును ఇక్కడ టైప్ చేయండి లేదా మాట్లాడండి…"
                : "Type or speak your own answer…"
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmitCheck();
            }}
          />
          <VoiceButton
            size="sm"
            label={isTe ? "మాట్లాడి చెప్పు" : "Speak"}
            onFinalTranscript={(text) => setCheckAnswer(text)}
          />
          <Button
            type="button"
            onClick={() => handleSubmitCheck()}
            disabled={assessing}
            className="shrink-0"
          >
            {assessing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Checking…
              </>
            ) : isTe ? (
              "జవాబు పంపండి"
            ) : (
              "Check Answer"
            )}
          </Button>
        </div>
      </section>

      {/* 4. Identified Learning Gap (Evidence-Based Only!) */}
      <section
        className={`rounded-2xl border p-5 ${
          assessment?.evaluationStatus === "verified"
            ? "border-emerald-200 bg-emerald-50/60"
            : assessment?.evaluationStatus === "gap_detected"
            ? "border-amber-300 bg-amber-50/70"
            : "border-slate-200 bg-white"
        }`}
      >
        <h4 className="flex items-center gap-2 text-sm font-bold text-[#14213D]">
          {assessment?.evaluationStatus === "verified" ? (
            <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
          ) : assessment?.evaluationStatus === "gap_detected" ? (
            <AlertTriangle className="h-4 w-4 text-amber-700" />
          ) : (
            <HelpCircle className="h-4 w-4 text-slate-500" />
          )}
          {isTe ? "4. గుర్తించిన అభ్యసన లోపం" : "4. Identified Learning Gap"}
        </h4>

        {assessment ? (
          <div className="mt-2 space-y-2 text-sm">
            <p className="font-semibold text-[#14213D]">{assessment.feedback}</p>
            <p className="text-xs text-slate-700 rounded-xl bg-white/80 border border-slate-200/70 px-3 py-2">
              {assessment.confidenceNote}
            </p>
            <p className="text-xs font-medium text-[#2563EB]">
              {assessment.nextStepSuggestion}
            </p>
          </div>
        ) : (
          <div className="mt-2 space-y-1.5 text-sm text-slate-600">
            <p>{data.gapAnalysis.evidenceNote}</p>
            {data.gapAnalysis.uncertaintyNote && (
              <p className="text-xs text-slate-500 italic">
                {data.gapAnalysis.uncertaintyNote}
              </p>
            )}
          </div>
        )}
      </section>

      {/* 5. Let's Learn the Missing Concept */}
      {lessonToShow && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5">
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#14213D]">
            <Lightbulb className="h-4 w-4 text-amber-600" />
            {isTe ? "5. లోపించిన భావనను నేర్చుకుందాం" : "5. Let's Learn the Missing Concept"}
          </h4>
          <p className="mt-2 text-sm font-bold text-[#14213D]">
            {lessonToShow.title}
          </p>
          <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
            {lessonToShow.simpleExplanation}
          </p>
          <div className="mt-3 rounded-xl bg-white border border-amber-200/80 p-3 text-xs text-slate-700">
            <span className="font-bold text-amber-800">Analogy: </span>
            {lessonToShow.analogy}
          </div>
          <div className="mt-2.5 text-xs font-bold text-[#14213D] bg-amber-100/70 rounded-lg px-3 py-2">
            Key Takeaway: {lessonToShow.keyTakeaway}
          </div>
        </section>
      )}

      {/* 6. Let's Solve Your Original Question */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h4 className="flex items-center gap-2 text-sm font-bold text-[#14213D]">
          <BookOpen className="h-4 w-4 text-[#16A34A]" />
          {isTe
            ? "6. మీ అసలు ప్రశ్నను పరిష్కరిద్దాం"
            : "6. Let's Solve Your Original Question"}
        </h4>
        <ol className="mt-3 space-y-2">
          {data.originalQuestionSolution.stepByStep.map((step, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[11px] font-bold text-[#2563EB] mt-0.5">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <div className="mt-4 rounded-xl bg-[#14213D] text-white px-4 py-3 text-sm font-bold flex flex-wrap items-center justify-between gap-2">
          <span>{data.originalQuestionSolution.finalAnswer}</span>
          <span className="text-xs font-normal text-slate-300">
            {data.originalQuestionSolution.summary}
          </span>
        </div>
      </section>

      {/* 7. Practice Question */}
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#14213D]">
            <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
            {isTe ? "7. అభ్యాస ప్రశ్న" : "7. Practice Question"}
          </h4>
          <div className="flex items-center gap-1.5">
            {(["easy", "medium", "challenging"] as const).map((level) => (
              <button
                key={level}
                type="button"
                disabled={loadingNextPractice}
                onClick={() => handleNewPractice(level)}
                className={`rounded-lg px-2 py-1 text-[11px] font-semibold capitalize border transition-all cursor-pointer ${
                  practice.difficulty === level
                    ? "bg-[#16A34A] text-white border-[#16A34A]"
                    : "bg-white text-slate-600 border-slate-200 hover:border-emerald-300"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-3 text-sm font-semibold text-[#14213D]">
          {loadingNextPractice ? "Generating a new practice question…" : practice.question}
        </p>

        <div className="mt-3 flex flex-col sm:flex-row gap-2">
          <Input
            value={practiceAnswer}
            onChange={(e) => setPracticeAnswer(e.target.value)}
            placeholder={isTe ? "మీ సమాధానం…" : "Enter your answer…"}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleCheckPractice();
            }}
          />
          <Button
            type="button"
            variant="green"
            onClick={handleCheckPractice}
            disabled={checkingPractice || loadingNextPractice}
          >
            {checkingPractice ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Submit"
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowHint((prev) => !prev)}
          >
            Hint
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            title="New question"
            disabled={loadingNextPractice}
            onClick={() => handleNewPractice(practice.difficulty)}
          >
            <RefreshCw className={`h-4 w-4 ${loadingNextPractice ? "animate-spin" : ""}`} />
          </Button>
        </div>

        {showHint && (
          <p className="mt-2.5 text-xs text-slate-700 bg-white border border-emerald-200 rounded-xl px-3 py-2">
            <strong>Hint:</strong> {practice.hint}
          </p>
        )}

        {practiceFeedback && (
          <div
            className={`mt-3 rounded-xl border p-3.5 text-sm ${
              practiceFeedback.isCorrect
                ? "border-emerald-300 bg-emerald-100/70 text-emerald-950"
                : "border-amber-300 bg-amber-50 text-amber-950"
            }`}
          >
            <p className="font-bold">{practiceFeedback.feedback}</p>
            {practiceFeedback.solutionSteps.length > 0 && (
              <ul className="mt-1.5 text-xs space-y-1 list-disc list-inside">
                {practiceFeedback.solutionSteps.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
