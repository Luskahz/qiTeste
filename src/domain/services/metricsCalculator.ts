import type { BehaviorMetrics, DerivedMetrics, UserAnswerAttempt } from "@/domain/types/answer.types";
import { isAttemptAnswered } from "./attemptState";

function clamp(value: number, minimum = 0, maximum = 1) {
  return Math.min(Math.max(value, minimum), maximum);
}

function round(value: number, decimals = 4) {
  return Number(value.toFixed(decimals));
}

export function average(values: number[]) {
  if (values.length === 0) {
    return 0;
  }

  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function averageDefined(values: Array<number | null>) {
  const definedValues = values.filter((value): value is number => value !== null);
  return round(average(definedValues));
}

export function calculateAccuracy(correctAnswers: number, answeredQuestions: number) {
  if (answeredQuestions === 0) {
    return 0;
  }

  return round(correctAnswers / answeredQuestions);
}

export function calculateNormalizedResponseTime(responseTimeMs: number, timeLimitMs: number) {
  if (timeLimitMs <= 0) {
    return 1;
  }

  return round(clamp(responseTimeMs / timeLimitMs));
}

export function calculateSpeedScore(normalizedResponseTime: number) {
  return round(1 - clamp(normalizedResponseTime));
}

export function calculateHesitationIndex(
  totalOptionChanges: number,
  normalizedResponseTime: number,
  focusLossCount: number
) {
  return round(
    clamp(
      totalOptionChanges * 0.15 + normalizedResponseTime * 0.5 + focusLossCount * 0.1
    )
  );
}

export function calculateConfidenceProxy(hesitationIndex: number) {
  return round(Math.max(1 - hesitationIndex, 0));
}

export function calculateEfficiencyScore(
  accuracy: number,
  speedScore: number,
  accuracyWeight: number,
  responseTimeWeight: number
) {
  return round(accuracyWeight * accuracy + responseTimeWeight * speedScore);
}

export function calculateDerivedMetrics(input: {
  isAnswered: boolean;
  accuracy: number;
  responseTimeMs: number;
  timeLimitMs: number;
  totalOptionChanges: number;
  focusLossCount: number;
  accuracyWeight: number;
  responseTimeWeight: number;
}): DerivedMetrics {
  const normalizedResponseTime = calculateNormalizedResponseTime(
    input.responseTimeMs,
    input.timeLimitMs
  );

  if (!input.isAnswered) {
    return {
      normalizedResponseTime,
      speedScore: null,
      efficiencyScore: 0,
      hesitationIndex: null,
      confidenceProxy: null,
      domainContribution: {
        accuracyContribution: round(input.accuracyWeight),
        speedContribution: round(input.responseTimeWeight)
      }
    };
  }

  const speedScore = calculateSpeedScore(normalizedResponseTime);
  const hesitationIndex = calculateHesitationIndex(
    input.totalOptionChanges,
    normalizedResponseTime,
    input.focusLossCount
  );
  const confidenceProxy = calculateConfidenceProxy(hesitationIndex);
  const efficiencyScore = calculateEfficiencyScore(
    input.accuracy,
    speedScore,
    input.accuracyWeight,
    input.responseTimeWeight
  );

  return {
    normalizedResponseTime,
    speedScore,
    efficiencyScore,
    hesitationIndex,
    confidenceProxy,
    domainContribution: {
      accuracyContribution: round(input.accuracyWeight),
      speedContribution: round(input.responseTimeWeight)
    }
  };
}

export function calculateResponseChangeRate(attempts: UserAnswerAttempt[]) {
  const answeredAttempts = attempts.filter(isAttemptAnswered);

  if (answeredAttempts.length === 0) {
    return 0;
  }

  const changedAttempts = answeredAttempts.filter(
    (attempt) => attempt.behavior.totalOptionChanges > 0
  ).length;

  return round(changedAttempts / answeredAttempts.length);
}

export function calculateAverageOptionChanges(attempts: UserAnswerAttempt[]) {
  return round(average(attempts.map((attempt) => attempt.behavior.totalOptionChanges)));
}

export function calculateDomainConsistencyIndex(domainAccuracies: number[]) {
  if (domainAccuracies.length <= 1) {
    return 1;
  }

  const mean = average(domainAccuracies);
  const variance = average(domainAccuracies.map((value) => (value - mean) ** 2));
  const standardDeviation = Math.sqrt(variance);

  return round(clamp(1 - standardDeviation));
}

export function summarizeBehavior(behavior: BehaviorMetrics[]) {
  return {
    focusLossCount: behavior.reduce((sum, item) => sum + item.focusLossCount, 0),
    focusLossDurationMs: behavior.reduce((sum, item) => sum + item.focusLossDurationMs, 0),
    totalOptionChanges: behavior.reduce((sum, item) => sum + item.totalOptionChanges, 0)
  };
}
