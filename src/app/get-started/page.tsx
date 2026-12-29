"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  GraduationCap,
  Users,
  BarChart3,
  ArrowRight,
  Mic,
  FileText,
  Brain,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { useApp } from "@/components/layout/app-providers";
import type { UserRole } from "@/types";

export default function GetStartedPage() {
  const router = useRouter();
  const { setRole, language } = useApp();

  const selectRole = (role: UserRole, href: string) => {
    setRole(role);
    router.push(href);
  };

  const roles = [
    {
      role: "student" as UserRole,
      href: "/student",
      title: language === "te" ? "విద్యార్థి" : "Student",
      subtitle:
        language === "te"
          ? "సందేహాలను అడగండి, పూర్వ భావనలను నేర్చుకోండి & అభ్యాసం చేయండి"
          : "Ask questions by voice or text, uncover missing prerequisites, and master concepts.",
      icon: GraduationCap,
      accent: "bg-blue-50 text-[#2563EB] border-blue-200",
      highlights: [
        { icon: Brain, text: "Prerequisite gap diagnosis" },
        { icon: Mic, text: "Telugu & English voice tutor" },
      ],
    },
    {
      role: "parent" as UserRole,
      href: "/parent",
      title: language === "te" ? "తల్లిదండ్రులు / సంరక్షకులు" : "Parent / Guardian",
      subtitle:
        language === "te"
          ? "పాఠశాల నోటీసులను సులభంగా అర్థం చేసుకోండి & చెక్‌లిస్ట్ పొందండి"
          : "Upload school circulars to get plain explanations, deadlines, and action checklists.",
      icon: Users,
      accent: "bg-emerald-50 text-[#16A34A] border-emerald-200",
      highlights: [
        { icon: FileText, text: "PDF, DOCX & notice image support" },
        { icon: Mic, text: "Ask questions & listen aloud" },
      ],
    },
    {
      role: "admin" as UserRole,
      href: "/admin",
      title: language === "te" ? "ఉపాధ్యాయుడు / అధికారి" : "Teacher / Administrator",
      subtitle:
        language === "te"
          ? "అభ్యసన లోపాల విశ్లేషణ & విద్యా ప్రభావ డాష్‌బోర్డ్ చూడండి"
          : "Monitor foundational gaps, language trends, and parent communication impact.",
      icon: BarChart3,
      accent: "bg-amber-50 text-amber-800 border-amber-200",
      highlights: [
        { icon: BarChart3, text: "Visual Recharts analytics" },
        { icon: Brain, text: "Clearly labelled demo metrics" },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-14">
        <div className="w-full max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#14213D]">
              {language === "te"
                ? "మీ పాత్రను ఎంచుకోండి"
                : "How will you use Vidya Mitra?"}
            </h1>
            <p className="mt-2.5 text-slate-600">
              {language === "te"
                ? "మీకు తగిన డాష్‌బోర్డ్‌ను వెంటనే తెరవడానికి ఒక ఎంపికపై క్లిక్ చేయండి."
                : "Choose your workspace to start right away — no account required in Demo Mode."}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {roles.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.role}
                  type="button"
                  onClick={() => selectRole(item.role, item.href)}
                  className="group text-left rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#2563EB] hover:shadow-lg flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${item.accent}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="mt-4 text-xl font-bold text-[#14213D]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.subtitle}
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-slate-600">
                      {item.highlights.map((h) => {
                        const HIcon = h.icon;
                        return (
                          <li key={h.text} className="flex items-center gap-2">
                            <HIcon className="h-3.5 w-3.5 text-[#2563EB]" />
                            <span>{h.text}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] group-hover:gap-2.5 transition-all">
                    <span>Open Workspace</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
