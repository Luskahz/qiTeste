import { isChoiceResponseFormat, isSequenceRecallFormat, isVisualSearchSelectionFormat } from "@/domain/services/questionFormatUtils";
import type {
  ChoiceOption,
  PublicQuestion,
  QuestionResponseFormat,
  QuestionStimulus
} from "@/domain/types/question.types";
import { OptionCard } from "./ui/OptionCard";
import { VisualOptionRenderer } from "./visual/VisualOptionRenderer";

export interface ResponseDraft {
  selectedOptionIds: string[];
  textAnswer: string;
  numericAnswer: string;
  sequenceAnswer: string;
  selectedEntityIds: string[];
}

interface ResponseRendererProps {
  questionId: string;
  responseFormat: QuestionResponseFormat;
  validation: PublicQuestion["validation"];
  stimulus: QuestionStimulus;
  response: ResponseDraft;
  elapsedMs: number;
  disabled?: boolean;
  onSelectOption: (optionId: string) => void;
  onToggleOption: (optionId: string) => void;
  onTextAnswerChange: (value: string) => void;
  onNumericAnswerChange: (value: string) => void;
  onSequenceAnswerChange: (value: string) => void;
}

function optionAriaLabel(option: ChoiceOption) {
  return option.text ?? `Opção ${option.label}`;
}

function renderOptions({
  questionId,
  responseFormat,
  response,
  disabled,
  onSelectOption,
  onToggleOption
}: Pick<
  ResponseRendererProps,
  "questionId" | "responseFormat" | "response" | "disabled" | "onSelectOption" | "onToggleOption"
>) {
  if (!isChoiceResponseFormat(responseFormat)) {
    return null;
  }

  const isMulti = responseFormat.type === "MULTIPLE_CHOICE_MULTI_ANSWER";
  const isBinary = responseFormat.type === "BINARY_CHOICE";

  return (
    <div className={`answer-options-grid${isBinary ? " answer-options-grid-binary" : ""}`}>
      {responseFormat.options.map((option) => {
        const selected = response.selectedOptionIds.includes(option.id);

        return (
          <OptionCard
            key={option.id}
            optionId={option.id}
            optionLabel={option.label}
            name={questionId}
            controlType={isMulti ? "checkbox" : "radio"}
            selected={selected}
            disabled={disabled}
            ariaLabel={optionAriaLabel(option)}
            caption={option.visual && option.text ? option.text : undefined}
            onChange={() =>
              isMulti ? onToggleOption(option.id) : onSelectOption(option.id)
            }
          >
            {option.visual ? (
              <VisualOptionRenderer visual={option.visual} optionLabel={option.label} />
            ) : (
              <span className="answer-option-text">{option.text}</span>
            )}
          </OptionCard>
        );
      })}
    </div>
  );
}

function sequencePlaceholder(responseFormat: QuestionResponseFormat) {
  if (!isSequenceRecallFormat(responseFormat)) {
    return "";
  }

  switch (responseFormat.inputMode) {
    case "DIGITS":
      return "Ex.: 1 7 2 9 4";
    case "LETTERS":
      return "Ex.: C A F B";
    case "ALPHANUMERIC":
      return "Ex.: 2 4 A B D";
    case "SYMBOLS":
      return "Ex.: ▲ ◆ ■";
    default:
      return "";
  }
}

function renderEditor({
  questionId,
  responseFormat,
  stimulus,
  response,
  elapsedMs,
  disabled,
  onTextAnswerChange,
  onNumericAnswerChange,
  onSequenceAnswerChange
}: Pick<
  ResponseRendererProps,
  "questionId" | "responseFormat" | "stimulus" | "response" | "elapsedMs" | "disabled" | "onTextAnswerChange" | "onNumericAnswerChange" | "onSequenceAnswerChange"
>) {
  if (responseFormat.type === "TEXT_INPUT") {
    return (
      <div className="response-editor-card">
        <label className="field-label" htmlFor={`${questionId}-text`}>
          Resposta escrita
        </label>
        <textarea
          id={`${questionId}-text`}
          className="text-area"
          placeholder={responseFormat.placeholder ?? "Digite sua resposta"}
          maxLength={responseFormat.maxLength}
          value={response.textAnswer}
          disabled={disabled}
          onChange={(event) => onTextAnswerChange(event.target.value)}
        />
      </div>
    );
  }

  if (responseFormat.type === "NUMERIC_INPUT") {
    return (
      <div className="response-editor-card response-editor-card-compact">
        <label className="field-label" htmlFor={`${questionId}-numeric`}>
          Resposta numérica
        </label>
        <input
          id={`${questionId}-numeric`}
          className="text-input"
          type="number"
          inputMode="numeric"
          step={responseFormat.integerOnly ? 1 : "any"}
          min={responseFormat.min}
          max={responseFormat.max}
          placeholder={responseFormat.unit ? `Em ${responseFormat.unit}` : "Digite um número"}
          value={response.numericAnswer}
          disabled={disabled}
          onChange={(event) => onNumericAnswerChange(event.target.value)}
        />
      </div>
    );
  }

  if (isSequenceRecallFormat(responseFormat)) {
    const sequenceLocked =
      stimulus.type === "MEMORY_SEQUENCE" &&
      stimulus.hideBeforeAnswer &&
      elapsedMs < stimulus.displayTimeMs;

    if (sequenceLocked) {
      return (
        <div className="response-editor-card response-editor-card-muted">
          <p className="field-hint">
            A resposta será liberada assim que a sequência desaparecer.
          </p>
        </div>
      );
    }

    return (
      <div className="response-editor-card response-editor-card-compact">
        <label className="field-label" htmlFor={`${questionId}-sequence`}>
          Informe a sequência
        </label>
        <input
          id={`${questionId}-sequence`}
          className="text-input"
          type="text"
          inputMode="text"
          placeholder={sequencePlaceholder(responseFormat)}
          value={response.sequenceAnswer}
          disabled={disabled}
          onChange={(event) => onSequenceAnswerChange(event.target.value)}
        />
        <p className="field-hint">
          Separe os itens com espaço ou vírgula.
        </p>
      </div>
    );
  }

  if (isVisualSearchSelectionFormat(responseFormat)) {
    return (
      <div className="response-editor-card response-editor-card-muted">
        <p className="field-hint">
          Use a grade acima para marcar os elementos visuais corretos.
        </p>
      </div>
    );
  }

  return null;
}

export function ResponseRenderer(props: ResponseRendererProps) {
  return (
    <div className="question-response-area">
      {renderOptions(props)}
      {renderEditor(props)}
    </div>
  );
}
