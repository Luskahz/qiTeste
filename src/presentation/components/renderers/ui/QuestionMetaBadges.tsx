import type { PublicQuestion } from "@/domain/types/question.types";
import { formatResponseFormatLabel } from "@/presentation/utils/formatters";

export function QuestionMetaBadges({ question }: { question: PublicQuestion }) {
  return (
    <div className="question-meta-badges">
      <span className="meta-badge">Dificuldade {question.difficulty.level}</span>
      <span className="meta-badge">{question.difficulty.label}</span>
      <span className="meta-badge">
        Tempo estimado {question.difficulty.estimatedTimeSeconds}s
      </span>
      <span className="meta-badge">Peso {question.difficulty.weight.toFixed(1)}</span>
      <span className="meta-badge">
        {formatResponseFormatLabel(question.responseFormat.type)}
      </span>
    </div>
  );
}
