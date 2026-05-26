import type { UserAnswerAttempt } from "./answer.types";
import type { DifficultyMetrics, DomainMetrics, SubdomainMetrics, SummaryMetrics } from "./metrics.types";
import type { CognitiveDomain } from "./question.types";

export interface FinalReportInterpretation {
  bestDomain: CognitiveDomain | null;
  weakestDomain: CognitiveDomain | null;
  domainRanking: CognitiveDomain[];
  technicalSummary: string;
  disclaimer: string;
}

export interface FinalReport {
  testSessionId: string;
  userId: string | null;
  anonymousId: string | null;
  itemBankVersion: string;
  startedAt: string;
  finishedAt: string;
  summary: SummaryMetrics;
  domains: DomainMetrics[];
  subdomains: SubdomainMetrics[];
  difficultyBreakdown: DifficultyMetrics[];
  interpretation: FinalReportInterpretation;
  attempts: UserAnswerAttempt[];
}
