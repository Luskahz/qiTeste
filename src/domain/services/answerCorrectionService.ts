import { createHash, randomUUID } from "node:crypto";

import type {
  AttemptResponse,
  CorrectionResult,
  SubmitAnswerCommand,
  SubmitAnswerFeedback,
  SubmitAnswerResult,
  UserAnswerAttempt
} from "@/domain/types/answer.types";
import type {
  ChoiceAnswerKey,
  NumericAnswerKey,
  Question,
  SequenceAnswerKey,
  TextAnswerKey,
  VisualSearchAnswerKey
} from "@/domain/types/question.types";
import { calculateDerivedMetrics } from "./metricsCalculator";
import { hasAnsweredPayload, isResponseAnswered } from "./attemptState";
import {
  isChoiceResponseFormat,
  isSequenceRecallFormat,
  isVisualSearchSelectionFormat
} from "./questionFormatUtils";
import { validateResponseForQuestion } from "./responseValidationService";

function round(value: number, decimals = 4) {
  return Number(value.toFixed(decimals));
}

function normalizeStringSet(values: string[]) {
  return Array.from(
    new Set(
      values
        .map((value) => value.trim())
        .filter((value) => value.length > 0)
    )
  ).sort();
}

function normalizeSequence(values: string[] | null) {
  if (!values) {
    return null;
  }

  const normalized = values
    .map((value) => value.trim())
    .filter((value) => value.length > 0);

  return normalized.length > 0 ? normalized : null;
}

function normalizeTextAnswer(value: string | null) {
  const normalized = value?.trim() ?? "";
  return normalized.length > 0 ? normalized : null;
}

function hashValue(value: string) {
  return `sha256:${createHash("sha256").update(value).digest("hex")}`;
}

function isExactMatch(selectedValues: string[], correctValues: string[]) {
  const normalizedSelected = normalizeStringSet(selectedValues);
  const normalizedCorrect = normalizeStringSet(correctValues);

  if (normalizedSelected.length !== normalizedCorrect.length) {
    return false;
  }

  return normalizedSelected.every((value, index) => value === normalizedCorrect[index]);
}

function areSequencesEqual(left: string[] | null, right: string[]) {
  if (!left || left.length !== right.length) {
    return false;
  }

  return left.every((token, index) => token === right[index]);
}

function normalizeResponse(command: SubmitAnswerCommand): AttemptResponse {
  return {
    ...command.response,
    selectedOptionIds: normalizeStringSet(command.response.selectedOptionIds),
    textAnswer: normalizeTextAnswer(command.response.textAnswer),
    sequenceAnswer: normalizeSequence(command.response.sequenceAnswer),
    selectedEntityIds: command.response.selectedEntityIds
      ? normalizeStringSet(command.response.selectedEntityIds)
      : null
  };
}

function buildCheatingSignals(
  command: SubmitAnswerCommand,
  question: Question,
  normalizedResponse: AttemptResponse
) {
  const signals: string[] = [];

  if (command.behavior.focusLossCount > 2) {
    signals.push("HIGH_FOCUS_LOSS");
  }

  if (
    command.timing.readingTimeMs < question.timing.minimumReadingTimeSeconds * 1000 &&
    !command.response.wasTimeout &&
    hasAnsweredPayload(normalizedResponse)
  ) {
    signals.push("VERY_FAST_RESPONSE");
  }

  if (command.behavior.totalOptionChanges >= 4) {
    signals.push("HIGH_OPTION_CHANGE_VOLUME");
  }

  return signals;
}

function buildBaseCorrection(question: Question) {
  return {
    maxScore: round(question.answerKey.score.correct * question.difficulty.weight),
    scoringStrategy: question.answerKey.scoringStrategy,
    correctOptionIds: [],
    correctNumericAnswer: null,
    acceptedTextAnswers: null,
    correctSequence: null,
    correctEntityIds: null
  } satisfies Omit<
    CorrectionResult,
    "isCorrect" | "rawScore" | "weightedScore" | "accuracy"
  >;
}

function buildChoiceCorrection(
  question: Question,
  normalizedResponse: AttemptResponse
): Pick<
  CorrectionResult,
  "isCorrect" | "accuracy" | "correctOptionIds" | "correctNumericAnswer" | "acceptedTextAnswers" | "correctSequence" | "correctEntityIds"
> {
  const correctOptionIds = normalizeStringSet(
    (question.answerKey as ChoiceAnswerKey).correctOptionIds
  );
  const isCorrect = isExactMatch(normalizedResponse.selectedOptionIds, correctOptionIds);

  return {
    isCorrect,
    accuracy: isCorrect ? 1 : 0,
    correctOptionIds,
    correctNumericAnswer: null,
    acceptedTextAnswers: null,
    correctSequence: null,
    correctEntityIds: null
  };
}

function buildNumericCorrection(
  question: Question,
  normalizedResponse: AttemptResponse
) {
  const answerKey = question.answerKey as NumericAnswerKey;
  const numericAnswer = normalizedResponse.numericAnswer;
  const tolerance = answerKey.acceptedTolerance;
  const isCorrect =
    numericAnswer !== null &&
    Math.abs(numericAnswer - answerKey.correctNumericAnswer) <= tolerance;

  return {
    isCorrect,
    accuracy: isCorrect ? 1 : 0,
    correctOptionIds: [],
    correctNumericAnswer: answerKey.correctNumericAnswer,
    acceptedTextAnswers: null,
    correctSequence: null,
    correctEntityIds: null
  };
}

function buildTextCorrection(question: Question, normalizedResponse: AttemptResponse) {
  const answerKey = question.answerKey as TextAnswerKey;
  const provided = normalizedResponse.textAnswer;
  const acceptedAnswers = answerKey.acceptedAnswers.map((answer) => answer.trim());
  const normalize = (value: string) =>
    answerKey.caseSensitive ? value.trim() : value.trim().toLowerCase();
  const isCorrect =
    provided !== null &&
    acceptedAnswers.some((answer) => normalize(answer) === normalize(provided));

  return {
    isCorrect,
    accuracy: isCorrect ? 1 : 0,
    correctOptionIds: [],
    correctNumericAnswer: null,
    acceptedTextAnswers: acceptedAnswers,
    correctSequence: null,
    correctEntityIds: null
  };
}

function buildSequenceCorrection(
  question: Question,
  normalizedResponse: AttemptResponse
) {
  const answerKey = question.answerKey as SequenceAnswerKey;
  const correctSequence = answerKey.correctSequence.map((token) => token.trim());
  const isCorrect = areSequencesEqual(normalizedResponse.sequenceAnswer, correctSequence);

  return {
    isCorrect,
    accuracy: isCorrect ? 1 : 0,
    correctOptionIds: [],
    correctNumericAnswer: null,
    acceptedTextAnswers: null,
    correctSequence,
    correctEntityIds: null
  };
}

function buildVisualSearchCorrection(
  question: Question,
  normalizedResponse: AttemptResponse
) {
  const answerKey = question.answerKey as VisualSearchAnswerKey;
  const correctEntityIds = normalizeStringSet(answerKey.correctEntityIds);
  const selectedEntityIds = normalizedResponse.selectedEntityIds ?? [];
  const isCorrect = isExactMatch(selectedEntityIds, correctEntityIds);

  return {
    isCorrect,
    accuracy: isCorrect ? 1 : 0,
    correctOptionIds: [],
    correctNumericAnswer: null,
    acceptedTextAnswers: null,
    correctSequence: null,
    correctEntityIds
  };
}

function buildCorrectionFields(question: Question, normalizedResponse: AttemptResponse) {
  const responseFormat = question.responseFormat;

  if (isChoiceResponseFormat(responseFormat)) {
    return buildChoiceCorrection(question, normalizedResponse);
  }

  if (responseFormat.type === "NUMERIC_INPUT") {
    return buildNumericCorrection(question, normalizedResponse);
  }

  if (responseFormat.type === "TEXT_INPUT") {
    return buildTextCorrection(question, normalizedResponse);
  }

  if (isSequenceRecallFormat(responseFormat)) {
    return buildSequenceCorrection(question, normalizedResponse);
  }

  if (isVisualSearchSelectionFormat(responseFormat)) {
    return buildVisualSearchCorrection(question, normalizedResponse);
  }

  return {
    isCorrect: false,
    accuracy: 0,
    correctOptionIds: [],
    correctNumericAnswer: null,
    acceptedTextAnswers: null,
    correctSequence: null,
    correctEntityIds: null
  };
}

function buildRawScore(question: Question, isAnswered: boolean, isCorrect: boolean, wasTimeout: boolean) {
  if (wasTimeout) {
    return question.answerKey.score.timeout;
  }

  if (!isAnswered) {
    return question.answerKey.score.skipped;
  }

  return isCorrect
    ? question.answerKey.score.correct
    : question.answerKey.score.incorrect;
}

function buildFeedback(
  question: Question,
  correction: CorrectionResult
): SubmitAnswerFeedback | undefined {
  if (!question.presentation.showFeedbackAfterAnswer) {
    return undefined;
  }

  return {
    isCorrect: correction.isCorrect,
    explanation: question.answerKey.explanation,
    correctOptionIds: correction.correctOptionIds,
    correctNumericAnswer: correction.correctNumericAnswer,
    correctSequence: correction.correctSequence,
    correctEntityIds: correction.correctEntityIds
  };
}

export function correctAnswerAttempt(
  command: SubmitAnswerCommand,
  question: Question,
  requestMeta: { ipAddress?: string | null } = {}
): SubmitAnswerResult {
  const normalizedResponse = normalizeResponse(command);
  const validationResult = validateResponseForQuestion(question, normalizedResponse);

  if (!validationResult.isValid) {
    throw new Error(validationResult.errors.join(" "));
  }

  const isAnswered = isResponseAnswered(normalizedResponse);
  const correctionFields = buildCorrectionFields(question, normalizedResponse);
  const isCorrect = isAnswered && correctionFields.isCorrect;
  const rawScore = buildRawScore(
    question,
    isAnswered,
    isCorrect,
    normalizedResponse.wasTimeout
  );
  const correctionAccuracy = isCorrect ? 1 : 0;
  const derivedMetrics = calculateDerivedMetrics({
    isAnswered,
    accuracy: correctionAccuracy,
    responseTimeMs: command.timing.responseTimeMs,
    timeLimitMs: command.timing.timeLimitMs,
    totalOptionChanges: command.behavior.totalOptionChanges,
    focusLossCount: command.behavior.focusLossCount,
    accuracyWeight: question.metricsConfig.accuracyWeight,
    responseTimeWeight: question.metricsConfig.responseTimeWeight
  });

  const now = new Date().toISOString();
  const responseHashPayload = JSON.stringify({
    sessionId: command.session.testSessionId,
    questionId: command.questionId,
    response: normalizedResponse,
    submittedAt: normalizedResponse.submittedAt,
    responseTimeMs: command.timing.responseTimeMs
  });

  const correction: CorrectionResult = {
    ...buildBaseCorrection(question),
    ...correctionFields,
    isCorrect,
    rawScore: round(rawScore),
    weightedScore: round(rawScore * question.difficulty.weight),
    accuracy: correctionAccuracy
  };

  const attempt: UserAnswerAttempt = {
    id: `attempt-item-${randomUUID()}`,
    session: command.session,
    question: {
      id: question.id,
      version: question.version,
      kind: question.kind,
      responseFormatType: question.responseFormat.type,
      domain: question.classification.domain,
      subdomain: question.classification.subdomain,
      difficultyLevel: question.difficulty.level,
      difficultyLabel: question.difficulty.label,
      weight: question.difficulty.weight
    },
    response: normalizedResponse,
    timing: command.timing,
    behavior: command.behavior,
    correction,
    derivedMetrics,
    environment: command.environment,
    integrity: {
      clientGenerated: true,
      serverCorrected: true,
      correctionMode: "SERVER",
      possibleCheatingSignals: buildCheatingSignals(
        command,
        question,
        normalizedResponse
      ),
      responseHash: hashValue(responseHashPayload),
      ipAddressHash: hashValue(requestMeta.ipAddress ?? "unknown")
    },
    audit: {
      createdAt: now,
      receivedAt: now,
      correctedAt: now
    }
  };

  return {
    attempt,
    feedback: buildFeedback(question, correction)
  };
}
