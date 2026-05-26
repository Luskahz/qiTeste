import { isChoiceResponseFormat } from "@/domain/services/questionFormatUtils";
import type {
  ChoiceOption,
  PublicQuestion,
  QuestionResponseFormat
} from "@/domain/types/question.types";

export type PresentedQuestion = PublicQuestion;

function sortOptions(options: ChoiceOption[]) {
  return [...options].sort((left, right) => {
    const leftOrder = left.order ?? Number.MAX_SAFE_INTEGER;
    const rightOrder = right.order ?? Number.MAX_SAFE_INTEGER;

    if (leftOrder !== rightOrder) {
      return leftOrder - rightOrder;
    }

    return left.label.localeCompare(right.label);
  });
}

function shuffleOptions(options: ChoiceOption[]) {
  const clonedOptions = [...options];

  for (let currentIndex = clonedOptions.length - 1; currentIndex > 0; currentIndex -= 1) {
    const randomIndex = Math.floor(Math.random() * (currentIndex + 1));
    const current = clonedOptions[currentIndex];

    clonedOptions[currentIndex] = clonedOptions[randomIndex];
    clonedOptions[randomIndex] = current;
  }

  return clonedOptions;
}

function prepareResponseFormat(
  question: PublicQuestion
): QuestionResponseFormat {
  if (!isChoiceResponseFormat(question.responseFormat)) {
    return question.responseFormat;
  }

  const options = question.presentation.randomizeOptions
    ? shuffleOptions(question.responseFormat.options)
    : sortOptions(question.responseFormat.options);

  return {
    ...question.responseFormat,
    options
  };
}

export function prepareQuestionSet(questions: PublicQuestion[]): PresentedQuestion[] {
  return questions.map((question) => ({
    ...question,
    responseFormat: prepareResponseFormat(question)
  }));
}
