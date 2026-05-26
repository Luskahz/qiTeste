import type { CognitiveDomain } from "./question.types";

export interface SummaryMetrics {
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  skippedQuestions: number;
  timeoutQuestions: number;
  accuracy: number;
  rawScore: number;
  weightedScore: number;
  maxWeightedScore: number;
  averageResponseTimeMs: number;
  averageEfficiencyScore: number;
  averageEfficiencyAnsweredOnly: number;
  averageEfficiencyIncludingSkipped: number;
  averageHesitationIndex: number;
  averageConfidenceProxy: number;
  responseChangeRate: number;
  averageOptionChanges: number;
  domainConsistencyIndex: number;
}

export interface DomainMetrics {
  domain: CognitiveDomain;
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  accuracy: number;
  averageResponseTimeMs: number;
  weightedScore: number;
  efficiencyScore: number;
  hesitationIndex: number;
  averageOptionChanges: number;
}

export interface SubdomainMetrics {
  subdomain: string;
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  accuracy: number;
  averageResponseTimeMs: number;
  weightedScore: number;
  efficiencyScore: number;
  hesitationIndex: number;
}

export interface DifficultyMetrics {
  difficultyLevel: number;
  difficultyLabel: string;
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  accuracy: number;
  averageResponseTimeMs: number;
  weightedScore: number;
}
