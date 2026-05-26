import type { AttemptResponse, UserAnswerAttempt } from "@/domain/types/answer.types";

function hasNonEmptyText(value: string | null) {
  return Boolean(value && value.trim().length > 0);
}

function hasNonEmptySequence(value: string[] | null) {
  return Boolean(
    value &&
      value.some((token) => token.trim().length > 0)
  );
}

export function hasAnsweredPayload(response: AttemptResponse) {
  return (
    response.selectedOptionIds.length > 0 ||
    hasNonEmptyText(response.textAnswer) ||
    (response.numericAnswer !== null && !Number.isNaN(response.numericAnswer)) ||
    hasNonEmptySequence(response.sequenceAnswer) ||
    (response.selectedEntityIds?.length ?? 0) > 0
  );
}

export function isResponseAnswered(response: AttemptResponse) {
  return !response.wasSkipped && !response.wasTimeout && hasAnsweredPayload(response);
}

export function isAttemptAnswered(attempt: UserAnswerAttempt) {
  return isResponseAnswered(attempt.response);
}
