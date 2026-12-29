import { NextResponse } from "next/server";
import { assessmentRequestSchema } from "@/lib/validations/schemas";
import { evaluatePrerequisiteAssessment } from "@/lib/ai/assessment";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = assessmentRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid assessment input." },
        { status: 400 }
      );
    }

    const result = await evaluatePrerequisiteAssessment(parsed.data);
    return NextResponse.json(result);
  } catch (err) {
    console.error("[API /assessment]", err);
    return NextResponse.json(
      { error: "Unable to evaluate your answer right now. Please try again." },
      { status: 500 }
    );
  }
}
