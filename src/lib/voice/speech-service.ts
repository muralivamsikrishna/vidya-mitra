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

export function isMediaRecorderSupported(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") return false;
  return Boolean(
    navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === "function" &&
      typeof window.MediaRecorder !== "undefined"
  );
}

const SR_UNRELIABLE_KEY = "vm_sr_unreliable";
let srUnreliableInMemory = false;

export function markSpeechRecognitionUnreliable(): void {
  srUnreliableInMemory = true;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(SR_UNRELIABLE_KEY, "1");
    } catch {
      // Ignore storage access errors
    }
  }
}

export function isSpeechRecognitionPreferred(): boolean {
  if (!isSpeechRecognitionSupported()) return false;
  if (srUnreliableInMemory) return false;
  if (typeof window !== "undefined") {
    try {
      if (window.sessionStorage.getItem(SR_UNRELIABLE_KEY) === "1") {
        return false;
      }
    } catch {
      // Ignore storage access errors
    }
  }
  return true;
}

export function getPreferredAudioMimeType(): string {
  if (typeof window === "undefined" || typeof window.MediaRecorder === "undefined") {
    return "audio/webm";
  }
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
    "audio/ogg;codecs=opus",
    "audio/ogg",
  ];
  for (const type of candidates) {
    if (
      typeof window.MediaRecorder.isTypeSupported !== "function" ||
      window.MediaRecorder.isTypeSupported(type)
    ) {
      return type;
    }
  }
  return "";
}

export interface MediaRecorderSession {
  stop: () => void;
  abort: () => void;
}

export async function startMediaRecorderSession(options: {
  onRecordingStart?: () => void;
  onAudioReady: (blob: Blob) => void;
  onError: (code: string, message: string) => void;
}): Promise<MediaRecorderSession | null> {
  if (!isMediaRecorderSupported()) {
    options.onError(
      "unsupported",
      "Audio recording is not supported in this browser. You can type your message instead."
    );
    return null;
  }

  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (err) {
    const name = err instanceof DOMException ? err.name : "";
    if (name === "NotAllowedError" || name === "PermissionDeniedError" || name === "SecurityError") {
      options.onError(
        "not-allowed",
        "Microphone permission was denied. Please allow microphone access in your browser settings."
      );
    } else if (name === "NotFoundError" || name === "DevicesNotFoundError") {
      options.onError(
        "no-mic",
        "No microphone was found on this device. Please connect a mic or type below."
      );
    } else {
      options.onError(
        "mic-error",
        "Could not access the microphone. Please check your device settings or type below."
      );
    }
    return null;
  }

  const stopTracks = () => {
    try {
      stream.getTracks().forEach((track) => track.stop());
    } catch {
      // Ignore track cleanup errors
    }
  };

  try {
    const preferredMime = getPreferredAudioMimeType();
    const recorder = preferredMime
      ? new MediaRecorder(stream, { mimeType: preferredMime })
      : new MediaRecorder(stream);

    const chunks: BlobPart[] = [];
    let aborted = false;

    recorder.ondataavailable = (event: BlobEvent) => {
      if (event.data && event.data.size > 0) {
        chunks.push(event.data);
      }
    };

    recorder.onerror = () => {
      stopTracks();
      if (!aborted) {
        options.onError("recorder-error", "Audio recording failed. Please try again.");
      }
    };

    recorder.onstop = () => {
      stopTracks();
      if (aborted) return;
      const mimeType = recorder.mimeType || preferredMime || "audio/webm";
      const blob = new Blob(chunks, { type: mimeType });
      if (blob.size === 0) {
        options.onError("no-speech", "No audio was captured. Please try speaking again.");
        return;
      }
      options.onAudioReady(blob);
    };

    recorder.start(250);
    options.onRecordingStart?.();

    return {
      stop: () => {
        if (recorder.state !== "inactive") {
          recorder.stop();
        } else {
          stopTracks();
        }
      },
      abort: () => {
        aborted = true;
        if (recorder.state !== "inactive") {
          try {
            recorder.stop();
          } catch {
            stopTracks();
          }
        } else {
          stopTracks();
        }
      },
    };
  } catch {
    stopTracks();
    options.onError("recorder-init-error", "Could not start audio recording in this browser.");
    return null;
  }
}

export async function transcribeAudioBlob(options: {
  blob: Blob;
  language: Language;
}): Promise<{ transcript?: string; error?: string; code?: string }> {
  const formData = new FormData();
  const ext = options.blob.type.includes("mp4")
    ? "mp4"
    : options.blob.type.includes("ogg")
    ? "ogg"
    : "webm";
  formData.append("audio", options.blob, `voice-input.${ext}`);
  formData.append("language", options.language);

  const res = await fetch("/api/voice/transcribe", {
    method: "POST",
    body: formData,
  });

  const data = (await res.json().catch(() => ({}))) as {
    transcript?: string;
    error?: string;
    code?: string;
  };

  if (!res.ok) {
    return {
      error: data.error || "Could not transcribe audio. Please try again.",
      code: data.code,
    };
  }

  return { transcript: data.transcript ?? "" };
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
