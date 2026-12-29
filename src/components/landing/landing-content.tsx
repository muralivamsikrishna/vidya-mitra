"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  FileText,
  Mic,
  BarChart3,
  CheckCircle2,
  ShieldCheck,
  Languages,
  Users,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroPreview } from "@/components/landing/hero-preview";
import { Button } from "@/components/ui/button";
import { useApp } from "@/components/layout/app-providers";
import { getCopy } from "@/lib/i18n";

export function LandingContent() {
  const { language } = useApp();
  const t = getCopy(language);

  const pillars = [
    {
      title: language === "te" ? "వ్యక్తిగతీకరించిన విద్యార్థి అభ్యసనం" : "Personalized Student Learning",
      description:
        language === "te"
          ? "సమాధానాన్ని మాత్రమే ఇవ్వదు — అసలు సమస్యను అర్థం చేసుకోవడానికి అవసరమైన పూర్వ భావనలను పరీక్షించి, లోపాలను గుర్తించి నేర్పిస్తుంది."
          : "Goes beyond answering questions. Checks prerequisite concepts from real student answers, identifies foundational gaps, and teaches them step by step.",
      icon: Brain,
      href: "/tutor",
      cta: language === "te" ? "AI ట్యూటర్ తెరవండి" : "Try AI Tutor",
      color: "bg-blue-50 text-[#2563EB] border-blue-100",
    },
    {
      title: language === "te" ? "తల్లిదండ్రులు–పాఠశాల సమాచార వారధి" : "Parent–School Communication",
      description:
        language === "te"
          ? "PDF, DOCX లేదా ఫోటో నోటీసును అప్‌లోడ్ చేసి సులభమైన తెలుగు లేదా ఇంగ్లీష్ వివరణ, తేదీలు, అవసరమైన పత్రాలు మరియు చెక్‌లిస్ట్ పొందండి."
          : "Upload PDFs, DOCX files, or notice photos to receive plain-language Telugu or English summaries, deadlines, required documents, and grounded Q&A.",
      icon: FileText,
      href: "/parent",
      cta: language === "te" ? "నోటీసు అప్‌లోడ్ చేయండి" : "Understand a Notice",
      color: "bg-emerald-50 text-[#16A34A] border-emerald-100",
    },
    {
      title: language === "te" ? "వాయిస్-ఫస్ట్ అందుబాటు" : "Voice-First Accessibility",
      description:
        language === "te"
          ? "తెలుగు మరియు ఇంగ్లీష్‌లో మాట్లాడి ప్రశ్నలు అడగండి, AI వివరణలను వినండి. టైపింగ్ కష్టమైన కుటుంబాల కోసం సులభమైన అనుభవం."
          : "Ask questions by speaking in Telugu or English and listen to spoken explanations via Web Speech APIs — with clean text fallback everywhere.",
      icon: Mic,
      href: "/tutor",
      cta: language === "te" ? "వాయిస్ ప్రయత్నించండి" : "Try Voice Mode",
      color: "bg-amber-50 text-amber-700 border-amber-200",
    },
    {
      title: language === "te" ? "విద్యా ప్రభావం & పర్యవేక్షణ" : "Educational Impact Analytics",
      description:
        language === "te"
          ? "పాఠశాలలు మరియు అధికారుల కోసం అభ్యసన లోపాలు, భాషా వినియోగం మరియు తల్లిదండ్రుల భాగస్వామ్యంపై స్పష్టమైన డెమో డాష్‌బోర్డ్."
          : "Equip educators and administrators with visibility into foundational gaps, language trends, and parent communication — clearly labelled demo data.",
      icon: BarChart3,
      href: "/admin",
      cta: language === "te" ? "డాష్‌బోర్డ్ చూడండి" : "View Impact Dashboard",
      color: "bg-slate-100 text-[#14213D] border-slate-200",
    },
  ];

  const studentSteps =
    language === "te"
      ? ["అడగండి", "అర్థం చేసుకోండి", "లోపం గుర్తించండి", "నేర్చుకోండి", "మెరుగుపడండి"]
      : ["Ask", "Understand", "Identify Gaps", "Learn", "Improve"];

  const parentSteps =
    language === "te"
      ? ["నోటీసు అప్‌లోడ్", "అర్థం చేసుకోండి", "ప్రశ్నలు అడగండి", "చర్య తీసుకోండి"]
      : ["Upload Notice", "Understand", "Ask Questions", "Take Action"];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F5F7FB]">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-slate-200/70 bg-white vm-grid-pattern">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-6 space-y-6"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-[#2563EB]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {t.hero.badge}
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#14213D] leading-[1.12]">
                  {t.hero.title}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button asChild size="lg" variant="default">
                    <Link href="/student">
                      {t.hero.primaryCta}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href="/parent">
                      {t.hero.secondaryCta}
                    </Link>
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Languages className="h-4 w-4 text-[#2563EB]" />
                    Telugu & English
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mic className="h-4 w-4 text-[#16A34A]" />
                    Voice-First Interface
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#14213D]" />
                    Evidence-Based & Grounded
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="lg:col-span-6"
              >
                <HeroPreview />
              </motion.div>
            </div>
          </div>
        </section>

        {/* FOUR PILLARS SECTION */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#14213D]">
              {t.pillarsTitle}
            </h2>
            <p className="mt-3 text-slate-600">{t.pillarsSubtitle}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-[0_2px_12px_-4px_rgba(20,33,61,0.06)] transition-all hover:shadow-lg hover:border-blue-200 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${pillar.color}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-[#14213D]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      href={pillar.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] group-hover:gap-2.5 transition-all"
                    >
                      {pillar.cta}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="border-y border-slate-200/80 bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#14213D]">
                {t.howItWorksTitle}
              </h2>
            </div>

            <div className="space-y-8">
              {/* Student Journey */}
              <div className="rounded-2xl border border-blue-100 bg-blue-50/40 p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-[#2563EB] mb-5">
                  <GraduationCap className="h-5 w-5" />
                  {t.studentJourney}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                  {studentSteps.map((step, idx) => (
                    <div
                      key={step}
                      className="relative flex items-center gap-3 sm:flex-col sm:items-start rounded-xl border border-blue-100 bg-white p-4 shadow-xs"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
                        {idx + 1}
                      </span>
                      <span className="text-sm font-bold text-[#14213D]">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Parent Journey */}
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-[#16A34A] mb-5">
                  <Users className="h-5 w-5" />
                  {t.parentJourney}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  {parentSteps.map((step, idx) => (
                    <div
                      key={step}
                      className="flex items-center gap-3 sm:flex-col sm:items-start rounded-xl border border-emerald-100 bg-white p-4 shadow-xs"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-xs font-bold text-white">
                        {idx + 1}
                      </span>
                      <span className="text-sm font-bold text-[#14213D]">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* IMPACT & ABOUT SECTION */}
        <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-800">
                Built for Inclusive Education
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#14213D]">
                {language === "te"
                  ? "కేవలం చాట్‌బాట్ కాదు — నమ్మకమైన విద్యా సహాయకుడు"
                  : "Not Just Another Chatbot — A Grounded Learning Ecosystem"}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {language === "te"
                  ? "విద్యా మిత్ర విద్యార్థుల వాస్తవ జవాబుల ఆధారంగా మాత్రమే అభ్యసన లోపాలను గుర్తిస్తుంది. అలాగే తల్లిదండ్రులకు పాఠశాల నోటీసులో ఉన్న సమాచారాన్ని మాత్రమే స్పష్టంగా వివరిస్తుంది — ఎప్పుడూ ఊహించి చెప్పదు."
                  : "Most chatbots hand over a final answer and move on. Vidya Mitra diagnoses why a student is stuck using actual assessment evidence, and translates dense English circulars into clear, verifiable checklists for Telugu-speaking parents."}
              </p>
              <ul className="space-y-2.5 text-sm text-[#14213D]">
                {[
                  "Never guesses student mastery without evidence from their answer",
                  "Never invents dates, fees, or phone numbers absent from a school notice",
                  "Designed for low digital literacy with big buttons and voice playback",
                  "Minimal personal data collection and Row Level Security in Supabase",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {[
                { label: "Core Pillars", value: "4", sub: "Student · Parent · Voice · Impact" },
                { label: "Languages", value: "2", sub: "Telugu (తెలుగు) & English" },
                { label: "AI Modules", value: "8", sub: "Tutoring, gaps, OCR, Q&A" },
                { label: "Demo Transparency", value: "100%", sub: "Live vs Demo clearly badged" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="text-3xl font-extrabold text-[#2563EB]">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#14213D]">
                    {stat.label}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
          <div className="rounded-3xl bg-[#14213D] px-6 py-12 sm:px-12 sm:py-14 text-center text-white relative overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#2563EB]/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#16A34A]/25 blur-3xl" />
            <div className="relative max-w-2xl mx-auto space-y-5">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {language === "te"
                  ? "విద్యా మిత్రను ఇప్పుడే అనుభవించండి"
                  : "Experience Vidya Mitra Today"}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base">
                {language === "te"
                  ? "విద్యార్థి, తల్లిదండ్రులు లేదా ఉపాధ్యాయుడిగా ప్రారంభించండి."
                  : "Choose your role and explore live AI tutoring, prerequisite gap diagnosis, or bilingual notice understanding."}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Button asChild size="lg" variant="amber">
                  <Link href="/get-started">
                    {t.nav.getStarted}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" className="bg-white/10 text-white hover:bg-white/20 border border-white/20">
                  <Link href="/admin">
                    Explore Impact Dashboard
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
