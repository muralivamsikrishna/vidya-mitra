"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";
import {
  createRecognitionSession,
  isSpeechRecognitionSupported,
  type SpeechRecognitionLike,
} from "@/lib/voice/speech-service";
import { useApp } from "@/components/layout/app-providers";
import { getCopy } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function VoiceButton({
  onFinalTranscript,
  onInterimTranscript,
  size = "md",
  className,
  label,
}: {
  onFinalTranscript: (text: string) => void;
  onInterimTranscript?: (text: string) => void;
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}) {
  const { language, toast } = useApp();
  const t = getCopy(language);
  const [supported, setSupported] = useState(true);
  const [listening, setListening] = useState(false);
  const recRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    setSupported(isSpeechRecognitionSupported());
    return () => {
      try {
        recRef.current?.abort();
      } catch {}
    };
  }, []);

  const toggleListening = () => {
    if (!supported) {
      toast(t.voice.unsupported, "info");
      return;
    }

    if (listening) {
      recRef.current?.stop();
      setListening(false);
      return;
    }

    const session = createRecognitionSession({
      language,
      onTranscript: (text, isFinal) => {
        if (isFinal) {
          onFinalTranscript(text);
          onInterimTranscript?.("");
        } else {
          onInterimTranscript?.(text);
        }
      },
      onError: (_code, message) => {
        toast(message, "error");
        setListening(false);
      },
      onEnd: () => {
        setListening(false);
      },
    });

    if (!session) {
      toast(t.voice.unsupported, "info");
      return;
    }

    recRef.current = session;
    try {
      setListening(true);
      session.start();
    } catch {
      setListening(false);
      toast(t.voice.micDenied, "error");
    }
  };

  const sizeClass =
    size === "sm"
      ? "h-9 px-3 text-xs"
      : size === "lg"
      ? "h-12 px-5 text-sm"
      : "h-10 px-3.5 text-sm";

  return (
    <div className="relative inline-flex items-center">
      {listening && (
        <span className="vm-listening-ring pointer-events-none absolute inset-0 rounded-xl bg-red-500/40" />
      )}
      <button
        type="button"
        onClick={toggleListening}
        aria-pressed={listening}
        title={listening ? t.voice.stopListening : t.voice.startListening}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all cursor-pointer",
          sizeClass,
          listening
            ? "bg-red-600 text-white shadow-md hover:bg-red-700"
            : supported
            ? "bg-[#14213D] text-white hover:bg-[#1E325C]"
            : "bg-slate-200 text-slate-600 hover:bg-slate-300",
          className
        )}
      >
        {listening ? (
          <MicOff className="h-4 w-4 shrink-0" />
        ) : (
          <Mic className="h-4 w-4 shrink-0" />
        )}
        <span>
          {listening
            ? t.voice.listening
            : label || t.voice.startListening}
        </span>
      </button>
    </div>
  );
}
