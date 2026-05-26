import type { AttemptResponse } from "@/domain/types/answer.types";
import type { Question } from "@/domain/types/question.types";
import {
  isChoiceResponseFormat,
  isSequenceRecallFormat,
  isVisualSearchSelectionFormat
} from "./questionFormatUtils";

export interface ResponseValidationResult {
  isValid: boolean;
  errors: string[];
}

function success(): ResponseValidationResult {
  return {
    isValid: true,
    errors: []
  };
}

function failure(message: string): ResponseValidationResult {
  return {
    isValid: false,
    errors: [message]
  };
}

export function validateResponseForQuestion(
  question: Question,
  response: AttemptResponse
): ResponseValidationResult {
  if (response.wasSkipped || response.wasTimeout) {
    return success();
  }

  const { responseFormat } = question;

  if (isChoiceResponseFormat(responseFormat)) {
    const optionIds = new Set(responseFormat.options.map((option) => option.id));
    const selectedCount = response.selectedOptionIds.length;
    const minimumSelections = question.validation.minSelectedOptions ?? 1;
    const maximumSelections =
      question.validation.maxSelectedOptions ??
      (responseFormat.type === "MULTIPLE_CHOICE_MULTI_ANSWER"
        ? responseFormat.options.length
        : 1);

    if (selectedCount < minimumSelections) {
      return failure("Selecione pelo menos uma alternativa.");
    }

    if (selectedCount > maximumSelections) {
      return failure("A resposta excede o número máximo de alternativas permitidas.");
    }

    const hasInvalidOption = response.selectedOptionIds.some(
      (optionId) => !optionIds.has(optionId)
    );

    if (hasInvalidOption) {
      return failure("Existe uma alternativa inválida na resposta.");
    }

    return success();
  }

  if (responseFormat.type === "TEXT_INPUT") {
    if (!response.textAnswer || response.textAnswer.trim().length === 0) {
      return failure("A questão exige uma resposta textual.");
    }

    if (
      responseFormat.maxLength &&
      response.textAnswer.trim().length > responseFormat.maxLength
    ) {
      return failure("A resposta textual excede o tamanho máximo permitido.");
    }

    return success();
  }

  if (responseFormat.type === "NUMERIC_INPUT") {
    if (response.numericAnswer === null || Number.isNaN(response.numericAnswer)) {
      return failure("A questão exige uma resposta numérica válida.");
    }

    if (responseFormat.integerOnly && !Number.isInteger(response.numericAnswer)) {
      return failure("A resposta numérica deve ser um número inteiro.");
    }

    if (
      typeof responseFormat.min === "number" &&
      response.numericAnswer < responseFormat.min
    ) {
      return failure("A resposta numérica está abaixo do valor mínimo permitido.");
    }

    if (
      typeof responseFormat.max === "number" &&
      response.numericAnswer > responseFormat.max
    ) {
      return failure("A resposta numérica está acima do valor máximo permitido.");
    }

    return success();
  }

  if (isSequenceRecallFormat(responseFormat)) {
    if (!response.sequenceAnswer || response.sequenceAnswer.length === 0) {
      return failure("A questão exige uma sequência de resposta.");
    }

    if (response.sequenceAnswer.length !== responseFormat.expectedLength) {
      return failure("A sequência informada não possui o tamanho esperado.");
    }

    const hasEmptyValue = response.sequenceAnswer.some((token) => token.trim().length === 0);

    if (hasEmptyValue) {
      return failure("A sequência informada contém itens vazios.");
    }

    return success();
  }

  if (isVisualSearchSelectionFormat(responseFormat)) {
    const selectedEntityIds = response.selectedEntityIds ?? [];
    const validEntityIds =
      question.content.stimulus.type === "GRID_SELECTION"
        ? new Set(question.content.stimulus.cells.map((cell) => cell.id))
        : null;

    if (selectedEntityIds.length === 0) {
      return failure("Selecione pelo menos um item visual.");
    }

    if (
      responseFormat.selectionMode === "SINGLE" &&
      selectedEntityIds.length !== 1
    ) {
      return failure("A tarefa visual exige apenas uma seleção.");
    }

    if (selectedEntityIds.length > responseFormat.maxSelections) {
      return failure("A tarefa visual recebeu seleções acima do limite permitido.");
    }

    if (
      validEntityIds &&
      selectedEntityIds.some((entityId) => !validEntityIds.has(entityId))
    ) {
      return failure("Existe um identificador visual inválido na resposta.");
    }

    return success();
  }

  return failure("Formato de resposta não suportado.");
}
