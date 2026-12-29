import { NextResponse } from "next/server";
import {
  practiceEvaluateSchema,
  practiceGenerateSchema,
} from "@/lib/validations/schemas";
import {
  evaluatePracticeAnswer,
  generatePracticeQuestion,
} from "@/lib/ai/practice";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const action = body?.action === "evaluate" ? "evaluate" : "generate";

    if (action === "evaluate") {
      const parsed = practiceEvaluateSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid practice answer." },
          { status: 400 }
        );
      }
      const feedback = await evaluatePracticeAnswer(parsed.data);
      return NextResponse.json(feedback);
    }

    const parsed = practiceGenerateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid practice request." },
        { status: 400 }
      );
    }
    const generated = await generatePracticeQuestion(parsed.data);
    return NextResponse.json(generated);
  } catch (err) {
    console.error("[API /practice]", err);
    return NextResponse.json(
      { error: "Practice service error. Please try again." },
      { status: 500 }
    );
  }
}
