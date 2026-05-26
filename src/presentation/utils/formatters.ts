import type { ResponseFormatType } from "@/domain/types/question.types";

const responseFormatLabels: Record<ResponseFormatType, string> = {
  MULTIPLE_CHOICE_SINGLE_ANSWER: "Múltipla escolha",
  MULTIPLE_CHOICE_MULTI_ANSWER: "Múltipla seleção",
  TEXT_INPUT: "Resposta escrita",
  NUMERIC_INPUT: "Resposta numérica",
  SEQUENCE_RECALL: "Recordação de sequência",
  VISUAL_SEARCH_SELECTION: "Seleção visual",
  BINARY_CHOICE: "Escolha binária"
};

export function formatDurationMs(milliseconds: number) {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (minutes > 0) {
    return `${minutes}min ${seconds}s`;
  }

  return `${seconds}s`;
}

export function formatPercent(value: number) {
  return `${(value * 100).toFixed(1)}%`;
}

export function formatScore(value: number) {
  return value.toFixed(2);
}

export function humanizeToken(value: string) {
  return value
    .toLowerCase()
    .split("_")
    .map((chunk) => chunk.charAt(0).toUpperCase() + chunk.slice(1))
    .join(" ");
}

export function formatResponseFormatLabel(value: ResponseFormatType) {
  return responseFormatLabels[value];
}
