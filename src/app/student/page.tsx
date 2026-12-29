"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  AlertTriangle,
  Clock,
  BookOpen,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { VoiceButton } from "@/components/voice/voice-button";
import { useApp } from "@/components/layout/app-providers";
import { getCopy } from "@/lib/i18n";
import { SAMPLE_STUDENT_QUESTIONS } from "@/lib/data/demo-data";
import { localRepository } from "@/lib/supabase/repository";
import { formatDate } from "@/lib/utils";
import type { KnowledgeGapRecord, LearningSession } from "@/types";

export default function StudentDashboardPage() {
  const router = useRouter();
  const { language, toast } = useApp();
  const t = getCopy(language);

  const [question, setQuestion] = useState("");
  const [sessions, setSessions] = useState<LearningSession[]>([]);
  const [gaps, setGaps] = useState<KnowledgeGapRecord[]>([]);

  useEffect(() => {
    setSessions(localRepository.getSessions());
    setGaps(localRepository.getGaps());
  }, []);

  const handleAsk = (q?: string) => {
    const query = (q ?? question).trim();
    if (!query) {
      toast("Please enter or speak a question first.", "error");
      return;
    }
    router.push(`/tutor?q=${encodeURIComponent(query)}`);
  };

  const handleToggleGap = (gap: KnowledgeGapRecord) => {
    const next = gap.status === "resolved" ? "open" : "resolved";
    const updated = localRepository.updateGapStatus(gap.id, next);
    setGaps(updated);
    toast(
      next === "resolved"
        ? `Marked "${gap.concept}" as resolved.`
        : `Re-opened "${gap.concept}" for review.`,
      "success"
    );
  };

  const resolvedCount = gaps.filter((g) => g.status === "resolved").length;
  const openGaps = gaps.filter((g) => g.status !== "resolved").length;

  return (
    <DashboardShell
      title={t.student.dashboardTitle}
      subtitle={`${t.student.welcome} — ${t.student.voiceHelper}`}
      actions={
        <Button asChild size="sm">
          <Link href="/tutor">
            <Sparkles className="h-3.5 w-3.5" />
            {t.student.askCta}
          </Link>
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Ask Your Question Hero Card */}
        <Card className="border-[#2563EB]/20 bg-gradient-to-br from-[#14213D] to-[#1E325C] text-white overflow-hidden">
          <CardContent className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#F4B942]">
                <Brain className="h-3.5 w-3.5" />
                Diagnostic AI Tutor
              </span>
              <span className="text-xs text-slate-300">
                {language === "te" ? "తెలుగు & ఇంగ్లీష్ మద్దతు" : "Telugu & English Voice Ready"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {t.student.askTitle}
            </h2>
            <p className="mt-1.5 text-sm text-slate-300 max-w-2xl">
              {language === "te"
                ? "మీ ప్రశ్నను టైప్ చేయండి లేదా మాట్లాడండి. విద్యా మిత్ర మీకు అవసరమైన పూర్వ భావనలను పరీక్షించి సులభంగా వివరిస్తుంది."
                : "Ask any academic doubt. Instead of just giving the answer, Vidya Mitra checks the prerequisite ideas you need and teaches any missing gap step by step."}
            </p>

            <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
              <Input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAsk();
                }}
                placeholder={t.student.askPlaceholder}
                className="bg-white text-[#14213D] border-0 h-12 text-sm sm:text-base flex-1"
              />
              <VoiceButton
                size="lg"
                className="bg-white/15 hover:bg-white/25 text-white border border-white/20"
                onFinalTranscript={(text) => {
                  setQuestion(text);
                  toast("Voice captured! Press Ask Tutor to continue.", "success");
                }}
              />
              <Button
                type="button"
                variant="amber"
                size="lg"
                onClick={() => handleAsk()}
              >
                {t.student.askCta}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {SAMPLE_STUDENT_QUESTIONS[language].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => handleAsk(sample)}
                  className="rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-3 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats Row */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Learning Sessions
                </p>
                <p className="text-2xl font-extrabold text-[#14213D] mt-1">
                  {sessions.length}
                </p>
              </div>
              <div className="h-11 w-11 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                <BookOpen className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Gaps To Review
                </p>
                <p className="text-2xl font-extrabold text-amber-700 mt-1">
                  {openGaps}
                </p>
              </div>
              <div className="h-11 w-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Gaps Resolved
                </p>
                <p className="text-2xl font-extrabold text-[#16A34A] mt-1">
                  {resolvedCount}
                </p>
              </div>
              <div className="h-11 w-11 rounded-xl bg-emerald-50 text-[#16A34A] flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Knowledge Gaps */}
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                {t.student.knowledgeGaps}
              </CardTitle>
              <CardDescription>
                Synthetic demo records + gaps identified from your actual tutor assessments.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {gaps.length === 0 ? (
                <p className="text-sm text-slate-500 py-4 text-center">
                  No knowledge gaps logged yet. Start a session in the AI Tutor!
                </p>
              ) : (
                gaps.map((gap) => (
                  <div
                    key={gap.id}
                    className="rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-[#14213D]">
                          {gap.concept}
                        </span>
                        <Badge
                          variant={
                            gap.status === "resolved"
                              ? "green"
                              : gap.status === "in_progress"
                              ? "default"
                              : "amber"
                          }
                        >
                          {gap.status.replace("_", " ")}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500">
                        {gap.subject} · Prerequisite for {gap.prerequisiteFor}
                      </p>
                      <p className="text-xs text-slate-600">{gap.evidenceSummary}</p>
                    </div>
                    <Button
                      type="button"
                      variant={gap.status === "resolved" ? "outline" : "green"}
                      size="sm"
                      onClick={() => handleToggleGap(gap)}
                      className="shrink-0"
                    >
                      {gap.status === "resolved" ? "Re-open" : "Mark Resolved"}
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Learning Progress & Practice */}
          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-[#2563EB]" />
                {t.student.learningProgress}
              </CardTitle>
              <CardDescription>
                Illustrative progress bars across key AP School subjects (Demo).
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { subject: "Mathematics (Calculus Prep)", pct: 68, color: "bg-[#2563EB]" },
                { subject: "Mathematics (Fractions & Algebra)", pct: 82, color: "bg-[#16A34A]" },
                { subject: "Physical Science", pct: 74, color: "bg-[#14213D]" },
                { subject: "Biology & Environment", pct: 61, color: "bg-[#F4B942]" },
              ].map((item) => (
                <div key={item.subject} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-[#14213D]">
                    <span>{item.subject}</span>
                    <span>{item.pct}%</span>
                  </div>
                  <Progress value={item.pct} indicatorClassName={item.color} />
                </div>
              ))}

              <div className="pt-3 border-t border-slate-100">
                <Button asChild variant="secondary" className="w-full">
                  <Link href="/tutor?q=Why+is+the+derivative+of+x%C2%B2+equal+to+2x%3F">
                    {t.student.continueLearning}: Derivative of x²
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Learning Sessions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-[#14213D]" />
              {t.student.recentSessions}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            {sessions.slice(0, 6).map((s) => (
              <Link
                key={s.id}
                href={`/tutor?q=${encodeURIComponent(s.originalQuestion)}`}
                className="rounded-xl border border-slate-200 p-4 hover:border-[#2563EB] hover:bg-blue-50/30 transition-all flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#14213D] truncate">
                    {s.originalQuestion}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {s.subject} · {formatDate(s.createdAt, language)}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
