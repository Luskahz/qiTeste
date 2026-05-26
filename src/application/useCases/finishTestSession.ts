import { generateFinalReport } from "@/domain/services/reportGenerator";
import type { UserAnswerAttempt } from "@/domain/types/answer.types";
import type { PublicQuestion, Question } from "@/domain/types/question.types";
import type { FinalReport } from "@/domain/types/report.types";
import type { TestSession } from "@/domain/types/session.types";

export function finishTestSession(input: {
  session: TestSession;
  questions: Array<Question | PublicQuestion>;
  attempts: UserAnswerAttempt[];
}): FinalReport {
  return generateFinalReport(input);
}
