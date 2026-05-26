import "server-only";

import type { Question } from "@/domain/types/question.types";
import { questionExamplesByKind } from "./itemBank.examples";

export const TEST_NAME = "Bateria Cognitiva Simples — Registro de Métricas";
export const ITEM_BANK_VERSION = "simple-cognitive-battery-v3.0.0";
export const DISCLAIMER =
  "Instrumento experimental de coleta de métricas. Não é teste psicológico padronizado e não fornece QI clínico.";

export const privateItemBank: Question[] = [
  questionExamplesByKind.VERBAL_ANALOGY,
  questionExamplesByKind.VOCABULARY_DEFINITION,
  questionExamplesByKind.GENERAL_INFORMATION,
  questionExamplesByKind.MATRIX_REASONING,
  questionExamplesByKind.FIGURE_ANALOGY,
  questionExamplesByKind.SYLLOGISTIC_REASONING,
  questionExamplesByKind.QUANTIFIED_NEGATION,
  questionExamplesByKind.NUMERIC_SEQUENCE,
  questionExamplesByKind.ARITHMETIC_PROBLEM,
  questionExamplesByKind.MENTAL_ROTATION,
  questionExamplesByKind.CUBE_VISUALIZATION,
  questionExamplesByKind.DIGIT_SPAN_FORWARD,
  questionExamplesByKind.DIGIT_SPAN_BACKWARD,
  questionExamplesByKind.LETTER_NUMBER_SEQUENCING,
  questionExamplesByKind.SYMBOL_SEARCH,
  questionExamplesByKind.CODING,
  questionExamplesByKind.CANCELLATION,
  questionExamplesByKind.SYMBOL_PATTERN
];

export function getPrivateQuestionById(questionId: string) {
  return privateItemBank.find((question) => question.id === questionId) ?? null;
}
