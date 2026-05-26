import type { PublicQuestion } from "@/domain/types/question.types";
import { ResponseRenderer, type ResponseDraft } from "./ResponseRenderer";
import { StimulusRenderer } from "./StimulusRenderer";

export type QuestionResponseDraft = ResponseDraft;

interface QuestionRendererProps {
  question: PublicQuestion;
  response: QuestionResponseDraft;
  elapsedMs: number;
  disabled?: boolean;
  onSelectOption: (optionId: string) => void;
  onToggleOption: (optionId: string) => void;
  onTextAnswerChange: (value: string) => void;
  onNumericAnswerChange: (value: string) => void;
  onSequenceAnswerChange: (value: string) => void;
  onToggleEntity: (entityId: string) => void;
}

export function QuestionRenderer({
  question,
  response,
  elapsedMs,
  disabled,
  onSelectOption,
  onToggleOption,
  onTextAnswerChange,
  onNumericAnswerChange,
  onSequenceAnswerChange,
  onToggleEntity
}: QuestionRendererProps) {
  return (
    <div className="question-renderer">
      <div className="question-stimulus-area">
        <StimulusRenderer
          stimulus={question.content.stimulus}
          kind={question.kind}
          elapsedMs={elapsedMs}
          selectedEntityIds={response.selectedEntityIds}
          onToggleEntity={onToggleEntity}
          disabled={disabled}
        />
      </div>

      <ResponseRenderer
        questionId={question.id}
        responseFormat={question.responseFormat}
        validation={question.validation}
        stimulus={question.content.stimulus}
        response={response}
        elapsedMs={elapsedMs}
        disabled={disabled}
        onSelectOption={onSelectOption}
        onToggleOption={onToggleOption}
        onTextAnswerChange={onTextAnswerChange}
        onNumericAnswerChange={onNumericAnswerChange}
        onSequenceAnswerChange={onSequenceAnswerChange}
      />
    </div>
  );
}
