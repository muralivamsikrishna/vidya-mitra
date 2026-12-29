"use client";

import type { Language } from "@/types";

export interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      0: { transcript: string };
    };
  };
}

export interface SpeechRecognitionErrorEventLike {
  error: string;
}

export interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  }
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function isSpeechSynthesisSupported(): boolean {
  if (typeof window === "undefined") return false;
  return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

export function getSpeechLocale(language: Language): string {
  return language === "te" ? "te-IN" : "en-IN";
}

export function createRecognitionSession(options: {
  language: Language;
  onTranscript: (text: string, isFinal: boolean) => void;
  onError: (code: string, message: string) => void;
  onEnd: () => void;
}): SpeechRecognitionLike | null {
  if (!isSpeechRecognitionSupported()) return null;
  const Constructor = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Constructor) return null;

  const recognition = new Constructor();
  recognition.lang = getSpeechLocale(options.language);
  recognition.continuous = false;
  recognition.interimResults = true;

  recognition.onresult = (event: SpeechRecognitionEventLike) => {
    let interim = "";
    let finalText = "";
    for (let i = 0; i < event.results.length; i++) {
      const result = event.results[i];
      const text = result[0]?.transcript ?? "";
      if (result.isFinal) {
        finalText += text;
      } else {
        interim += text;
      }
    }
    if (finalText) {
      options.onTranscript(finalText.trim(), true);
    } else if (interim) {
      options.onTranscript(interim.trim(), false);
    }
  };

  recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
    const code = event.error;
    let message = "Speech recognition encountered an issue. You can type your message instead.";
    if (code === "not-allowed" || code === "service-not-allowed") {
      message =
        "Microphone permission was denied. Please allow microphone access in your browser settings or type instead.";
    } else if (code === "no-speech") {
      message = "No speech was detected. Try speaking closer to the microphone.";
    } else if (code === "network") {
      message = "Voice recognition needs an active network connection in this browser.";
    } else if (code === "language-not-supported") {
      message =
        options.language === "te"
          ? "Telugu voice recognition is not supported on this browser/device. Try Chrome or type in Telugu."
          : "Selected language is not supported for voice recognition.";
    }
    options.onError(code, message);
  };

  recognition.onend = () => {
    options.onEnd();
  };

  return recognition;
}

export function pickBestVoice(language: Language): SpeechSynthesisVoice | null {
  if (!isSpeechSynthesisSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const target = getSpeechLocale(language).toLowerCase();
  const shortCode = language === "te" ? "te" : "en";

  return (
    voices.find((v) => v.lang.toLowerCase() === target) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(shortCode)) ||
    voices.find((v) => v.lang.toLowerCase().startsWith("en-in")) ||
    voices.find((v) => v.lang.toLowerCase().startsWith("en")) ||
    voices[0] ||
    null
  );
}

export function speakText(options: {
  text: string;
  language: Language;
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}): { started: boolean; usedFallbackVoice: boolean } {
  if (!isSpeechSynthesisSupported() || !options.text.trim()) {
    return { started: false, usedFallbackVoice: false };
  }

  stopSpeaking();

  const utterance = new SpeechSynthesisUtterance(options.text);
  const voice = pickBestVoice(options.language);
  const usedFallbackVoice =
    options.language === "te" && (!voice || !voice.lang.toLowerCase().startsWith("te"));

  if (voice) utterance.voice = voice;
  utterance.lang = getSpeechLocale(options.language);
  utterance.rate = options.rate ?? 0.96;
  utterance.pitch = 1;

  utterance.onstart = () => options.onStart?.();
  utterance.onend = () => options.onEnd?.();
  utterance.onerror = () => options.onError?.();

  window.speechSynthesis.speak(utterance);
  return { started: true, usedFallbackVoice };
}

export function stopSpeaking(): void {
  if (!isSpeechSynthesisSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser synthesis cancel edge cases
  }
}
