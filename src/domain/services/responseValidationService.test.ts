import { describe, expect, it } from "vitest";

import { questionExamplesByKind } from "@/data/itemBank.examples";
import type { AttemptResponse } from "@/domain/types/answer.types";
import { validateResponseForQuestion } from "./responseValidationService";

function createBaseResponse(overrides: Partial<AttemptResponse> = {}): AttemptResponse {
  return {
    selectedOptionIds: [],
    textAnswer: null,
    numericAnswer: null,
    sequenceAnswer: null,
    selectedEntityIds: null,
    wasSkipped: false,
    wasTimeout: false,
    submittedAt: "2026-05-25T22:10:18.420Z",
    ...overrides
  };
}

describe("validateResponseForQuestion", () => {
  it("validates single-answer multiple choice questions", () => {
    const question = questionExamplesByKind.VERBAL_ANALOGY;

    expect(validateResponseForQuestion(question, createBaseResponse()).isValid).toBe(false);
    expect(
      validateResponseForQuestion(
        question,
        createBaseResponse({ selectedOptionIds: ["B"] })
      ).isValid
    ).toBe(true);
  });

  it("validates text input questions", () => {
    const question = questionExamplesByKind.VOCABULARY_DEFINITION;

    expect(
      validateResponseForQuestion(
        question,
        createBaseResponse({ textAnswer: "   " })
      ).isValid
    ).toBe(false);
    expect(
      validateResponseForQuestion(
        question,
        createBaseResponse({ textAnswer: "estado de estabilidade" })
      ).isValid
    ).toBe(true);
  });

  it("validates numeric input questions", () => {
    const question = questionExamplesByKind.ARITHMETIC_PROBLEM;

    expect(
      validateResponseForQuestion(
        question,
        createBaseResponse({ numericAnswer: 300.5 })
      ).isValid
    ).toBe(false);
    expect(
      validateResponseForQuestion(
        question,
        createBaseResponse({ numericAnswer: 300 })
      ).isValid
    ).toBe(true);
  });

  it("validates sequence recall questions", () => {
    const question = questionExamplesByKind.DIGIT_SPAN_BACKWARD;

    expect(
      validateResponseForQuestion(
        question,
        createBaseResponse({ sequenceAnswer: ["1", "7"] })
      ).isValid
    ).toBe(false);
    expect(
      validateResponseForQuestion(
        question,
        createBaseResponse({ sequenceAnswer: ["1", "7", "2", "9", "4"] })
      ).isValid
    ).toBe(true);
  });

  it("validates visual search selections against allowed ids", () => {
    const question = questionExamplesByKind.CANCELLATION;

    expect(
      validateResponseForQuestion(
        question,
        createBaseResponse({ selectedEntityIds: ["nao-existe"] })
      ).isValid
    ).toBe(false);
    expect(
      validateResponseForQuestion(
        question,
        createBaseResponse({ selectedEntityIds: ["r1c1", "r1c4"] })
      ).isValid
    ).toBe(true);
  });
});
