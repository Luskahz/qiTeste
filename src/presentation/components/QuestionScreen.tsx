import type { QuestionResponseDraft } from "@/presentation/components/renderers/QuestionRenderer";
import { QuestionRenderer } from "@/presentation/components/renderers/QuestionRenderer";
import { QuestionHeader } from "@/presentation/components/renderers/ui/QuestionHeader";
import { QuestionMetaBadges } from "@/presentation/components/renderers/ui/QuestionMetaBadges";
import { QuestionShell } from "@/presentation/components/renderers/ui/QuestionShell";
import type { PresentedQuestion } from "@/presentation/utils/questionPresentation";
import { formatDurationMs } from "@/presentation/utils/formatters";

interface QuestionScreenProps {
  question: PresentedQuestion;
  currentIndex: number;
  totalQuestions: number;
  remainingMs: number;
  elapsedMs: number;
  readingLockMs: number;
  response: QuestionResponseDraft;
  isSubmitting: boolean;
  canSubmit: boolean;
  onSelectOption: (optionId: string) => void;
  onToggleOption: (optionId: string) => void;
  onTextAnswerChange: (value: string) => void;
  onNumericAnswerChange: (value: string) => void;
  onSequenceAnswerChange: (value: string) => void;
  onToggleEntity: (entityId: string) => void;
  onSubmit: () => void;
  onSkip: () => void;
}

export function QuestionScreen({
  question,
  currentIndex,
  totalQuestions,
  remainingMs,
  elapsedMs,
  readingLockMs,
  response,
  isSubmitting,
  canSubmit,
  onSelectOption,
  onToggleOption,
  onTextAnswerChange,
  onNumericAnswerChange,
  onSequenceAnswerChange,
  onToggleEntity,
  onSubmit,
  onSkip
}: QuestionScreenProps) {
  const submitDisabled = isSubmitting || !canSubmit || readingLockMs > 0;

  return (
    <QuestionShell
      header={
        <QuestionHeader
          question={question}
          currentIndex={currentIndex}
          totalQuestions={totalQuestions}
          remainingMs={remainingMs}
        />
      }
      meta={<QuestionMetaBadges question={question} />}
      body={
        <QuestionRenderer
          question={question}
          response={response}
          elapsedMs={elapsedMs}
          disabled={isSubmitting}
          onSelectOption={onSelectOption}
          onToggleOption={onToggleOption}
          onTextAnswerChange={onTextAnswerChange}
          onNumericAnswerChange={onNumericAnswerChange}
          onSequenceAnswerChange={onSequenceAnswerChange}
          onToggleEntity={onToggleEntity}
        />
      }
      footer={
        <>
          <p className="note-line">
            {readingLockMs > 0
              ? `A resposta será liberada em ${formatDurationMs(readingLockMs)} para respeitar o tempo mínimo de leitura.`
              : "A correção acontece no servidor e o frontend trabalha apenas com a versão pública do item."}
          </p>

          <div className="actions split-actions">
            {question.presentation.allowSkip ? (
              <button
                type="button"
                className="button button-secondary"
                disabled={isSubmitting}
                onClick={onSkip}
              >
                Pular questão
              </button>
            ) : (
              <span />
            )}

            <button
              type="button"
              className="button button-primary"
              disabled={submitDisabled}
              onClick={onSubmit}
            >
              {isSubmitting ? "Enviando..." : "Responder"}
            </button>
          </div>
        </>
      }
    />
  );
}
