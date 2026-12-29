import { NextResponse } from "next/server";
import {
  extractTextFromUpload,
  validateUploadFile,
} from "@/lib/documents/extractor";
import { summarizeSchoolNotice } from "@/lib/ai/notice-summary";
import { noticeTextAnalyzeSchema } from "@/lib/validations/schemas";
import { generateId } from "@/lib/utils";
import type { Language, SchoolNoticeRecord } from "@/types";

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";

    // Branch A: Multipart file upload (PDF, DOCX, TXT, Image)
    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("file");
      const rawLang = String(formData.get("language") || "en");
      const language: Language = rawLang === "te" ? "te" : "en";
      const customTitle = String(formData.get("title") || "").trim();

      if (!(file instanceof File)) {
        return NextResponse.json(
          { error: "Please attach a valid school notice file." },
          { status: 400 }
        );
      }

      const validationError = validateUploadFile(file);
      if (validationError) {
        return NextResponse.json({ error: validationError }, { status: 400 });
      }

      const extracted = await extractTextFromUpload(file);
      if (!extracted.text || extracted.text.trim().length < 15) {
        return NextResponse.json(
          {
            error:
              extracted.warning ||
              "Could not extract readable text from this file. Please paste the notice text directly.",
            extractionMethod: extracted.extractionMethod,
          },
          { status: 422 }
        );
      }

      const title =
        customTitle ||
        file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");

      const summary = await summarizeSchoolNotice({
        extractedText: extracted.text,
        language,
        title,
      });

      const notice: SchoolNoticeRecord = {
        id: generateId("notice"),
        fileName: file.name,
        fileType: extracted.fileType,
        title,
        uploadedAt: new Date().toISOString(),
        extractedText: extracted.text,
        sourceLanguage: language,
        summary,
      };

      return NextResponse.json({
        notice,
        extractionMethod: extracted.extractionMethod,
        warning: extracted.warning,
      });
    }

    // Branch B: JSON pasted text analysis / re-summarize in another language
    const body = await req.json();
    const parsed = noticeTextAnalyzeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid notice text payload." },
        { status: 400 }
      );
    }

    const title = parsed.data.title || parsed.data.fileName.replace(/\.[^.]+$/, "");
    const summary = await summarizeSchoolNotice({
      extractedText: parsed.data.extractedText,
      language: parsed.data.language,
      title,
    });

    const notice: SchoolNoticeRecord = {
      id: generateId("notice"),
      fileName: parsed.data.fileName,
      fileType: "text/plain",
      title,
      uploadedAt: new Date().toISOString(),
      extractedText: parsed.data.extractedText,
      sourceLanguage: parsed.data.language,
      summary,
    };

    return NextResponse.json({
      notice,
      extractionMethod: "txt",
    });
  } catch (err) {
    console.error("[API /notices]", err);
    return NextResponse.json(
      { error: "Unable to process this notice right now. Please try a different file or paste text." },
      { status: 500 }
    );
  }
}
