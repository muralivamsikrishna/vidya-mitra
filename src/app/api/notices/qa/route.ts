import { NextResponse } from "next/server";
import { noticeQaSchema } from "@/lib/validations/schemas";
import { answerNoticeQuestion } from "@/lib/ai/notice-qa";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = noticeQaSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid question." },
        { status: 400 }
      );
    }

    const answer = await answerNoticeQuestion(parsed.data);
    return NextResponse.json(answer);
  } catch (err) {
    console.error("[API /notices/qa]", err);
    return NextResponse.json(
      { error: "Unable to answer that question right now. Please try again." },
      { status: 500 }
    );
  }
}
