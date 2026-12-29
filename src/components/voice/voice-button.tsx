"use client";

import React, { useEffect, useRef, useState } from "react";
import { Loader2, Mic, MicOff } from "lucide-react";
import {
  createRecognitionSession,
  isMediaRecorderSupported,
  isSpeechRecognitionPreferred,
  isSpeechRecognitionSupported,
  markSpeechRecognitionUnreliable,
  startMediaRecorderSession,
  transcribeAudioBlob,
  type MediaRecorderSession,
  type SpeechRecognitionLike,
} from "@/lib/voice/speech-service";
import { useApp } from "@/components/layout/app-providers";
import { getCopy } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type VoiceState = "idle" | "listening" | "processing";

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
  const [voiceState, setVoiceState] = useState<VoiceState>("idle");
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const mediaSessionRef = useRef<MediaRecorderSession | null>(null);
  const switchingToFallbackRef = useRef(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    setSupported(isSpeechRecognitionSupported() || isMediaRecorderSupported());
    return () => {
      mountedRef.current = false;
      try {
        recRef.current?.abort();
      } catch {}
      try {
        mediaSessionRef.current?.abort();
      } catch {}
    };
  }, []);

  const beginMediaRecording = async (switchedFromSpeechRecognition: boolean) => {
    if (!isMediaRecorderSupported()) {
      if (mountedRef.current) setVoiceState("idle");
      toast(t.voice.unsupported, "info");
      return;
    }

    const session = await startMediaRecorderSession({
      onRecordingStart: () => {
        if (!mountedRef.current) return;
        setVoiceState("listening");
        if (switchedFromSpeechRecognition) {
          toast(t.voice.switchedToRecorder, "info");
        }
      },
      onAudioReady: async (blob) => {
        mediaSessionRef.current = null;
        if (!mountedRef.current) return;
        setVoiceState("processing");
        onInterimTranscript?.("");

        const result = await transcribeAudioBlob({ blob, language });
        if (!mountedRef.current) return;

        setVoiceState("idle");
        if (result.error) {
          toast(result.error, "error");
          return;
        }

        const text = (result.transcript ?? "").trim();
        if (!text) {
          toast(t.voice.noSpeech, "info");
          return;
        }

        onFinalTranscript(text);
        toast(t.voice.captured, "success");
      },
      onError: (code, message) => {
        mediaSessionRef.current = null;
        if (!mountedRef.current) return;
        setVoiceState("idle");
        if (code === "not-allowed") {
          toast(t.voice.micDenied, "error");
        } else if (code === "no-mic") {
          toast(t.voice.micNotFound, "error");
        } else if (code === "no-speech") {
          toast(t.voice.noSpeech, "info");
        } else {
          toast(message, "error");
        }
      },
    });

    if (session) {
      mediaSessionRef.current = session;
    } else if (mountedRef.current) {
      setVoiceState("idle");
    }
  };

  const toggleListening = () => {
    if (voiceState === "processing") return;

    if (!supported) {
      toast(t.voice.unsupported, "info");
      return;
    }

    if (voiceState === "listening") {
      if (mediaSessionRef.current) {
        setVoiceState("processing");
        mediaSessionRef.current.stop();
      } else {
        recRef.current?.stop();
        setVoiceState("idle");
      }
      return;
    }

    if (!isSpeechRecognitionPreferred()) {
      void beginMediaRecording(false);
      return;
    }

    switchingToFallbackRef.current = false;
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
      onError: (code, message) => {
        const shouldFallback =
          (code === "network" ||
            code === "service-not-allowed" ||
            code === "language-not-supported") &&
          isMediaRecorderSupported();

        if (shouldFallback) {
          switchingToFallbackRef.current = true;
          markSpeechRecognitionUnreliable();
          try {
            recRef.current?.abort();
          } catch {}
          recRef.current = null;
          onInterimTranscript?.("");
          void beginMediaRecording(true);
          return;
        }

        if (mountedRef.current) {
          setVoiceState("idle");
        }
        toast(message, code === "no-speech" ? "info" : "error");
      },
      onEnd: () => {
        if (switchingToFallbackRef.current) {
          switchingToFallbackRef.current = false;
          return;
        }
        if (mountedRef.current) {
          setVoiceState("idle");
        }
      },
    });

    if (!session) {
      void beginMediaRecording(false);
      return;
    }

    recRef.current = session;
    try {
      setVoiceState("listening");
      session.start();
    } catch {
      recRef.current = null;
      if (isMediaRecorderSupported()) {
        markSpeechRecognitionUnreliable();
        void beginMediaRecording(true);
      } else {
        setVoiceState("idle");
        toast(t.voice.micDenied, "error");
      }
    }
  };

  const listening = voiceState === "listening";
  const processing = voiceState === "processing";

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
        disabled={processing}
        aria-pressed={listening}
        aria-busy={processing}
        title={
          processing
            ? t.voice.processing
            : listening
            ? t.voice.stopListening
            : t.voice.startListening
        }
        className={cn(
          "relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all cursor-pointer disabled:opacity-75 disabled:cursor-wait",
          sizeClass,
          listening
            ? "bg-red-600 text-white shadow-md hover:bg-red-700"
            : processing
            ? "bg-amber-600 text-white shadow-sm"
            : supported
            ? "bg-[#14213D] text-white hover:bg-[#1E325C]"
            : "bg-slate-200 text-slate-600 hover:bg-slate-300",
          className
        )}
      >
        {processing ? (
          <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
        ) : listening ? (
          <MicOff className="h-4 w-4 shrink-0" />
        ) : (
          <Mic className="h-4 w-4 shrink-0" />
        )}
        <span>
          {processing
            ? t.voice.processing
            : listening
            ? t.voice.listening
            : label || t.voice.startListening}
        </span>
      </button>
    </div>
  );
}
