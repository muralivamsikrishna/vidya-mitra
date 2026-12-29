"use client";

import React from "react";
import {
  FileText,
  CalendarDays,
  CheckSquare,
  Square,
  AlertCircle,
  ClipboardList,
  Sparkles,
  Info,
} from "lucide-react";
import type { SchoolNoticeRecord } from "@/types";
import { Badge } from "@/components/ui/badge";
import { SpeechControls } from "@/components/voice/speech-controls";
import { cn } from "@/lib/utils";

export function NoticeExplanationCard({
  notice,
  onToggleChecklist,
}: {
  notice: SchoolNoticeRecord;
  onToggleChecklist: (itemId: string) => void;
}) {
  const { summary } = notice;
  const isTe = summary.language === "te";
  const doneCount = summary.actionChecklist.filter((i) => i.completed).length;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <Badge variant={summary.mode === "live" ? "green" : "amber"}>
              <Sparkles className="h-3 w-3" />
              {summary.mode === "live" ? "Live Gemini AI" : "Demo Extraction"}
            </Badge>
            {notice.isSample && <Badge variant="slate">Sample AP Circular</Badge>}
            <Badge variant="default">{isTe ? "తెలుగు" : "English"}</Badge>
          </div>
          <h3 className="text-lg font-bold text-[#14213D]">{notice.title}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{notice.fileName}</p>
        </div>
        <SpeechControls
          text={summary.spokenSummary}
          language={summary.language}
          label={isTe ? "నోటీసును వినండి" : "Listen aloud"}
        />
      </div>

      {/* 1. What This Notice Says */}
      <section className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
        <h4 className="flex items-center gap-2 text-sm font-bold text-[#14213D]">
          <FileText className="h-4 w-4 text-[#2563EB]" />
          {isTe ? "1. ఈ నోటీసు ఏమి చెబుతోంది" : "1. What This Notice Says"}
        </h4>
        <p className="mt-2 text-sm text-[#14213D] leading-relaxed">
          {summary.whatItSays}
        </p>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {/* 2. Important Information */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#14213D]">
            <Info className="h-4 w-4 text-[#2563EB]" />
            {isTe ? "2. ముఖ్యమైన సమాచారం" : "2. Important Information"}
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {summary.importantInfo.map((info, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] mt-2 shrink-0" />
                <span>{info}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 3. What You Need to Do */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#14213D]">
            <ClipboardList className="h-4 w-4 text-[#16A34A]" />
            {isTe ? "3. మీరు చేయాల్సింది" : "3. What You Need to Do"}
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-[#14213D]">
            {summary.whatToDo.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-[10px] font-bold text-white mt-0.5">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 4. Important Dates & Required Documents */}
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#14213D]">
            <CalendarDays className="h-4 w-4 text-amber-600" />
            {isTe ? "4. ముఖ్యమైన తేదీలు & గడువులు" : "4. Important Dates"}
          </h4>
          {summary.importantDates.length === 0 ? (
            <p className="mt-2.5 text-xs text-slate-500">
              {isTe
                ? "ఈ నోటీసులో ప్రత్యేక తేదీలు కనుగొనబడలేదు."
                : "No explicit dates were found in this notice."}
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {summary.importantDates.map((d, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "rounded-xl border px-3 py-2.5 text-xs flex items-center justify-between gap-2",
                    d.isDeadline
                      ? "border-red-200 bg-red-50/70"
                      : "border-slate-200 bg-slate-50"
                  )}
                >
                  <span className="font-medium text-[#14213D]">{d.label}</span>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2 py-0.5 font-bold",
                      d.isDeadline
                        ? "bg-red-100 text-red-700"
                        : "bg-white border border-slate-200 text-[#14213D]"
                    )}
                  >
                    {d.date}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#14213D]">
            <FileText className="h-4 w-4 text-[#14213D]" />
            {isTe ? "అవసరమైన పత్రాలు" : "Required Documents"}
          </h4>
          {summary.requiredDocuments.length === 0 ? (
            <p className="mt-2.5 text-xs text-slate-500">
              {isTe
                ? "ఈ నోటీసులో ప్రత్యేక పత్రాలు ప్రస్తావించబడలేదు."
                : "No specific documents were explicitly listed in this notice."}
            </p>
          ) : (
            <ul className="mt-3 space-y-2 text-xs text-slate-700">
              {summary.requiredDocuments.map((doc, idx) => (
                <li
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-medium text-[#14213D]"
                >
                  {doc}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* 5. Action Checklist */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#14213D]">
            <CheckSquare className="h-4 w-4 text-[#16A34A]" />
            {isTe ? "5. మీ కార్యాచరణ చెక్‌లిస్ట్" : "5. Your Action Checklist"}
          </h4>
          <span className="text-xs font-semibold text-slate-500">
            {doneCount} / {summary.actionChecklist.length} done
          </span>
        </div>
        <div className="space-y-2">
          {summary.actionChecklist.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onToggleChecklist(item.id)}
              className={cn(
                "w-full text-left flex items-start gap-3 rounded-xl border p-3 transition-all cursor-pointer",
                item.completed
                  ? "border-emerald-200 bg-emerald-50/50 text-slate-500 line-through"
                  : "border-slate-200 bg-slate-50/50 hover:border-[#2563EB]/40 text-[#14213D]"
              )}
            >
              {item.completed ? (
                <CheckSquare className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
              ) : (
                <Square className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
              )}
              <span className="flex-1 text-sm">{item.task}</span>
              <div className="flex items-center gap-1.5 shrink-0">
                {item.dueBy && (
                  <span className="rounded-full bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-600 no-underline">
                    {item.dueBy}
                  </span>
                )}
                {item.priority === "high" && !item.completed && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                    High
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Transparency / Missing Information Note */}
      {summary.missingInfoNote && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950 flex items-start gap-2.5">
          <AlertCircle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">
              {isTe ? "నోటీసులో లేని సమాచారం: " : "Not specified in this notice: "}
            </span>
            {summary.missingInfoNote}
          </div>
        </div>
      )}
    </div>
  );
}
