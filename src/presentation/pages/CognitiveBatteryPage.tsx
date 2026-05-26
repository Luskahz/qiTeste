"use client";

import { useEffect, useRef, useState } from "react";

import { finishTestSession } from "@/application/useCases/finishTestSession";
import { startTestSession } from "@/application/useCases/startTestSession";
import { submitAnswer } from "@/application/useCases/submitAnswer";
import type {
  AttemptResponse,
  OptionChange,
  SubmitAnswerCommand,
  UserAnswerAttempt
} from "@/domain/types/answer.types";
import type { PublicQuestion } from "@/domain/types/question.types";
import type { FinalReport } from "@/domain/types/report.types";
import type { TestSession } from "@/domain/types/session.types";
import { QuestionScreen } from "@/presentation/components/QuestionScreen";
import { TestResultScreen } from "@/presentation/components/TestResultScreen";
import { TestStartScreen } from "@/presentation/components/TestStartScreen";
import type { QuestionResponseDraft } from "@/presentation/components/renderers/QuestionRenderer";
import { buildEnvironmentSnapshot } from "@/presentation/utils/environmentSnapshot";
import { prepareQuestionSet, type PresentedQuestion } from "@/presentation/utils/questionPresentation";

interface CognitiveBatteryPageProps {
  testName: string;
  disclaimer: string;
  itemBankVersion: string;
  questions: PublicQuestion[];
}

interface QuestionRuntimeState {
  shownAt: string;
  shownAtMs: number;
  firstInteractionAt: string | null;
  firstInteractionMs: number | null;
  optionChanges: OptionChange[];
  focusLossCount: number;
  focusLossDurationMs: number;
  mouseDistancePx: number;
  keyboardUsed: boolean;
  touchUsed: boolean;
}

function createQuestionRuntimeState() {
  const shownAtMs = Date.now();

  return {
    shownAt: new Date(shownAtMs).toISOString(),
    shownAtMs,
    firstInteractionAt: null,
    firstInteractionMs: null,
    optionChanges: [],
    focusLossCount: 0,
    focusLossDurationMs: 0,
    mouseDistancePx: 0,
    keyboardUsed: false,
    touchUsed: false
  } satisfies QuestionRuntimeState;
}

function createEmptyDraft(): QuestionResponseDraft {
  return {
    selectedOptionIds: [],
    textAnswer: "",
    numericAnswer: "",
    sequenceAnswer: "",
    selectedEntityIds: []
  };
}

function parseSequenceDraft(value: string) {
  return value
    .split(/[\s,;]+/u)
    .map((token) => token.trim())
    .filter((token) => token.length > 0);
}

function parseNumericDraft(value: string) {
  const normalized = value.trim();

  if (normalized.length === 0) {
    return null;
  }

  const parsed = Number(normalized);
  return Number.isNaN(parsed) ? null : parsed;
}

function canSubmitResponse(question: PublicQuestion, draft: QuestionResponseDraft) {
  const { responseFormat } = question;

  switch (responseFormat.type) {
    case "MULTIPLE_CHOICE_SINGLE_ANSWER":
    case "BINARY_CHOICE":
      return draft.selectedOptionIds.length === 1;
    case "MULTIPLE_CHOICE_MULTI_ANSWER":
      return (
        draft.selectedOptionIds.length >= (question.validation.minSelectedOptions ?? 1) &&
        draft.selectedOptionIds.length <=
          (question.validation.maxSelectedOptions ?? responseFormat.options.length)
      );
    case "TEXT_INPUT":
      return draft.textAnswer.trim().length > 0;
    case "NUMERIC_INPUT": {
      const numericValue = parseNumericDraft(draft.numericAnswer);

      if (numericValue === null) {
        return false;
      }

      if (responseFormat.integerOnly && !Number.isInteger(numericValue)) {
        return false;
      }

      return true;
    }
    case "SEQUENCE_RECALL":
      return parseSequenceDraft(draft.sequenceAnswer).length === responseFormat.expectedLength;
    case "VISUAL_SEARCH_SELECTION":
      return (
        draft.selectedEntityIds.length > 0 &&
        draft.selectedEntityIds.length <= responseFormat.maxSelections
      );
    default:
      return false;
  }
}

function buildAttemptResponse(
  question: PublicQuestion,
  draft: QuestionResponseDraft,
  options: {
    wasSkipped: boolean;
    wasTimeout: boolean;
    submittedAt: string;
  }
): AttemptResponse {
  if (options.wasSkipped) {
    return {
      selectedOptionIds: [],
      textAnswer: null,
      numericAnswer: null,
      sequenceAnswer: null,
      selectedEntityIds: null,
      wasSkipped: true,
      wasTimeout: false,
      submittedAt: options.submittedAt
    };
  }

  return {
    selectedOptionIds:
      question.responseFormat.type === "MULTIPLE_CHOICE_SINGLE_ANSWER" ||
      question.responseFormat.type === "MULTIPLE_CHOICE_MULTI_ANSWER" ||
      question.responseFormat.type === "BINARY_CHOICE"
        ? draft.selectedOptionIds
        : [],
    textAnswer:
      question.responseFormat.type === "TEXT_INPUT" ? draft.textAnswer : null,
    numericAnswer:
      question.responseFormat.type === "NUMERIC_INPUT"
        ? parseNumericDraft(draft.numericAnswer)
        : null,
    sequenceAnswer:
      question.responseFormat.type === "SEQUENCE_RECALL"
        ? parseSequenceDraft(draft.sequenceAnswer)
        : null,
    selectedEntityIds:
      question.responseFormat.type === "VISUAL_SEARCH_SELECTION"
        ? draft.selectedEntityIds
        : null,
    wasSkipped: false,
    wasTimeout: options.wasTimeout,
    submittedAt: options.submittedAt
  };
}

function downloadJson(filename: string, payload: unknown) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json;charset=utf-8"
  });
  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.URL.revokeObjectURL(url);
}

export default function CognitiveBatteryPage({
  testName,
  disclaimer,
  itemBankVersion,
  questions
}: CognitiveBatteryPageProps) {
  const [screen, setScreen] = useState<"start" | "question" | "result">("start");
  const [participantReference, setParticipantReference] = useState("");
  const [session, setSession] = useState<TestSession | null>(null);
  const [presentedQuestions, setPresentedQuestions] = useState<PresentedQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responseDraft, setResponseDraft] = useState<QuestionResponseDraft>(createEmptyDraft);
  const [attempts, setAttempts] = useState<UserAnswerAttempt[]>([]);
  const [finalReport, setFinalReport] = useState<FinalReport | null>(null);
  const [remainingMs, setRemainingMs] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [readingLockMs, setReadingLockMs] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const attemptsRef = useRef<UserAnswerAttempt[]>([]);
  const responseDraftRef = useRef<QuestionResponseDraft>(createEmptyDraft());
  const runtimeRef = useRef<QuestionRuntimeState | null>(null);
  const hiddenAtRef = useRef<number | null>(null);
  const lastPointerPositionRef = useRef<{ x: number; y: number } | null>(null);
  const hasSubmittedRef = useRef(false);

  const currentQuestion = presentedQuestions[currentIndex] ?? null;

  useEffect(() => {
    attemptsRef.current = attempts;
  }, [attempts]);

  useEffect(() => {
    responseDraftRef.current = responseDraft;
  }, [responseDraft]);

  function markFirstInteraction() {
    if (!runtimeRef.current || runtimeRef.current.firstInteractionAt) {
      return;
    }

    runtimeRef.current.firstInteractionMs = Date.now();
    runtimeRef.current.firstInteractionAt = new Date(
      runtimeRef.current.firstInteractionMs
    ).toISOString();
  }

  function pushOptionChange(fromOptionId: string | null, toOptionId: string | null) {
    const runtime = runtimeRef.current;

    if (!runtime) {
      return;
    }

    runtime.optionChanges.push({
      fromOptionId,
      toOptionId,
      changedAt: new Date().toISOString()
    });
  }

  function updateDraft(updater: (current: QuestionResponseDraft) => QuestionResponseDraft) {
    setResponseDraft((current) => {
      const next = updater(current);
      responseDraftRef.current = next;
      return next;
    });
  }

  function resetQuestionState(nextQuestion: PresentedQuestion) {
    runtimeRef.current = createQuestionRuntimeState();
    hiddenAtRef.current = null;
    lastPointerPositionRef.current = null;
    hasSubmittedRef.current = false;
    setResponseDraft(createEmptyDraft());
    responseDraftRef.current = createEmptyDraft();
    setRemainingMs(nextQuestion.timing.timeLimitSeconds * 1000);
    setElapsedMs(0);
    setReadingLockMs(nextQuestion.timing.minimumReadingTimeSeconds * 1000);
    setErrorMessage("");
  }

  useEffect(() => {
    if (screen !== "question" || !currentQuestion) {
      return undefined;
    }

    resetQuestionState(currentQuestion);

    const tickId = window.setInterval(() => {
      const runtime = runtimeRef.current;

      if (!runtime) {
        return;
      }

      const nextElapsedMs = Date.now() - runtime.shownAtMs;
      const questionTimeLimitMs = currentQuestion.timing.timeLimitSeconds * 1000;
      const questionReadingLockMs =
        currentQuestion.timing.minimumReadingTimeSeconds * 1000;
      const nextRemainingMs = Math.max(questionTimeLimitMs - nextElapsedMs, 0);

      setElapsedMs(nextElapsedMs);
      setRemainingMs(nextRemainingMs);
      setReadingLockMs(Math.max(questionReadingLockMs - nextElapsedMs, 0));

      if (nextRemainingMs === 0 && !hasSubmittedRef.current) {
        hasSubmittedRef.current = true;
        void handleSubmit({ wasSkipped: false, wasTimeout: true });
      }
    }, 100);

    const handleVisibilityChange = () => {
      const runtime = runtimeRef.current;

      if (!runtime) {
        return;
      }

      if (document.hidden) {
        hiddenAtRef.current = Date.now();
        return;
      }

      if (hiddenAtRef.current) {
        runtime.focusLossCount += 1;
        runtime.focusLossDurationMs += Date.now() - hiddenAtRef.current;
        hiddenAtRef.current = null;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const runtime = runtimeRef.current;

      if (!runtime || event.pointerType !== "mouse") {
        return;
      }

      const nextPoint = { x: event.clientX, y: event.clientY };
      const previousPoint = lastPointerPositionRef.current;

      if (previousPoint) {
        const deltaX = nextPoint.x - previousPoint.x;
        const deltaY = nextPoint.y - previousPoint.y;
        runtime.mouseDistancePx += Math.sqrt(deltaX ** 2 + deltaY ** 2);
      }

      lastPointerPositionRef.current = nextPoint;
    };

    const handlePointerDown = (event: PointerEvent) => {
      const runtime = runtimeRef.current;

      if (!runtime) {
        return;
      }

      if (event.pointerType === "touch") {
        runtime.touchUsed = true;
      }
    };

    const handleKeyDown = () => {
      const runtime = runtimeRef.current;

      if (!runtime) {
        return;
      }

      runtime.keyboardUsed = true;
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearInterval(tickId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex, currentQuestion, screen]);

  function handleStart() {
    const nextSession = startTestSession({
      testName,
      itemBankVersion,
      userId: participantReference.trim() || null
    });

    setSession(nextSession);
    setPresentedQuestions(prepareQuestionSet(questions));
    setCurrentIndex(0);
    setResponseDraft(createEmptyDraft());
    responseDraftRef.current = createEmptyDraft();
    setAttempts([]);
    attemptsRef.current = [];
    setFinalReport(null);
    setScreen("question");
    setErrorMessage("");
  }

  function handleSelectOption(optionId: string) {
    const previousOptionId = responseDraftRef.current.selectedOptionIds[0] ?? null;

    if (previousOptionId === optionId) {
      return;
    }

    markFirstInteraction();
    pushOptionChange(previousOptionId, optionId);
    updateDraft((current) => ({
      ...current,
      selectedOptionIds: [optionId]
    }));
  }

  function handleToggleOption(optionId: string) {
    markFirstInteraction();

    updateDraft((current) => {
      const isSelected = current.selectedOptionIds.includes(optionId);
      const nextSelectedOptionIds = isSelected
        ? current.selectedOptionIds.filter((currentOptionId) => currentOptionId !== optionId)
        : [...current.selectedOptionIds, optionId];

      pushOptionChange(isSelected ? optionId : null, isSelected ? null : optionId);

      return {
        ...current,
        selectedOptionIds: nextSelectedOptionIds
      };
    });
  }

  function handleTextAnswerChange(value: string) {
    markFirstInteraction();
    updateDraft((current) => ({
      ...current,
      textAnswer: value
    }));
  }

  function handleNumericAnswerChange(value: string) {
    markFirstInteraction();
    updateDraft((current) => ({
      ...current,
      numericAnswer: value
    }));
  }

  function handleSequenceAnswerChange(value: string) {
    markFirstInteraction();
    updateDraft((current) => ({
      ...current,
      sequenceAnswer: value
    }));
  }

  function handleToggleEntity(entityId: string) {
    markFirstInteraction();

    updateDraft((current) => {
      const isSelected = current.selectedEntityIds.includes(entityId);
      const nextSelectedEntityIds = isSelected
        ? current.selectedEntityIds.filter((currentEntityId) => currentEntityId !== entityId)
        : [...current.selectedEntityIds, entityId];

      pushOptionChange(isSelected ? entityId : null, isSelected ? null : entityId);

      return {
        ...current,
        selectedEntityIds: nextSelectedEntityIds
      };
    });
  }

  async function handleSubmit({
    wasSkipped,
    wasTimeout
  }: {
    wasSkipped: boolean;
    wasTimeout: boolean;
  }) {
    if (!session || !currentQuestion || !runtimeRef.current) {
      return;
    }

    const runtime = runtimeRef.current;
    const answeredAtMs = Date.now();
    const answeredAt = new Date(answeredAtMs).toISOString();
    const firstInteractionMs = runtime.firstInteractionMs ?? answeredAtMs;
    const responseTimeMs = answeredAtMs - runtime.shownAtMs;
    const timeLimitMs = currentQuestion.timing.timeLimitSeconds * 1000;
    const command: SubmitAnswerCommand = {
      session,
      questionId: currentQuestion.id,
      response: buildAttemptResponse(currentQuestion, responseDraftRef.current, {
        wasSkipped,
        wasTimeout,
        submittedAt: answeredAt
      }),
      timing: {
        shownAt: runtime.shownAt,
        firstInteractionAt: runtime.firstInteractionAt,
        answeredAt,
        responseTimeMs,
        readingTimeMs: Math.max(firstInteractionMs - runtime.shownAtMs, 0),
        interactionTimeMs: Math.max(answeredAtMs - firstInteractionMs, 0),
        timeLimitMs,
        timeRemainingMs: Math.max(timeLimitMs - responseTimeMs, 0)
      },
      behavior: {
        optionChanges: runtime.optionChanges,
        totalOptionChanges: runtime.optionChanges.length,
        focusLossCount: runtime.focusLossCount,
        focusLossDurationMs: runtime.focusLossDurationMs,
        mouseDistancePx: Math.round(runtime.mouseDistancePx),
        keyboardUsed: runtime.keyboardUsed,
        touchUsed: runtime.touchUsed
      },
      environment: buildEnvironmentSnapshot()
    };

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const result = await submitAnswer(command);
      const nextAttempts = [...attemptsRef.current, result.attempt];

      setAttempts(nextAttempts);
      attemptsRef.current = nextAttempts;

      if (currentIndex >= presentedQuestions.length - 1) {
        const report = finishTestSession({
          session,
          questions,
          attempts: nextAttempts
        });

        setFinalReport(report);
        setScreen("result");
      } else {
        setCurrentIndex((current) => current + 1);
      }
    } catch (error) {
      hasSubmittedRef.current = false;
      setErrorMessage(
        error instanceof Error ? error.message : "Falha ao registrar a resposta."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleRestart() {
    setScreen("start");
    setSession(null);
    setPresentedQuestions([]);
    setCurrentIndex(0);
    setResponseDraft(createEmptyDraft());
    responseDraftRef.current = createEmptyDraft();
    setAttempts([]);
    attemptsRef.current = [];
    setFinalReport(null);
    setRemainingMs(0);
    setElapsedMs(0);
    setReadingLockMs(0);
    setIsSubmitting(false);
    setErrorMessage("");
  }

  function submitManualAnswer() {
    if (!currentQuestion || hasSubmittedRef.current || !canSubmitResponse(currentQuestion, responseDraft)) {
      return;
    }

    hasSubmittedRef.current = true;
    void handleSubmit({ wasSkipped: false, wasTimeout: false });
  }

  function skipQuestion() {
    if (!currentQuestion || hasSubmittedRef.current) {
      return;
    }

    hasSubmittedRef.current = true;
    void handleSubmit({ wasSkipped: true, wasTimeout: false });
  }

  return (
    <main className="app-shell">
      <div className="background-glow background-glow-left" />
      <div className="background-glow background-glow-right" />

      <div className="app-frame">
        {screen === "start" ? (
          <TestStartScreen
            testName={testName}
            disclaimer={disclaimer}
            questionCount={questions.length}
            participantReference={participantReference}
            onParticipantReferenceChange={setParticipantReference}
            onStart={handleStart}
          />
        ) : null}

        {screen === "question" && currentQuestion ? (
          <>
            <QuestionScreen
              question={currentQuestion}
              currentIndex={currentIndex}
              totalQuestions={presentedQuestions.length}
              remainingMs={remainingMs}
              elapsedMs={elapsedMs}
              readingLockMs={readingLockMs}
              response={responseDraft}
              isSubmitting={isSubmitting}
              canSubmit={canSubmitResponse(currentQuestion, responseDraft)}
              onSelectOption={handleSelectOption}
              onToggleOption={handleToggleOption}
              onTextAnswerChange={handleTextAnswerChange}
              onNumericAnswerChange={handleNumericAnswerChange}
              onSequenceAnswerChange={handleSequenceAnswerChange}
              onToggleEntity={handleToggleEntity}
              onSubmit={submitManualAnswer}
              onSkip={skipQuestion}
            />

            {errorMessage ? (
              <p className="inline-error" style={{ marginTop: "16px" }}>
                {errorMessage}
              </p>
            ) : null}
          </>
        ) : null}

        {screen === "result" && finalReport ? (
          <TestResultScreen
            report={finalReport}
            onRestart={handleRestart}
            onExportAttempts={() =>
              downloadJson(
                `attempts-${finalReport.testSessionId}.json`,
                finalReport.attempts
              )
            }
            onExportReport={() =>
              downloadJson(`report-${finalReport.testSessionId}.json`, finalReport)
            }
          />
        ) : null}
      </div>
    </main>
  );
}
