import "server-only";
import path from "node:path";
import mammoth from "mammoth";
import { extractText } from "unpdf";
import {
  ALLOWED_EXTENSIONS,
  ALLOWED_MIME_TYPES,
  MAX_UPLOAD_BYTES,
} from "@/lib/validations/schemas";
import { isGeminiConfigured } from "@/lib/env";
import { extractTextFromImageWithGemini } from "@/lib/ai/gemini-client";

export interface ExtractedDocumentResult {
  text: string;
  fileType: string;
  extractionMethod: "pdf" | "docx" | "txt" | "gemini-ocr" | "ocr-unavailable";
  warning?: string;
}

export function validateUploadFile(file: File): string | null {
  if (!file || file.size === 0) {
    return "The uploaded file is empty.";
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return `File exceeds the maximum allowed size of ${Math.round(MAX_UPLOAD_BYTES / (1024 * 1024))} MB.`;
  }
  const ext = path.extname(file.name || "").toLowerCase();
  const mimeOk = !file.type || ALLOWED_MIME_TYPES.has(file.type);
  const extOk = ALLOWED_EXTENSIONS.has(ext);
  if (!extOk || !mimeOk) {
    return "Unsupported file type. Please upload a PDF, DOCX, TXT, PNG, JPG, or WEBP file.";
  }
  return null;
}

export async function extractTextFromUpload(file: File): Promise<ExtractedDocumentResult> {
  const ext = path.extname(file.name || "").toLowerCase();
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  // Plain text
  if (ext === ".txt" || file.type === "text/plain") {
    const text = buffer.toString("utf-8").trim();
    return {
      text,
      fileType: "text/plain",
      extractionMethod: "txt",
    };
  }

  // DOCX via Mammoth
  if (
    ext === ".docx" ||
    file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const result = await mammoth.extractRawText({ buffer });
    const text = result.value.trim();
    return {
      text,
      fileType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      extractionMethod: "docx",
      warning: text.length < 15 ? "Very little readable text was found in this DOCX file." : undefined,
    };
  }

  // PDF via unpdf
  if (ext === ".pdf" || file.type === "application/pdf") {
    const { text } = await extractText(new Uint8Array(arrayBuffer), { mergePages: true });
    const cleaned = (Array.isArray(text) ? text.join("\n") : String(text || "")).trim();
    if (cleaned.length < 20) {
      return {
        text: cleaned,
        fileType: "application/pdf",
        extractionMethod: "pdf",
        warning:
          "This PDF appears to be scanned or image-based with little embedded text. Try uploading a clear photo (PNG/JPG) with GEMINI_API_KEY enabled, or paste the notice text directly.",
      };
    }
    return {
      text: cleaned,
      fileType: "application/pdf",
      extractionMethod: "pdf",
    };
  }

  // Images (PNG, JPG, WEBP) via Gemini Multimodal OCR
  if ([".png", ".jpg", ".jpeg", ".webp"].includes(ext) || file.type.startsWith("image/")) {
    const mimeType =
      file.type && file.type.startsWith("image/")
        ? file.type
        : ext === ".png"
        ? "image/png"
        : ext === ".webp"
        ? "image/webp"
        : "image/jpeg";

    if (!isGeminiConfigured()) {
      return {
        text: "",
        fileType: mimeType,
        extractionMethod: "ocr-unavailable",
        warning:
          "Image OCR requires GEMINI_API_KEY to be configured on the server. In Demo Mode, please paste the text from the notice or choose one of the sample AP school circulars.",
      };
    }

    const ocrText = await extractTextFromImageWithGemini({
      base64Data: buffer.toString("base64"),
      mimeType,
    });

    if (!ocrText) {
      return {
        text: "",
        fileType: mimeType,
        extractionMethod: "ocr-unavailable",
        warning: "Could not read text from this image. Please upload a clearer photo or paste the text.",
      };
    }

    return {
      text: ocrText,
      fileType: mimeType,
      extractionMethod: "gemini-ocr",
    };
  }

  throw new Error("Unsupported document format.");
}
