"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  Send,
  Loader2,
  MessageSquare,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { VoiceButton } from "@/components/voice/voice-button";
import { SpeechControls } from "@/components/voice/speech-controls";
import { NoticeExplanationCard } from "@/components/parent/notice-explanation-card";
import { useApp } from "@/components/layout/app-providers";
import { getCopy } from "@/lib/i18n";
import { localRepository } from "@/lib/supabase/repository";
import type { NoticeQAResponse, SchoolNoticeRecord } from "@/types";

export default function ParentDashboardPage() {
  const { language, toast } = useApp();
  const t = getCopy(language);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [notices, setNotices] = useState<SchoolNoticeRecord[]>([]);
  const [activeNoticeId, setActiveNoticeId] = useState<string>("");
  const [pastedText, setPastedText] = useState("");
  const [uploading, setUploading] = useState(false);

  // Notice Q&A state
  const [qaInput, setQaInput] = useState("");
  const [qaLoading, setQaLoading] = useState(false);
  const [qaHistory, setQaHistory] = useState<NoticeQAResponse[]>([]);

  useEffect(() => {
    const saved = localRepository.getNotices();
    setNotices(saved);
    if (saved.length > 0) setActiveNoticeId(saved[0].id);
  }, []);

  const activeNotice = notices.find((n) => n.id === activeNoticeId) ?? notices[0] ?? null;

  const handleFileUpload = async (file: File) => {
    if (file.size > 8 * 1024 * 1024) {
      toast("File must be smaller than 8 MB.", "error");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("language", language);

      const res = await fetch("/api/notices", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error || "Failed to process file.", "error");
        return;
      }

      const nextNotice = json.notice as SchoolNoticeRecord;
      const updated = localRepository.saveNotice(nextNotice);
      setNotices(updated);
      setActiveNoticeId(nextNotice.id);
      setQaHistory([]);
      toast(
        json.warning
          ? `Notice processed with note: ${json.warning}`
          : "Notice extracted and simplified!",
        "success"
      );
    } catch {
      toast("Network error uploading notice.", "error");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleAnalyzeText = async (overrideText?: string, overrideTitle?: string) => {
    const textToUse = (overrideText ?? pastedText).trim();
    if (textToUse.length < 20) {
      toast("Please paste at least a short school notice (20+ characters).", "error");
      return;
    }
    setUploading(true);
    try {
      const res = await fetch("/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: overrideTitle || "Pasted School Notice",
          fileName: "pasted-notice.txt",
          extractedText: textToUse,
          language,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error || "Could not analyze notice text.", "error");
        return;
      }
      const nextNotice = json.notice as SchoolNoticeRecord;
      const updated = localRepository.saveNotice(nextNotice);
      setNotices(updated);
      setActiveNoticeId(nextNotice.id);
      setPastedText("");
      setQaHistory([]);
      toast("Notice explained!", "success");
    } catch {
      toast("Network error analyzing notice text.", "error");
    } finally {
      setUploading(false);
    }
  };

  const handleToggleChecklist = (itemId: string) => {
    if (!activeNotice) return;
    const updated = localRepository.toggleChecklistItem(activeNotice.id, itemId);
    setNotices(updated);
  };

  const handleAskNotice = async (forcedQ?: string) => {
    if (!activeNotice) return;
    const q = (forcedQ ?? qaInput).trim();
    if (q.length < 2) {
      toast("Type or speak a question about this notice.", "error");
      return;
    }

    setQaLoading(true);
    setQaInput("");
    try {
      const res = await fetch("/api/notices/qa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          noticeText: activeNotice.extractedText,
          noticeTitle: activeNotice.title,
          question: q,
          language,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error || "Failed to answer question.", "error");
        return;
      }
      setQaHistory((prev) => [...prev, json as NoticeQAResponse]);
    } catch {
      toast("Network error answering notice question.", "error");
    } finally {
      setQaLoading(false);
    }
  };

  return (
    <DashboardShell title={t.parent.title} subtitle={t.parent.subtitle}>
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left column: Upload + Saved Notices */}
        <div className="lg:col-span-4 space-y-5">
          {/* Upload card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t.parent.uploadTitle}</CardTitle>
              <CardDescription>{t.parent.uploadHint}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,.txt,.png,.jpg,.jpeg,.webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileUpload(file);
                }}
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="w-full rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 hover:border-[#2563EB] hover:bg-blue-50/40 p-6 text-center transition-all cursor-pointer disabled:opacity-60"
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-[#2563EB] mb-2">
                  {uploading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <UploadCloud className="h-5 w-5" />
                  )}
                </div>
                <p className="text-sm font-bold text-[#14213D]">
                  {uploading ? "Reading notice…" : "Click to upload circular"}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  PDF, DOCX, TXT, PNG, JPG, WEBP
                </p>
              </button>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="text-xs font-semibold text-[#14213D]">
                  Or paste notice text directly
                </label>
                <Textarea
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste the text of any school WhatsApp message or circular…"
                  rows={3}
                />
                <Button
                  type="button"
                  variant="green"
                  className="w-full"
                  disabled={uploading}
                  onClick={() => handleAnalyzeText()}
                >
                  {t.parent.analyzeBtn}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Saved & Sample Notices */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t.parent.previousNotices}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {notices.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    setActiveNoticeId(n.id);
                    setQaHistory([]);
                  }}
                  className={`w-full text-left rounded-xl border p-3 transition-all cursor-pointer ${
                    activeNotice?.id === n.id
                      ? "border-[#2563EB] bg-blue-50/50"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <FileText className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#14213D] line-clamp-2">
                        {n.title}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1">
                        {n.isSample && (
                          <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                            Sample
                          </span>
                        )}
                        <span className="text-[10px] text-slate-500">
                          {n.summary.importantDates.length} dates ·{" "}
                          {n.summary.actionChecklist.length} actions
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right column: Structured Explanation + Grounded Q&A */}
        <div className="lg:col-span-8 space-y-6">
          {activeNotice ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-500">
                  Viewing simplified explanation in{" "}
                  <strong className="text-[#14213D]">
                    {activeNotice.summary.language === "te" ? "Telugu" : "English"}
                  </strong>
                </span>
                {activeNotice.summary.language !== language && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    disabled={uploading}
                    onClick={() =>
                      handleAnalyzeText(activeNotice.extractedText, activeNotice.title)
                    }
                  >
                    Re-explain in {language === "te" ? "Telugu (తెలుగు)" : "English"}
                  </Button>
                )}
              </div>

              <NoticeExplanationCard
                notice={activeNotice}
                onToggleChecklist={handleToggleChecklist}
              />

              {/* Grounded Notice Q&A */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <MessageSquare className="h-4 w-4 text-[#2563EB]" />
                    {t.parent.askNoticeTitle}
                  </CardTitle>
                  <CardDescription>
                    Answers are strictly grounded in this uploaded notice. If a detail is missing, Vidya Mitra tells you clearly.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Suggested quick questions */}
                  <div className="flex flex-wrap gap-2">
                    {[
                      language === "te"
                        ? "చివరి తేదీ ఎప్పుడు?"
                        : "What is the last date to submit documents?",
                      language === "te"
                        ? "ఏ పత్రాలు తీసుకెళ్లాలి?"
                        : "What documents are required?",
                      language === "te"
                        ? "ఎంత ఫీజు కట్టాలి?"
                        : "Is there any exam fee mentioned?",
                    ].map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleAskNotice(prompt)}
                        className="rounded-full border border-slate-200 bg-slate-50 hover:border-[#2563EB] hover:bg-blue-50 px-3 py-1.5 text-xs font-medium text-[#14213D] cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>

                  {/* Q&A thread */}
                  {qaHistory.length > 0 && (
                    <div className="space-y-3">
                      {qaHistory.map((item, idx) => (
                        <div key={idx} className="space-y-2">
                          <div className="flex justify-end">
                            <div className="rounded-2xl rounded-tr-sm bg-[#14213D] px-4 py-2 text-xs font-medium text-white max-w-[85%]">
                              {item.question}
                            </div>
                          </div>
                          <div
                            className={`rounded-2xl border p-4 text-sm space-y-2 ${
                              item.groundedInDocument
                                ? "border-emerald-200 bg-emerald-50/50"
                                : "border-amber-200 bg-amber-50/60"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <Badge
                                variant={item.groundedInDocument ? "green" : "amber"}
                              >
                                {item.groundedInDocument ? (
                                  <>
                                    <CheckCircle2 className="h-3 w-3" /> Found in notice
                                  </>
                                ) : (
                                  <>
                                    <AlertTriangle className="h-3 w-3" /> Not in notice
                                  </>
                                )}
                              </Badge>
                              <SpeechControls
                                text={item.spokenSummary}
                                language={item.language}
                              />
                            </div>
                            <p className="text-[#14213D] leading-relaxed">{item.answer}</p>
                            {item.sourceExcerpt && (
                              <blockquote className="border-l-2 border-[#16A34A] pl-3 text-xs italic text-slate-600">
                                &ldquo;{item.sourceExcerpt}&rdquo;
                              </blockquote>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2">
                    <Input
                      value={qaInput}
                      onChange={(e) => setQaInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleAskNotice();
                      }}
                      placeholder={t.parent.askNoticePlaceholder}
                    />
                    <VoiceButton
                      size="sm"
                      onFinalTranscript={(text) => setQaInput(text)}
                    />
                    <Button
                      type="button"
                      onClick={() => handleAskNotice()}
                      disabled={qaLoading}
                    >
                      {qaLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      <span>Ask</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Original extracted text viewer */}
              <details className="rounded-2xl border border-slate-200 bg-white p-4 text-xs">
                <summary className="font-bold text-[#14213D] cursor-pointer">
                  View original extracted notice text
                </summary>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-slate-600 bg-slate-50 rounded-xl p-4 border border-slate-200 max-h-64 overflow-y-auto leading-relaxed">
                  {activeNotice.extractedText}
                </pre>
              </details>
            </>
          ) : (
            <Card className="p-10 text-center text-sm text-slate-500">
              Upload a school notice on the left to get started.
            </Card>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
