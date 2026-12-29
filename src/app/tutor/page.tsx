"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Send,
  Trash2,
  Loader2,
  History,
  Sparkles,
  Brain,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { VoiceButton } from "@/components/voice/voice-button";
import { StructuredTutorResponse } from "@/components/tutor/structured-tutor-response";
import { useApp } from "@/components/layout/app-providers";
import { SAMPLE_STUDENT_QUESTIONS } from "@/lib/data/demo-data";
import { localRepository } from "@/lib/supabase/repository";
import { generateId } from "@/lib/utils";
import type { AssessmentResult, LearningSession, TutorResponsePayload } from "@/types";

interface ChatTurn {
  id: string;
  question: string;
  response: TutorResponsePayload;
  createdAt: string;
}

function TutorWorkspaceInner() {
  const searchParams = useSearchParams();
  const { language, toast } = useApp();
  const isTe = language === "te";

  const [input, setInput] = useState("");
  const [interimVoice, setInterimVoice] = useState("");
  const [loading, setLoading] = useState(false);
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [history, setHistory] = useState<LearningSession[]>([]);
  const initialHandled = useRef(false);

  useEffect(() => {
    setHistory(localRepository.getSessions());
  }, []);

  const askTutor = async (rawQuestion?: string) => {
    const question = (rawQuestion ?? input).trim();
    if (question.length < 3) {
      toast(
        isTe
          ? "దయచేసి కనీసం 3 అక్షరాలతో ప్రశ్న అడగండి."
          : "Please enter a question with at least 3 characters.",
        "error"
      );
      return;
    }

    setLoading(true);
    setInput("");
    setInterimVoice("");
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, language }),
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error || "Failed to reach tutor service.", "error");
        return;
      }

      const payload = json as TutorResponsePayload;
      const turn: ChatTurn = {
        id: generateId("turn"),
        question,
        response: payload,
        createdAt: new Date().toISOString(),
      };
      setTurns((prev) => [...prev, turn]);

      const session: LearningSession = {
        id: generateId("session"),
        subject: payload.subject,
        topic: payload.topic,
        originalQuestion: question,
        language,
        createdAt: turn.createdAt,
        status: "active",
        response: payload,
      };
      setHistory(localRepository.saveSession(session));
    } catch {
      toast("Network error while contacting AI tutor.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialHandled.current) return;
    const qParam = searchParams.get("q");
    if (qParam && qParam.trim().length >= 3) {
      initialHandled.current = true;
      askTutor(qParam.trim());
    }
  });

  const handleAssessmentComplete = (result: AssessmentResult, originalQuestion: string) => {
    if (result.evaluationStatus === "gap_detected" || result.evaluationStatus === "partial") {
      localRepository.saveGap({
        id: generateId("gap"),
        subject: "Diagnostic Assessment",
        concept: result.prerequisiteConcept,
        prerequisiteFor: originalQuestion.slice(0, 60),
        severity: result.evaluationStatus === "gap_detected" ? "foundational" : "moderate",
        evidenceSummary: result.confidenceNote,
        status: "open",
        createdAt: new Date().toISOString(),
      });
      toast(`Knowledge gap logged: "${result.prerequisiteConcept}"`, "info");
    } else if (result.evaluationStatus === "verified") {
      toast(`Prerequisite verified: "${result.prerequisiteConcept}"`, "success");
    }
  };

  const clearConversation = () => {
    setTurns([]);
    toast("Conversation cleared.", "info");
  };

  return (
    <DashboardShell
      title={isTe ? "విద్యా మిత్ర AI ట్యూటర్" : "AI Diagnostic Student Tutor"}
      subtitle={
        isTe
          ? "ప్రశ్న అడగండి → పూర్వ జ్ఞాన పరీక్ష → లోపం గుర్తింపు → దశలవారీ పాఠం"
          : "Ask → Check prerequisites → Diagnose real gaps → Learn → Practice"
      }
      actions={
        turns.length > 0 && (
          <Button variant="outline" size="sm" onClick={clearConversation}>
            <Trash2 className="h-3.5 w-3.5" />
            Clear Chat
          </Button>
        )
      }
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Conversation Panel */}
        <div className="lg:col-span-8 space-y-5">
          {turns.length === 0 && !loading ? (
            <Card className="p-6 sm:p-8 text-center space-y-5 border-dashed border-2 border-slate-200 bg-white">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB]">
                <Brain className="h-7 w-7" />
              </div>
              <div className="max-w-lg mx-auto space-y-1.5">
                <h2 className="text-xl font-bold text-[#14213D]">
                  {isTe
                    ? "మీ సందేహాన్ని మాట్లాడి లేదా టైప్ చేసి అడగండి"
                    : "What would you like to truly understand today?"}
                </h2>
                <p className="text-sm text-slate-500">
                  {isTe
                    ? "విద్యా మిత్ర మీ జవాబు ఆధారంగా మాత్రమే మీకు అవసరమైన పునాది భావనలను గుర్తిస్తుంది."
                    : "Vidya Mitra never assumes what you know. First it maps prerequisites, checks your understanding, and adapts the explanation to your real answer."}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {SAMPLE_STUDENT_QUESTIONS[language].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => askTutor(sample)}
                    className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-[#2563EB] px-3.5 py-2 text-xs font-semibold text-[#14213D] transition-all cursor-pointer"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </Card>
          ) : (
            <div className="space-y-8">
              {turns.map((turn) => (
                <div key={turn.id} className="space-y-4">
                  {/* User Bubble */}
                  <div className="flex justify-end">
                    <div className="rounded-2xl rounded-tr-sm bg-[#14213D] px-5 py-3 text-sm font-medium text-white shadow-sm max-w-[90%]">
                      {turn.question}
                    </div>
                  </div>
                  {/* Structured 7-Part AI Response */}
                  <StructuredTutorResponse
                    data={turn.response}
                    onAssessmentComplete={(res) =>
                      handleAssessmentComplete(res, turn.question)
                    }
                  />
                </div>
              ))}
            </div>
          )}

          {loading && (
            <Card className="p-6 space-y-3 border-blue-200 bg-blue-50/40">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#2563EB]">
                <Loader2 className="h-4 w-4 animate-spin" />
                {isTe
                  ? "విద్యా మిత్ర పూర్వ భావనలను విశ్లేషిస్తోంది…"
                  : "Mapping prerequisites and preparing your diagnostic check…"}
              </div>
              <div className="h-3 w-3/4 rounded-full bg-blue-200/70 animate-pulse" />
              <div className="h-3 w-1/2 rounded-full bg-blue-200/70 animate-pulse" />
            </Card>
          )}

          {/* Composer */}
          <Card className="p-4 sticky bottom-4 shadow-lg border-slate-300/80">
            {interimVoice && (
              <p className="text-xs font-medium text-[#2563EB] mb-2 px-1">
                Hearing: &ldquo;{interimVoice}&rdquo;
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-end">
              <Textarea
                rows={2}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    askTutor();
                  }
                }}
                placeholder={
                  isTe
                    ? "మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి (Shift+Enter కొత్త లైన్)…"
                    : "Ask your academic question (e.g., Why is the derivative of x² equal to 2x?)…"
                }
                className="min-h-[60px] flex-1"
              />
              <div className="flex items-center gap-2 shrink-0">
                <VoiceButton
                  onInterimTranscript={setInterimVoice}
                  onFinalTranscript={(text) => {
                    setInput((prev) => (prev ? `${prev} ${text}` : text));
                    setInterimVoice("");
                  }}
                />
                <Button
                  type="button"
                  onClick={() => askTutor()}
                  disabled={loading}
                  className="h-10 px-5"
                >
                  <Send className="h-4 w-4" />
                  <span>{isTe ? "పంపండి" : "Ask"}</span>
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* History Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <Card className="p-5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#14213D] mb-3">
              <History className="h-4 w-4 text-[#2563EB]" />
              {isTe ? "మునుపటి సెషన్లు" : "Session History"}
            </h3>
            <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
              {history.length === 0 ? (
                <p className="text-xs text-slate-500">No saved sessions yet.</p>
              ) : (
                history.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() =>
                      setTurns([
                        {
                          id: s.id,
                          question: s.originalQuestion,
                          response: s.response,
                          createdAt: s.createdAt,
                        },
                      ])
                    }
                    className="w-full text-left rounded-xl border border-slate-200 p-3 hover:border-[#2563EB] hover:bg-blue-50/40 transition-all cursor-pointer"
                  >
                    <p className="text-xs font-bold text-[#14213D] line-clamp-2">
                      {s.originalQuestion}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">{s.subject}</p>
                  </button>
                ))
              )}
            </div>
          </Card>

          <Card className="p-5 bg-blue-50/50 border-blue-100">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#14213D] mb-2">
              <Sparkles className="h-4 w-4 text-[#2563EB]" />
              Suggested Questions
            </h3>
            <div className="space-y-2">
              {SAMPLE_STUDENT_QUESTIONS[language].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => askTutor(q)}
                  className="w-full text-left rounded-xl bg-white border border-blue-100 px-3 py-2 text-xs font-medium text-[#14213D] hover:border-[#2563EB] transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}

export default function TutorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-500">Loading AI Tutor…</div>}>
      <TutorWorkspaceInner />
    </Suspense>
  );
}
