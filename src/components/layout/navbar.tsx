"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Globe, Menu, X, ArrowRight } from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { useApp } from "./app-providers";
import { getCopy } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { language, setLanguage } = useApp();
  const t = getCopy(language);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/#top", label: t.nav.home },
    { href: "/student", label: t.nav.students },
    { href: "/parent", label: t.nav.parents },
    { href: "/admin", label: t.nav.impact },
    { href: "/#about", label: t.nav.about },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="focus:outline-none">
          <BrandLogo subtitle={language === "te" ? "విద్యా మిత్ర" : "AP Education AI"} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#14213D]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5">
            <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-slate-500" />
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                language === "en"
                  ? "bg-white text-[#14213D] shadow-sm"
                  : "text-slate-500 hover:text-[#14213D]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("te")}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                language === "te"
                  ? "bg-white text-[#14213D] shadow-sm"
                  : "text-slate-500 hover:text-[#14213D]"
              }`}
            >
              తెలుగు
            </button>
          </div>

          <Button asChild variant="navy" size="sm">
            <Link href="/get-started">
              {t.nav.getStarted}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setLanguage(language === "en" ? "te" : "en")}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-[#14213D] cursor-pointer"
          >
            {language === "en" ? "తెలుగు" : "EN"}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg p-2 text-[#14213D] hover:bg-slate-100 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#14213D] hover:bg-slate-50"
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-2 w-full" variant="navy">
              <Link href="/get-started" onClick={() => setMobileOpen(false)}>
                {t.nav.getStarted}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
