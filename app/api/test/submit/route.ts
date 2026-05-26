import { NextResponse, type NextRequest } from "next/server";

import { getPrivateQuestionById } from "@/data/itemBank.private";
import { correctAnswerAttempt } from "@/domain/services/answerCorrectionService";
import type { SubmitAnswerCommand } from "@/domain/types/answer.types";

export async function POST(request: NextRequest) {
  try {
    const payload = (await request.json()) as SubmitAnswerCommand;
    const question = getPrivateQuestionById(payload.questionId);

    if (!question) {
      return NextResponse.json(
        { error: "Questão não encontrada para correção." },
        { status: 404 }
      );
    }

    const forwardedFor = request.headers.get("x-forwarded-for");
    const ipAddress = forwardedFor?.split(",")[0]?.trim() ?? null;
    const result = correctAnswerAttempt(payload, question, { ipAddress });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Falha ao corrigir a resposta."
      },
      { status: 400 }
    );
  }
}
