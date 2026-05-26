export type CognitiveDomain =
  | "VERBAL_COMPREHENSION"
  | "CRYSTALLIZED_KNOWLEDGE"
  | "FLUID_REASONING"
  | "LOGICAL_REASONING"
  | "QUANTITATIVE_REASONING"
  | "VISUAL_SPATIAL_REASONING"
  | "WORKING_MEMORY"
  | "PROCESSING_SPEED"
  | "ATTENTION_CONTROL"
  | "PATTERN_RECOGNITION";

export type QuestionKind =
  | "VERBAL_ANALOGY"
  | "VOCABULARY_DEFINITION"
  | "GENERAL_INFORMATION"
  | "MATRIX_REASONING"
  | "FIGURE_ANALOGY"
  | "SYLLOGISTIC_REASONING"
  | "QUANTIFIED_NEGATION"
  | "NUMERIC_SEQUENCE"
  | "ARITHMETIC_PROBLEM"
  | "MENTAL_ROTATION"
  | "CUBE_VISUALIZATION"
  | "DIGIT_SPAN_FORWARD"
  | "DIGIT_SPAN_BACKWARD"
  | "LETTER_NUMBER_SEQUENCING"
  | "SYMBOL_SEARCH"
  | "CODING"
  | "CANCELLATION"
  | "SYMBOL_PATTERN";

export type QuestionStatus = "ACTIVE" | "INACTIVE" | "ARCHIVED";

export type DifficultyLabel =
  | "EASY"
  | "MODERATE"
  | "HARD"
  | "VERY_HARD"
  | "EXPERT";

export type ShapeType =
  | "circle"
  | "square"
  | "triangle"
  | "diamond"
  | "star"
  | "cross"
  | "hexagon"
  | "arrow";

export type FillStyle = "solid" | "outline" | "striped" | "dotted";

export type StimulusType =
  | "TEXT"
  | "MATRIX"
  | "SYMBOL_SEQUENCE"
  | "CUBE_SCENE"
  | "GRID_SELECTION"
  | "MEMORY_SEQUENCE"
  | "SYMBOL_SEARCH";

export type ResponseFormatType =
  | "MULTIPLE_CHOICE_SINGLE_ANSWER"
  | "MULTIPLE_CHOICE_MULTI_ANSWER"
  | "TEXT_INPUT"
  | "NUMERIC_INPUT"
  | "SEQUENCE_RECALL"
  | "VISUAL_SEARCH_SELECTION"
  | "BINARY_CHOICE";

export type ScoringStrategy =
  | "EXACT_MATCH"
  | "ALL_OR_NOTHING"
  | "PARTIAL_CREDIT"
  | "NUMERIC_EXACT"
  | "NUMERIC_TOLERANCE"
  | "TEXT_EXACT"
  | "TEXT_NORMALIZED"
  | "SEQUENCE_EXACT"
  | "SET_MATCH";

export type SequenceInputMode = "DIGITS" | "LETTERS" | "ALPHANUMERIC" | "SYMBOLS";

export interface QuestionClassification {
  domain: CognitiveDomain;
  subdomain: string;
  skill: string;
  cognitiveProcesses: string[];
  tags: string[];
}

export interface QuestionDifficulty {
  level: number;
  label: DifficultyLabel;
  estimatedSuccessRate: number;
  estimatedTimeSeconds: number;
  weight: number;
}

export interface ShapeDescriptor {
  shape: ShapeType;
  fill: FillStyle;
  color?: string;
  rotation?: number;
  label?: string;
}

export interface ShapeGroupDescriptor extends ShapeDescriptor {
  count: number;
  layout?: "ROW" | "STACK" | "GRID";
}

export interface TextStimulus {
  type: "TEXT";
  value: string;
}

export interface MatrixCell {
  row: number;
  column: number;
  shapes: ShapeGroupDescriptor[];
}

export interface MatrixStimulus {
  type: "MATRIX";
  rows: number;
  columns: number;
  missingCell: {
    row: number;
    column: number;
  };
  cells: MatrixCell[];
}

export interface SymbolSequenceItem extends ShapeDescriptor {}

export interface SymbolSequenceStimulus {
  type: "SYMBOL_SEQUENCE";
  items: SymbolSequenceItem[];
}

export interface CubeCamera {
  rotationX: number;
  rotationY: number;
  rotationZ: number;
}

export type CubeFaceName = "front" | "right" | "top" | "left" | "back" | "bottom";

export interface CubeFaceVisual {
  symbol: string;
  fill: FillStyle;
}

export interface CubeSceneDefinition {
  faces: Partial<Record<CubeFaceName, CubeFaceVisual>>;
}

export interface CubeSceneStimulus {
  type: "CUBE_SCENE";
  camera: CubeCamera;
  cube: CubeSceneDefinition;
}

export interface GridTargetRule {
  shape: ShapeType;
  fill: FillStyle;
}

export interface GridSelectionCell extends ShapeDescriptor {
  id: string;
  row: number;
  column: number;
}

export interface GridSelectionStimulus {
  type: "GRID_SELECTION";
  rows: number;
  columns: number;
  targetRule?: GridTargetRule;
  cells: GridSelectionCell[];
}

export interface MemorySequenceStimulus {
  type: "MEMORY_SEQUENCE";
  sequenceType: SequenceInputMode;
  sequence: string[];
  presentationMode: "TEMPORARY" | "PERSISTENT";
  displayTimeMs: number;
  hideBeforeAnswer: boolean;
}

export interface SymbolSearchStimulus {
  type: "SYMBOL_SEARCH";
  targets: string[];
  searchRow: string[];
  displayMode: "INLINE_SYMBOLS" | "GRID";
}

export type QuestionStimulus =
  | TextStimulus
  | MatrixStimulus
  | SymbolSequenceStimulus
  | CubeSceneStimulus
  | GridSelectionStimulus
  | MemorySequenceStimulus
  | SymbolSearchStimulus;

export interface QuestionContent<TStimulus extends QuestionStimulus = QuestionStimulus> {
  language: string;
  prompt: string;
  instruction: string;
  stimulus: TStimulus;
}

export interface ShapeGroupVisual {
  type: "SHAPE_GROUP";
  shape: ShapeType;
  count: number;
  fill?: FillStyle;
}

export interface SymbolVisual extends ShapeDescriptor {
  type: "SYMBOL";
}

export interface CubeSceneVisual extends CubeSceneStimulus {}

export type ChoiceOptionVisual = ShapeGroupVisual | SymbolVisual | CubeSceneVisual;

export interface ChoiceOption {
  id: string;
  label: string;
  text?: string;
  visual?: ChoiceOptionVisual;
  order?: number;
}

export interface MultipleChoiceSingleAnswerFormat {
  type: "MULTIPLE_CHOICE_SINGLE_ANSWER";
  options: ChoiceOption[];
}

export interface MultipleChoiceMultiAnswerFormat {
  type: "MULTIPLE_CHOICE_MULTI_ANSWER";
  options: ChoiceOption[];
}

export interface BinaryChoiceFormat {
  type: "BINARY_CHOICE";
  options: ChoiceOption[];
}

export interface TextInputFormat {
  type: "TEXT_INPUT";
  placeholder?: string;
  maxLength?: number;
}

export interface NumericInputFormat {
  type: "NUMERIC_INPUT";
  integerOnly: boolean;
  unit?: string;
  min?: number;
  max?: number;
}

export interface SequenceRecallFormat {
  type: "SEQUENCE_RECALL";
  inputMode: SequenceInputMode;
  expectedLength: number;
}

export interface VisualSearchSelectionFormat {
  type: "VISUAL_SEARCH_SELECTION";
  selectionMode: "SINGLE" | "MULTIPLE";
  maxSelections: number;
}

export type QuestionResponseFormat =
  | MultipleChoiceSingleAnswerFormat
  | MultipleChoiceMultiAnswerFormat
  | BinaryChoiceFormat
  | TextInputFormat
  | NumericInputFormat
  | SequenceRecallFormat
  | VisualSearchSelectionFormat;

export interface AnswerKeyScore {
  correct: number;
  incorrect: number;
  skipped: number;
  timeout: number;
}

export interface BaseAnswerKey {
  scoringStrategy: ScoringStrategy;
  score: AnswerKeyScore;
  explanation: string;
}

export interface ChoiceAnswerKey extends BaseAnswerKey {
  correctOptionIds: string[];
}

export interface NumericAnswerKey extends BaseAnswerKey {
  correctNumericAnswer: number;
  acceptedTolerance: number;
}

export interface TextAnswerKey extends BaseAnswerKey {
  acceptedAnswers: string[];
  caseSensitive?: boolean;
}

export interface SequenceAnswerKey extends BaseAnswerKey {
  correctSequence: string[];
}

export interface VisualSearchAnswerKey extends BaseAnswerKey {
  correctEntityIds: string[];
}

export type QuestionAnswerKey =
  | ChoiceAnswerKey
  | NumericAnswerKey
  | TextAnswerKey
  | SequenceAnswerKey
  | VisualSearchAnswerKey;

export interface QuestionTiming {
  timeLimitSeconds: number;
  minimumReadingTimeSeconds: number;
  penalizeTimeout: boolean;
}

export interface QuestionPresentation {
  randomizeOptions: boolean;
  allowSkip: boolean;
  showProgress: boolean;
  showFeedbackAfterAnswer: boolean;
}

export interface QuestionMetricsConfig {
  collectResponseTime: boolean;
  collectOptionChanges: boolean;
  collectFocusLoss: boolean;
  collectDeviceInfo: boolean;
  responseTimeWeight: number;
  accuracyWeight: number;
}

export interface QuestionValidation {
  required: boolean;
  minSelectedOptions?: number;
  maxSelectedOptions?: number;
}

export interface QuestionAudit {
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  source: string;
}

export interface BaseQuestion<
  TKind extends QuestionKind = QuestionKind,
  TStimulus extends QuestionStimulus = QuestionStimulus,
  TResponseFormat extends QuestionResponseFormat = QuestionResponseFormat,
  TAnswerKey extends QuestionAnswerKey = QuestionAnswerKey
> {
  id: string;
  version: string;
  status: QuestionStatus;
  kind: TKind;
  classification: QuestionClassification;
  difficulty: QuestionDifficulty;
  content: QuestionContent<TStimulus>;
  responseFormat: TResponseFormat;
  answerKey: TAnswerKey;
  timing: QuestionTiming;
  presentation: QuestionPresentation;
  metricsConfig: QuestionMetricsConfig;
  validation: QuestionValidation;
  audit: QuestionAudit;
}

type TextChoiceKind =
  | "VERBAL_ANALOGY"
  | "GENERAL_INFORMATION"
  | "SYLLOGISTIC_REASONING"
  | "QUANTIFIED_NEGATION"
  | "NUMERIC_SEQUENCE";

type TextInputKind = "VOCABULARY_DEFINITION";

type MatrixChoiceKind = "MATRIX_REASONING" | "FIGURE_ANALOGY";

type CubeChoiceKind = "MENTAL_ROTATION" | "CUBE_VISUALIZATION";

type NumericInputKind = "ARITHMETIC_PROBLEM";

type SequenceRecallKind =
  | "DIGIT_SPAN_FORWARD"
  | "DIGIT_SPAN_BACKWARD"
  | "LETTER_NUMBER_SEQUENCING";

type SymbolSearchKind = "SYMBOL_SEARCH" | "CODING";

type GridSelectionKind = "CANCELLATION";

type SymbolPatternKind = "SYMBOL_PATTERN";

export type TextChoiceQuestion = BaseQuestion<
  TextChoiceKind,
  TextStimulus,
  MultipleChoiceSingleAnswerFormat | MultipleChoiceMultiAnswerFormat | BinaryChoiceFormat,
  ChoiceAnswerKey
>;

export type TextInputQuestion = BaseQuestion<
  TextInputKind,
  TextStimulus,
  TextInputFormat,
  TextAnswerKey
>;

export type MatrixQuestion = BaseQuestion<
  MatrixChoiceKind,
  MatrixStimulus,
  MultipleChoiceSingleAnswerFormat | MultipleChoiceMultiAnswerFormat,
  ChoiceAnswerKey
>;

export type CubeQuestion = BaseQuestion<
  CubeChoiceKind,
  CubeSceneStimulus,
  MultipleChoiceSingleAnswerFormat | MultipleChoiceMultiAnswerFormat,
  ChoiceAnswerKey
>;

export type NumericInputQuestion = BaseQuestion<
  NumericInputKind,
  TextStimulus,
  NumericInputFormat,
  NumericAnswerKey
>;

export type SequenceRecallQuestion = BaseQuestion<
  SequenceRecallKind,
  MemorySequenceStimulus,
  SequenceRecallFormat,
  SequenceAnswerKey
>;

export type SymbolSearchQuestion = BaseQuestion<
  SymbolSearchKind,
  SymbolSearchStimulus,
  BinaryChoiceFormat,
  ChoiceAnswerKey
>;

export type GridSelectionQuestion = BaseQuestion<
  GridSelectionKind,
  GridSelectionStimulus,
  VisualSearchSelectionFormat,
  VisualSearchAnswerKey
>;

export type SymbolPatternQuestion = BaseQuestion<
  SymbolPatternKind,
  SymbolSequenceStimulus,
  MultipleChoiceSingleAnswerFormat | MultipleChoiceMultiAnswerFormat,
  ChoiceAnswerKey
>;

export type Question =
  | TextChoiceQuestion
  | TextInputQuestion
  | MatrixQuestion
  | CubeQuestion
  | NumericInputQuestion
  | SequenceRecallQuestion
  | SymbolSearchQuestion
  | GridSelectionQuestion
  | SymbolPatternQuestion;

export type PublicQuestionDifficulty = Omit<QuestionDifficulty, "estimatedSuccessRate">;

export interface BasePublicQuestion<
  TKind extends QuestionKind = QuestionKind,
  TStimulus extends QuestionStimulus = QuestionStimulus,
  TResponseFormat extends QuestionResponseFormat = QuestionResponseFormat
> {
  id: string;
  version: string;
  status: QuestionStatus;
  kind: TKind;
  classification: QuestionClassification;
  difficulty: PublicQuestionDifficulty;
  content: QuestionContent<TStimulus>;
  responseFormat: TResponseFormat;
  timing: QuestionTiming;
  presentation: QuestionPresentation;
  metricsConfig: QuestionMetricsConfig;
  validation: QuestionValidation;
}

export type PublicQuestionDTO = BasePublicQuestion<
  QuestionKind,
  QuestionStimulus,
  QuestionResponseFormat
>;

export type PublicQuestion = PublicQuestionDTO;
