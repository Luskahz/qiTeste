import type {
  BinaryChoiceFormat,
  ChoiceOption,
  MultipleChoiceMultiAnswerFormat,
  MultipleChoiceSingleAnswerFormat,
  Question,
  QuestionResponseFormat,
  SequenceRecallFormat,
  VisualSearchSelectionFormat
} from "@/domain/types/question.types";

export type ChoiceResponseFormat =
  | MultipleChoiceSingleAnswerFormat
  | MultipleChoiceMultiAnswerFormat
  | BinaryChoiceFormat;

export function isChoiceResponseFormat(
  responseFormat: QuestionResponseFormat
): responseFormat is ChoiceResponseFormat {
  return (
    responseFormat.type === "MULTIPLE_CHOICE_SINGLE_ANSWER" ||
    responseFormat.type === "MULTIPLE_CHOICE_MULTI_ANSWER" ||
    responseFormat.type === "BINARY_CHOICE"
  );
}

export function isSequenceRecallFormat(
  responseFormat: QuestionResponseFormat
): responseFormat is SequenceRecallFormat {
  return responseFormat.type === "SEQUENCE_RECALL";
}

export function isVisualSearchSelectionFormat(
  responseFormat: QuestionResponseFormat
): responseFormat is VisualSearchSelectionFormat {
  return responseFormat.type === "VISUAL_SEARCH_SELECTION";
}

export function getChoiceOptions(question: Pick<Question, "responseFormat">) {
  if (!isChoiceResponseFormat(question.responseFormat)) {
    return [];
  }

  return [...question.responseFormat.options].sort(
    (left: ChoiceOption, right: ChoiceOption) => (left.order ?? 0) - (right.order ?? 0)
  );
}
