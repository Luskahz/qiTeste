import type {
  PublicQuestionDTO,
  PublicQuestionDifficulty,
  Question
} from "@/domain/types/question.types";

function toPublicDifficulty(question: Question): PublicQuestionDifficulty {
  return {
    level: question.difficulty.level,
    label: question.difficulty.label,
    estimatedTimeSeconds: question.difficulty.estimatedTimeSeconds,
    weight: question.difficulty.weight
  };
}

export function toPublicQuestion(question: Question): PublicQuestionDTO {
  return {
    id: question.id,
    version: question.version,
    status: question.status,
    kind: question.kind,
    classification: question.classification,
    difficulty: toPublicDifficulty(question),
    content: question.content,
    responseFormat: question.responseFormat,
    timing: question.timing,
    presentation: question.presentation,
    metricsConfig: question.metricsConfig,
    validation: question.validation
  };
}

export function sanitizeQuestion(question: Question): PublicQuestionDTO {
  return toPublicQuestion(question);
}

export function sanitizeItemBank(questions: Question[]): PublicQuestionDTO[] {
  return questions.map(toPublicQuestion);
}
