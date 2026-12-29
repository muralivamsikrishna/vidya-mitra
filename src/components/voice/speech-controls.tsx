"use client";

import React, { useEffect, useState } from "react";
import { Volume2, Square } from "lucide-react";
import {
  isSpeechSynthesisSupported,
  speakText,
  stopSpeaking,
} from "@/lib/voice/speech-service";
import { useApp } from "@/components/layout/app-providers";
import { getCopy } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Language } from "@/types";

export function SpeechControls({
  text,
  language: overrideLang,
  className,
  label,
}: {
  text: string;
  language?: Language;
  className?: string;
  label?: string;
}) {
  const { language: appLang, toast } = useApp();
  const lang = overrideLang ?? appLang;
  const t = getCopy(lang);
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(isSpeechSynthesisSupported());
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleToggle = () => {
    if (!supported) {
      toast("Text-to-speech is not supported in this browser.", "info");
      return;
    }

    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }

    const result = speakText({
      text,
      language: lang,
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });

    if (result.usedFallbackVoice) {
      toast(
        "No Telugu voice is installed on this device; reading with the default browser voice.",
        "info"
      );
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
        speaking
          ? "border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
          : "border-blue-200 bg-blue-50 text-[#2563EB] hover:bg-blue-100",
        className
      )}
      aria-label={speaking ? t.voice.stopAudio : t.voice.readAloud}
    >
      {speaking ? (
        <>
          <Square className="h-3.5 w-3.5 fill-current" />
          <span>{t.voice.stopAudio}</span>
        </>
      ) : (
        <>
          <Volume2 className="h-3.5 w-3.5" />
          <span>{label || t.voice.readAloud}</span>
        </>
      )}
    </button>
  );
}
