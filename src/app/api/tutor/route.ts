import { NextResponse } from "next/server";
import { tutorRequestSchema } from "@/lib/validations/schemas";
import { runStudentTutoring } from "@/lib/ai/tutoring";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = tutorRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid request payload." },
        { status: 400 }
      );
    }

    const data = await runStudentTutoring(parsed.data);
    return NextResponse.json(data);
  } catch (err) {
    console.error("[API /tutor]", err);
    return NextResponse.json(
      { error: "Unable to process your question right now. Please try again." },
      { status: 500 }
    );
  }
}
