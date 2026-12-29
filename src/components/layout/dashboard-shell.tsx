"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MessageSquareHeart,
  FileText,
  BarChart3,
  Globe,
  Menu,
  X,
  Sparkles,
  Home,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { useApp } from "./app-providers";
import { cn } from "@/lib/utils";
import { getCopy } from "@/lib/i18n";

export function DashboardShell({
  children,
  title,
  subtitle,
  actions,
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  const pathname = usePathname();
  const { language, setLanguage, status } = useApp();
  const t = getCopy(language);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { href: "/student", label: language === "te" ? "విద్యార్థి కేంద్రం" : "Student Hub", icon: LayoutDashboard },
    { href: "/tutor", label: language === "te" ? "AI ట్యూటర్" : "AI Tutor", icon: MessageSquareHeart },
    { href: "/parent", label: language === "te" ? "తల్లిదండ్రుల వారధి" : "Parent Bridge", icon: FileText },
    { href: "/admin", label: language === "te" ? "ప్రభావ డాష్‌బోర్డ్" : "Impact Dashboard", icon: BarChart3 },
  ];

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#14213D] text-white p-5">
      <div>
        <Link href="/" className="block mb-8">
          <BrandLogo inverted subtitle="AP School Education" />
        </Link>

        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 mb-2">
          Workspaces
        </div>
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 border-t border-white/10 pt-5 space-y-1.5">
          <Link
            href="/"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Home className="h-4 w-4" />
            <span>{language === "te" ? "హోమ్ పేజీ" : "Landing Page"}</span>
          </Link>
          <Link
            href="/auth"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>{status.supabaseConfigured ? "Account / Sign In" : "Auth (Optional)"}</span>
          </Link>
        </div>
      </div>

      {/* Mode Indicator Card */}
      <div className="rounded-xl border border-white/15 bg-white/5 p-3.5 text-xs">
        <div className="flex items-center gap-2 font-semibold">
          <span
            className={cn(
              "h-2 w-2 rounded-full",
              status.geminiConfigured ? "bg-[#16A34A]" : "bg-[#F4B942]"
            )}
          />
          <span>
            {status.geminiConfigured ? "Live Gemini AI" : "Demo Mode Active"}
          </span>
        </div>
        <p className="mt-1.5 text-slate-300 leading-relaxed">
          {status.geminiConfigured
            ? `Model: ${status.modelName}`
            : "Add GEMINI_API_KEY in .env.local for live AI responses."}
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F5F7FB]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 h-full shadow-2xl">{SidebarContent}</div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="flex-1 bg-slate-900/50 backdrop-blur-xs"
            aria-label="Close menu"
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Status Banner */}
        <div
          className={cn(
            "px-4 sm:px-6 py-1.5 text-xs font-medium flex items-center justify-center gap-2 border-b",
            status.geminiConfigured
              ? "bg-emerald-50 text-emerald-800 border-emerald-200/70"
              : "bg-amber-50 text-amber-900 border-amber-200/80"
          )}
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          <span>{status.geminiConfigured ? t.modeBannerLive : t.modeBannerDemo}</span>
        </div>

        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden rounded-lg p-2 text-[#14213D] hover:bg-slate-100 cursor-pointer"
                aria-label="Open sidebar"
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-bold text-[#14213D] truncate">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs sm:text-sm text-slate-500 truncate">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {actions}
              <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5">
                <Globe className="ml-1.5 mr-0.5 h-3.5 w-3.5 text-slate-500 hidden sm:block" />
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer",
                    language === "en"
                      ? "bg-white text-[#14213D] shadow-sm"
                      : "text-slate-500 hover:text-[#14213D]"
                  )}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage("te")}
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer",
                    language === "te"
                      ? "bg-white text-[#14213D] shadow-sm"
                      : "text-slate-500 hover:text-[#14213D]"
                  )}
                >
                  తెలుగు
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
