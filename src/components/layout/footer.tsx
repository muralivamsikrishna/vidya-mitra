"use client";

import React from "react";
import Link from "next/link";
import { BrandLogo } from "./brand-logo";
import { useApp } from "./app-providers";

export function Footer() {
  const { language } = useApp();

  return (
    <footer className="border-t border-slate-200 bg-[#14213D] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <BrandLogo inverted subtitle="AI Education Ecosystem" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              {language === "te"
                ? "ఆంధ్రప్రదేశ్ పాఠశాల విద్యా వ్యవస్థ కోసం రూపొందించబడిన వాయిస్-ఫస్ట్, తెలుగు & ఇంగ్లీష్ AI విద్యా సహాయకుడు."
                : "A voice-first, bilingual (Telugu & English) educational platform built for students, parents, teachers, and administrators across the Andhra Pradesh School Education ecosystem."}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
              Telugu & English · Privacy-First Design
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Platform</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/student" className="hover:text-white transition-colors">Student Dashboard</Link></li>
              <li><Link href="/tutor" className="hover:text-white transition-colors">AI Diagnostic Tutor</Link></li>
              <li><Link href="/parent" className="hover:text-white transition-colors">Parent Notice Bridge</Link></li>
              <li><Link href="/admin" className="hover:text-white transition-colors">Impact Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Resources</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/get-started" className="hover:text-white transition-colors">Role Onboarding</Link></li>
              <li><Link href="/auth" className="hover:text-white transition-colors">Sign In (Optional)</Link></li>
              <li className="text-slate-400">contact@vidyamitra.edu.example</li>
              <li className="text-xs text-slate-400 pt-1">
                Hackathon Edition · Demo metrics clearly labelled
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>© 2026 Vidya Mitra. Built for inclusive learning.</span>
          <span>Powered by Next.js, Gemini AI & Web Speech APIs</span>
        </div>
      </div>
    </footer>
  );
}
