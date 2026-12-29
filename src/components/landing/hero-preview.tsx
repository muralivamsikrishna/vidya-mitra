"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  Volume2,
  FileText,
  Sparkles,
  Brain,
  CalendarDays,
} from "lucide-react";
import { useApp } from "@/components/layout/app-providers";

export function HeroPreview() {
  const { language } = useApp();
  const [tab, setTab] = useState<"student" | "parent">("student");

  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Subtle glow backdrop */}
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#2563EB]/15 via-[#16A34A]/10 to-[#F4B942]/15 blur-2xl" />

      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-20px_rgba(20,33,61,0.22)]">
        {/* Window bar */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F4B942]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
          </div>
          <div className="inline-flex rounded-lg bg-slate-200/70 p-0.5 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setTab("student")}
              className={`rounded-md px-2.5 py-1 transition-all cursor-pointer ${
                tab === "student"
                  ? "bg-white text-[#14213D] shadow-xs"
                  : "text-slate-600 hover:text-[#14213D]"
              }`}
            >
              {language === "te" ? "విద్యార్థి ట్యూటర్" : "Student Tutor"}
            </button>
            <button
              type="button"
              onClick={() => setTab("parent")}
              className={`rounded-md px-2.5 py-1 transition-all cursor-pointer ${
                tab === "parent"
                  ? "bg-white text-[#14213D] shadow-xs"
                  : "text-slate-600 hover:text-[#14213D]"
              }`}
            >
              {language === "te" ? "తల్లిదండ్రుల నోటీసు" : "Parent Notice"}
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {tab === "student" ? (
            <div className="space-y-4">
              {/* Student question */}
              <div className="flex justify-end">
                <div className="rounded-2xl rounded-tr-sm bg-[#14213D] px-4 py-2.5 text-sm text-white max-w-[85%]">
                  {language === "te"
                    ? "x² యొక్క అవకలజం 2x ఎందుకు అవుతుంది?"
                    : "Why is the derivative of x² equal to 2x?"}
                </div>
              </div>

              {/* Diagnostic prerequisite flow */}
              <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB]">
                    <Brain className="h-3.5 w-3.5" />
                    {language === "te" ? "పూర్వ జ్ఞాన పరీక్ష" : "Prerequisite Check"}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white border border-blue-200 px-2 py-0.5 text-[10px] font-semibold text-[#14213D]">
                    <Volume2 className="h-3 w-3 text-[#2563EB]" />
                    {language === "te" ? "వాయిస్" : "TE / EN"}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[11px]">
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-2 font-medium text-amber-900">
                    <div className="flex items-center gap-1 font-bold text-amber-700 mb-0.5">
                      <AlertTriangle className="h-3 w-3" /> Gap
                    </div>
                    (x + h)²
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-2 font-medium text-slate-700">
                    <div className="text-[10px] text-slate-400 font-semibold mb-0.5">Step 2</div>
                    Slope Δy/Δx
                  </div>
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2 font-medium text-emerald-900">
                    <div className="flex items-center gap-1 font-bold text-[#16A34A] mb-0.5">
                      <CheckCircle2 className="h-3 w-3" /> Goal
                    </div>
                    d/dx(x²)=2x
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-slate-200/80 p-3 text-xs text-slate-700 leading-relaxed">
                  <div className="font-bold text-[#14213D] mb-1">
                    {language === "te"
                      ? "గుర్తించిన లోపం → చిన్న పాఠం"
                      : "Example Gap Caught → Mini-Lesson"}
                  </div>
                  {language === "te"
                    ? "(x + h)² లో మధ్య పదం 2xh తప్పక ఉంటుంది. ఆ 2xh పదమే h → 0 అయినప్పుడు 2x అవుతుంది!"
                    : "Most students forget the middle term 2xh in (x + h)². When we divide by h and shrink h → 0, 2x is what remains."}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-[#2563EB]">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-[#14213D] truncate">
                    ZP_High_School_SA1_Circular.pdf
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {language === "te"
                      ? "సులభమైన తెలుగు వివరణ & చెక్‌లిస్ట్"
                      : "Grounded explanation · Zero invented facts"}
                  </p>
                </div>
                <Sparkles className="h-4 w-4 text-[#F4B942]" />
              </div>

              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4 space-y-2.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-[#16A34A]">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {language === "te" ? "ముఖ్యమైన తేదీలు" : "Important Dates Extracted"}
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-emerald-100">
                  <span className="font-medium text-[#14213D]">
                    {language === "te" ? "పేరెంట్-టీచర్ మీటింగ్ & హాల్ టికెట్" : "PTM & Hall Ticket"}
                  </span>
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                    2 Jan 2027
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-emerald-100">
                  <span className="font-medium text-[#14213D]">
                    {language === "te" ? "స్కాలర్‌షిప్ పత్రాల చివరి తేదీ" : "Scholarship Docs Due"}
                  </span>
                  <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700">
                    8 Jan 2027
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-700 px-1">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <span>Carry Aadhaar card, Income Certificate & 2 photos</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <span>No mobile phones or smartwatches in exam hall</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
