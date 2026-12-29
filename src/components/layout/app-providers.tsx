"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import type { AppStatusResponse, Language, UserRole } from "@/types";

interface ToastItem {
  id: string;
  message: string;
  tone: "success" | "error" | "info";
}

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  status: AppStatusResponse;
  toast: (message: string, tone?: ToastItem["tone"]) => void;
}

const DEFAULT_STATUS: AppStatusResponse = {
  geminiConfigured: false,
  supabaseConfigured: false,
  modelName: "demo-engine",
  modeLabel: "Demonstration Mode",
};

const AppContext = createContext<AppContextValue>({
  language: "en",
  setLanguage: () => {},
  role: "student",
  setRole: () => {},
  status: DEFAULT_STATUS,
  toast: () => {},
});

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [role, setRoleState] = useState<UserRole>("student");
  const [status, setStatus] = useState<AppStatusResponse>(DEFAULT_STATUS);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem("vm_lang");
      if (savedLang === "en" || savedLang === "te") setLanguageState(savedLang);
      const savedRole = window.localStorage.getItem("vm_role");
      if (savedRole === "student" || savedRole === "parent" || savedRole === "admin") {
        setRoleState(savedRole);
      }
    } catch {
      // Ignore storage access errors
    }

    fetch("/api/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: AppStatusResponse | null) => {
        if (data) setStatus(data);
      })
      .catch(() => {
        // Keep safe default demo status
      });
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem("vm_lang", lang);
    } catch {}
  }, []);

  const setRole = useCallback((nextRole: UserRole) => {
    setRoleState(nextRole);
    try {
      window.localStorage.setItem("vm_role", nextRole);
    } catch {}
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback((message: string, tone: ToastItem["tone"] = "info") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  return (
    <AppContext.Provider
      value={{ language, setLanguage, role, setRole, status, toast }}
    >
      <div data-lang={language}>{children}</div>
      {/* Toast Notification Stack */}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-2.5 rounded-xl border p-3.5 shadow-lg text-sm font-medium transition-all ${
              t.tone === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                : t.tone === "error"
                ? "bg-red-50 border-red-200 text-red-900"
                : "bg-[#14213D] border-[#1E325C] text-white"
            }`}
          >
            {t.tone === "success" ? (
              <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#16A34A]" />
            ) : t.tone === "error" ? (
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-red-600" />
            ) : (
              <Info className="h-4 w-4 mt-0.5 shrink-0 text-[#F4B942]" />
            )}
            <span className="flex-1 leading-snug">{t.message}</span>
            <button
              onClick={() => dismissToast(t.id)}
              className="opacity-70 hover:opacity-100 cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
