import type { UserAnswerAttempt } from "@/domain/types/answer.types";
import type {
  DifficultyMetrics,
  DomainMetrics,
  SubdomainMetrics,
  SummaryMetrics
} from "@/domain/types/metrics.types";
import type { PublicQuestion, Question } from "@/domain/types/question.types";
import type { FinalReport } from "@/domain/types/report.types";
import type { TestSession } from "@/domain/types/session.types";
import {
  average,
  averageDefined,
  calculateAccuracy,
  calculateAverageOptionChanges,
  calculateDomainConsistencyIndex,
  calculateResponseChangeRate
} from "./metricsCalculator";
import { isAttemptAnswered } from "./attemptState";

const DISCLAIMER =
  "Instrumento experimental de coleta de métricas. Não é teste psicológico padronizado e não fornece QI clínico.";

function round(value: number, decimals = 4) {
  return Number(value.toFixed(decimals));
}

function humanizeToken(value: string | null) {
  if (!value) {
    return "sem classificação";
  }

  return value
    .toLowerCase()
    .split("_")
    .map((chunk) => chunk.charAt(0).toUpperCase() + chunk.slice(1))
    .join(" ");
}

function averageResponseTimeMs(attempts: UserAnswerAttempt[]) {
  return Math.round(average(attempts.map((attempt) => attempt.timing.responseTimeMs)));
}

function buildSummaryMetrics(
  questions: Array<Question | PublicQuestion>,
  attempts: UserAnswerAttempt[]
): SummaryMetrics {
  const answeredAttempts = attempts.filter(isAttemptAnswered);
  const skippedAttempts = attempts.filter((attempt) => attempt.response.wasSkipped);
  const timeoutAttempts = attempts.filter((attempt) => attempt.response.wasTimeout);
  const correctAnswers = answeredAttempts.filter((attempt) => attempt.correction.isCorrect).length;
  const rawScore = attempts.reduce((sum, attempt) => sum + attempt.correction.rawScore, 0);
  const weightedScore = attempts.reduce(
    (sum, attempt) => sum + attempt.correction.weightedScore,
    0
  );
  const maxWeightedScore = questions.reduce(
    (sum, question) => sum + question.difficulty.weight,
    0
  );
  const averageEfficiencyAnsweredOnly = round(
    average(answeredAttempts.map((attempt) => attempt.derivedMetrics.efficiencyScore))
  );
  const averageEfficiencyIncludingSkipped = round(
    average(attempts.map((attempt) => attempt.derivedMetrics.efficiencyScore))
  );

  return {
    totalQuestions: questions.length,
    answeredQuestions: answeredAttempts.length,
    correctAnswers,
    incorrectAnswers: answeredAttempts.length - correctAnswers,
    skippedQuestions: skippedAttempts.length,
    timeoutQuestions: timeoutAttempts.length,
    accuracy: calculateAccuracy(correctAnswers, answeredAttempts.length),
    rawScore: round(rawScore),
    weightedScore: round(weightedScore),
    maxWeightedScore: round(maxWeightedScore),
    averageResponseTimeMs: averageResponseTimeMs(answeredAttempts),
    averageEfficiencyScore: averageEfficiencyAnsweredOnly,
    averageEfficiencyAnsweredOnly,
    averageEfficiencyIncludingSkipped,
    averageHesitationIndex: averageDefined(
      answeredAttempts.map((attempt) => attempt.derivedMetrics.hesitationIndex)
    ),
    averageConfidenceProxy: averageDefined(
      answeredAttempts.map((attempt) => attempt.derivedMetrics.confidenceProxy)
    ),
    responseChangeRate: calculateResponseChangeRate(attempts),
    averageOptionChanges: calculateAverageOptionChanges(attempts),
    domainConsistencyIndex: 0
  };
}

function buildDomainMetrics(
  questions: Array<Question | PublicQuestion>,
  attempts: UserAnswerAttempt[]
): DomainMetrics[] {
  const domains = Array.from(
    new Set(questions.map((question) => question.classification.domain))
  );

  return domains.map((domain) => {
    const totalQuestions = questions.filter(
      (question) => question.classification.domain === domain
    ).length;
    const groupAttempts = attempts.filter((attempt) => attempt.question.domain === domain);
    const answeredAttempts = groupAttempts.filter(isAttemptAnswered);
    const correctAnswers = answeredAttempts.filter((attempt) => attempt.correction.isCorrect).length;

    return {
      domain,
      totalQuestions,
      answeredQuestions: answeredAttempts.length,
      correctAnswers,
      accuracy: calculateAccuracy(correctAnswers, answeredAttempts.length),
      averageResponseTimeMs: averageResponseTimeMs(answeredAttempts),
      weightedScore: round(
        groupAttempts.reduce((sum, attempt) => sum + attempt.correction.weightedScore, 0)
      ),
      efficiencyScore: round(
        average(answeredAttempts.map((attempt) => attempt.derivedMetrics.efficiencyScore))
      ),
      hesitationIndex: averageDefined(
        answeredAttempts.map((attempt) => attempt.derivedMetrics.hesitationIndex)
      ),
      averageOptionChanges: round(
        average(groupAttempts.map((attempt) => attempt.behavior.totalOptionChanges))
      )
    };
  });
}

function buildSubdomainMetrics(
  questions: Array<Question | PublicQuestion>,
  attempts: UserAnswerAttempt[]
): SubdomainMetrics[] {
  const subdomains = Array.from(
    new Set(questions.map((question) => question.classification.subdomain))
  );

  return subdomains.map((subdomain) => {
    const totalQuestions = questions.filter(
      (question) => question.classification.subdomain === subdomain
    ).length;
    const groupAttempts = attempts.filter((attempt) => attempt.question.subdomain === subdomain);
    const answeredAttempts = groupAttempts.filter(isAttemptAnswered);
    const correctAnswers = answeredAttempts.filter((attempt) => attempt.correction.isCorrect).length;

    return {
      subdomain,
      totalQuestions,
      answeredQuestions: answeredAttempts.length,
      correctAnswers,
      accuracy: calculateAccuracy(correctAnswers, answeredAttempts.length),
      averageResponseTimeMs: averageResponseTimeMs(answeredAttempts),
      weightedScore: round(
        groupAttempts.reduce((sum, attempt) => sum + attempt.correction.weightedScore, 0)
      ),
      efficiencyScore: round(
        average(answeredAttempts.map((attempt) => attempt.derivedMetrics.efficiencyScore))
      ),
      hesitationIndex: averageDefined(
        answeredAttempts.map((attempt) => attempt.derivedMetrics.hesitationIndex)
      )
    };
  });
}

function buildDifficultyMetrics(
  questions: Array<Question | PublicQuestion>,
  attempts: UserAnswerAttempt[]
): DifficultyMetrics[] {
  const levels = Array.from(
    new Set(questions.map((question) => question.difficulty.level))
  ).sort((left, right) => left - right);

  return levels.map((difficultyLevel) => {
    const difficultyQuestions = questions.filter(
      (question) => question.difficulty.level === difficultyLevel
    );
    const groupAttempts = attempts.filter(
      (attempt) => attempt.question.difficultyLevel === difficultyLevel
    );
    const answeredAttempts = groupAttempts.filter(isAttemptAnswered);
    const correctAnswers = answeredAttempts.filter((attempt) => attempt.correction.isCorrect).length;

    return {
      difficultyLevel,
      difficultyLabel: difficultyQuestions[0]?.difficulty.label ?? "UNKNOWN",
      totalQuestions: difficultyQuestions.length,
      answeredQuestions: answeredAttempts.length,
      correctAnswers,
      accuracy: calculateAccuracy(correctAnswers, answeredAttempts.length),
      averageResponseTimeMs: averageResponseTimeMs(answeredAttempts),
      weightedScore: round(
        groupAttempts.reduce((sum, attempt) => sum + attempt.correction.weightedScore, 0)
      )
    };
  });
}

function buildTechnicalSummary(
  domainMetrics: DomainMetrics[],
  difficultyMetrics: DifficultyMetrics[]
) {
  const rankedDomains = [...domainMetrics].sort((left, right) => {
    if (right.accuracy !== left.accuracy) {
      return right.accuracy - left.accuracy;
    }

    return left.averageResponseTimeMs - right.averageResponseTimeMs;
  });

  const slowestDifficulty = [...difficultyMetrics].sort(
    (left, right) => right.averageResponseTimeMs - left.averageResponseTimeMs
  )[0];
  const bestDomain = rankedDomains[0]?.domain ?? null;
  const weakestDomain = rankedDomains.at(-1)?.domain ?? null;
  const difficultyNote = slowestDifficulty
    ? `As questões de dificuldade ${slowestDifficulty.difficultyLevel} (${slowestDifficulty.difficultyLabel}) exigiram tempo médio de ${slowestDifficulty.averageResponseTimeMs} ms.`
    : "Não houve dados suficientes para análise por dificuldade.";

  return {
    bestDomain,
    weakestDomain,
    domainRanking: rankedDomains.map((domain) => domain.domain),
    technicalSummary: `O melhor desempenho relativo ocorreu em ${humanizeToken(
      bestDomain
    )}, enquanto o menor desempenho relativo apareceu em ${humanizeToken(
      weakestDomain
    )}. ${difficultyNote} Este resultado é experimental e não possui validade clínica ou psicométrica.`,
    disclaimer: DISCLAIMER
  };
}

export function generateFinalReport(input: {
  session: TestSession;
  questions: Array<Question | PublicQuestion>;
  attempts: UserAnswerAttempt[];
}): FinalReport {
  const domains = buildDomainMetrics(input.questions, input.attempts);
  const subdomains = buildSubdomainMetrics(input.questions, input.attempts);
  const difficultyBreakdown = buildDifficultyMetrics(input.questions, input.attempts);
  const summary = buildSummaryMetrics(input.questions, input.attempts);
  const finishedAt =
    input.attempts.at(-1)?.audit.correctedAt ?? new Date().toISOString();

  summary.domainConsistencyIndex = calculateDomainConsistencyIndex(
    domains.map((domain) => domain.accuracy)
  );

  return {
    testSessionId: input.session.testSessionId,
    userId: input.session.userId,
    anonymousId: input.session.anonymousId,
    itemBankVersion: input.session.itemBankVersion,
    startedAt: input.session.startedAt,
    finishedAt,
    summary,
    domains,
    subdomains,
    difficultyBreakdown,
    interpretation: buildTechnicalSummary(domains, difficultyBreakdown),
    attempts: input.attempts
  };
}
