import type {
  CognitiveDomain,
  DifficultyLabel,
  QuestionKind,
  ResponseFormatType,
  ScoringStrategy
} from "./question.types";
import type { TestSession } from "./session.types";

export interface QuestionAttemptSnapshot {
  id: string;
  version: string;
  kind: QuestionKind;
  responseFormatType: ResponseFormatType;
  domain: CognitiveDomain;
  subdomain: string;
  difficultyLevel: number;
  difficultyLabel: DifficultyLabel;
  weight: number;
}

export interface AttemptResponse {
  selectedOptionIds: string[];
  textAnswer: string | null;
  numericAnswer: number | null;
  sequenceAnswer: string[] | null;
  selectedEntityIds: string[] | null;
  wasSkipped: boolean;
  wasTimeout: boolean;
  submittedAt: string;
}

export interface AttemptTiming {
  shownAt: string;
  firstInteractionAt: string | null;
  answeredAt: string;
  responseTimeMs: number;
  readingTimeMs: number;
  interactionTimeMs: number;
  timeLimitMs: number;
  timeRemainingMs: number;
}

export interface OptionChange {
  fromOptionId: string | null;
  toOptionId: string | null;
  changedAt: string;
}

export interface BehaviorMetrics {
  optionChanges: OptionChange[];
  totalOptionChanges: number;
  focusLossCount: number;
  focusLossDurationMs: number;
  mouseDistancePx: number | null;
  keyboardUsed: boolean;
  touchUsed: boolean;
}

export interface CorrectionResult {
  isCorrect: boolean;
  rawScore: number;
  weightedScore: number;
  maxScore: number;
  scoringStrategy: ScoringStrategy;
  correctOptionIds: string[];
  correctNumericAnswer: number | null;
  acceptedTextAnswers: string[] | null;
  correctSequence: string[] | null;
  correctEntityIds: string[] | null;
  accuracy: number;
}

export interface DomainContribution {
  accuracyContribution: number;
  speedContribution: number;
}

export interface DerivedMetrics {
  normalizedResponseTime: number;
  speedScore: number | null;
  efficiencyScore: number;
  confidenceProxy: number | null;
  hesitationIndex: number | null;
  domainContribution: DomainContribution;
}

export interface EnvironmentSnapshot {
  deviceType: "MOBILE" | "TABLET" | "DESKTOP" | "UNKNOWN";
  platform: string;
  browser: string;
  screenWidth: number;
  screenHeight: number;
  timezone: string;
  locale: string;
}

export interface IntegrityMetadata {
  clientGenerated: boolean;
  serverCorrected: boolean;
  correctionMode: "CLIENT_LOCAL" | "SERVER";
  possibleCheatingSignals: string[];
  responseHash: string;
  ipAddressHash: string;
}

export interface AttemptAudit {
  createdAt: string;
  receivedAt: string;
  correctedAt: string;
}

export interface UserAnswerAttempt {
  id: string;
  session: TestSession;
  question: QuestionAttemptSnapshot;
  response: AttemptResponse;
  timing: AttemptTiming;
  behavior: BehaviorMetrics;
  correction: CorrectionResult;
  derivedMetrics: DerivedMetrics;
  environment: EnvironmentSnapshot;
  integrity: IntegrityMetadata;
  audit: AttemptAudit;
}

export interface SubmitAnswerCommand {
  session: TestSession;
  questionId: string;
  response: AttemptResponse;
  timing: AttemptTiming;
  behavior: BehaviorMetrics;
  environment: EnvironmentSnapshot;
}

export interface SubmitAnswerFeedback {
  isCorrect: boolean;
  explanation: string;
  correctOptionIds: string[];
  correctNumericAnswer?: number | null;
  correctSequence?: string[] | null;
  correctEntityIds?: string[] | null;
}

export interface SubmitAnswerResult {
  attempt: UserAnswerAttempt;
  feedback?: SubmitAnswerFeedback;
}
