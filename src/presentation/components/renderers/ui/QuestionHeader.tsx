import type { PublicQuestion } from "@/domain/types/question.types";
import { humanizeToken } from "@/presentation/utils/formatters";
import { TimerCard } from "./TimerCard";

interface QuestionHeaderProps {
  question: PublicQuestion;
  currentIndex: number;
  totalQuestions: number;
  remainingMs: number;
}

export function QuestionHeader({
  question,
  currentIndex,
  totalQuestions,
  remainingMs
}: QuestionHeaderProps) {
  return (
    <header className="question-shell-header">
      <div className="question-shell-copy">
        <div className="topline">
          <span className="tag">{humanizeToken(question.classification.domain)}</span>
          <span className="tag">{humanizeToken(question.classification.subdomain)}</span>
          <span className="tag">{humanizeToken(question.kind)}</span>
        </div>

        <p className="eyebrow">
          Questão {currentIndex + 1} de {totalQuestions}
        </p>
        <h2 className="panel-title">{question.content.prompt}</h2>
        <p className="page-lead">{question.content.instruction}</p>
      </div>

      <TimerCard
        remainingMs={remainingMs}
        totalMs={question.timing.timeLimitSeconds * 1000}
      />
    </header>
  );
}
