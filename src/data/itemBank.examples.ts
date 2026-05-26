import type {
  BinaryChoiceFormat,
  ChoiceAnswerKey,
  ChoiceOption,
  CognitiveDomain,
  Question,
  QuestionAudit,
  QuestionKind,
  QuestionMetricsConfig,
  QuestionPresentation,
  QuestionResponseFormat,
  QuestionValidation
} from "@/domain/types/question.types";

const SOURCE_VERSION = "simple-cognitive-battery-v3.0.0";
const CREATED_AT = "2026-05-25T00:00:00.000Z";

const sharedPresentation: QuestionPresentation = {
  randomizeOptions: false,
  allowSkip: true,
  showProgress: true,
  showFeedbackAfterAnswer: false
};

const sharedMetricsConfig: QuestionMetricsConfig = {
  collectResponseTime: true,
  collectOptionChanges: true,
  collectFocusLoss: true,
  collectDeviceInfo: true,
  responseTimeWeight: 0.25,
  accuracyWeight: 0.75
};

function createAudit(): QuestionAudit {
  return {
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    createdBy: "SYSTEM",
    source: SOURCE_VERSION
  };
}

function createScore(): ChoiceAnswerKey["score"] {
  return {
    correct: 1,
    incorrect: 0,
    skipped: 0,
    timeout: 0
  };
}

function createValidation(responseFormat: QuestionResponseFormat): QuestionValidation {
  switch (responseFormat.type) {
    case "MULTIPLE_CHOICE_SINGLE_ANSWER":
    case "BINARY_CHOICE":
      return {
        required: true,
        minSelectedOptions: 1,
        maxSelectedOptions: 1
      };
    case "MULTIPLE_CHOICE_MULTI_ANSWER":
      return {
        required: true,
        minSelectedOptions: 1,
        maxSelectedOptions: responseFormat.options.length
      };
    case "TEXT_INPUT":
      return {
        required: true
      };
    case "NUMERIC_INPUT":
      return {
        required: true
      };
    case "SEQUENCE_RECALL":
      return {
        required: true
      };
    case "VISUAL_SEARCH_SELECTION":
      return {
        required: true,
        minSelectedOptions: 1,
        maxSelectedOptions: responseFormat.maxSelections
      };
  }
}

function option(
  id: string,
  label: string,
  config: Pick<ChoiceOption, "text" | "visual">,
  order: number
): ChoiceOption {
  return {
    id,
    label,
    order,
    ...config
  };
}

function binaryOptions(): BinaryChoiceFormat["options"] {
  return [
    option("YES", "Sim", { text: "Existe alvo" }, 1),
    option("NO", "NÃ£o", { text: "NÃ£o existe alvo" }, 2)
  ];
}

type QuestionSeed = Omit<
  Question,
  "presentation" | "metricsConfig" | "validation" | "audit"
> &
  Partial<
    Pick<Question, "presentation" | "metricsConfig" | "validation" | "audit">
  >;

function withSharedConfig(question: QuestionSeed): Question {
  return {
    ...question,
    presentation: question.presentation ?? sharedPresentation,
    metricsConfig: question.metricsConfig ?? sharedMetricsConfig,
    validation: question.validation ?? createValidation(question.responseFormat),
    audit: question.audit ?? createAudit()
  } as Question;
}

function choiceQuestion(question: QuestionSeed): Question {
  return withSharedConfig(question);
}

function createDifficulty(
  level: number,
  label: Question["difficulty"]["label"],
  estimatedSuccessRate: number,
  estimatedTimeSeconds: number,
  weight: number
) {
  return {
    level,
    label,
    estimatedSuccessRate,
    estimatedTimeSeconds,
    weight
  };
}

function createClassification(
  domain: CognitiveDomain,
  subdomain: string,
  skill: string,
  cognitiveProcesses: string[],
  tags: string[]
) {
  return {
    domain,
    subdomain,
    skill,
    cognitiveProcesses,
    tags
  };
}

export const questionExamplesByKind: Record<QuestionKind, Question> = {
  VERBAL_ANALOGY: choiceQuestion({
    id: "VC-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "VERBAL_ANALOGY",
    classification: createClassification(
      "VERBAL_COMPREHENSION",
      "ANALOGICAL_RELATIONS",
      "Identificar relacao semantica entre pares de conceitos",
      ["SEMANTIC_RETRIEVAL", "RELATIONAL_REASONING"],
      ["verbal", "analogy", "semantic"]
    ),
    difficulty: createDifficulty(2, "MODERATE", 0.72, 25, 1.2),
    content: {
      language: "pt-BR",
      prompt: "Médico está para hospital assim como professor está para:",
      instruction: "Escolha a alternativa que mantém a mesma relação.",
      stimulus: {
        type: "TEXT",
        value: "Médico : Hospital :: Professor : ?"
      }
    },
    responseFormat: {
      type: "MULTIPLE_CHOICE_SINGLE_ANSWER",
      options: [
        option("A", "A", { text: "Livro" }, 1),
        option("B", "B", { text: "Escola" }, 2),
        option("C", "C", { text: "Aluno" }, 3),
        option("D", "D", { text: "Quadro" }, 4)
      ]
    },
    answerKey: {
      correctOptionIds: ["B"],
      scoringStrategy: "EXACT_MATCH",
      score: createScore(),
      explanation: "A relacao e profissao e local tipico de atuacao."
    },
    timing: {
      timeLimitSeconds: 30,
      minimumReadingTimeSeconds: 3,
      penalizeTimeout: true
    }
  }),
  VOCABULARY_DEFINITION: choiceQuestion({
    id: "VCB-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "VOCABULARY_DEFINITION",
    classification: createClassification(
      "CRYSTALLIZED_KNOWLEDGE",
      "VOCABULARY",
      "Explicar o significado de um termo comum",
      ["SEMANTIC_RETRIEVAL", "LONG_TERM_MEMORY"],
      ["vocabulary", "definition", "knowledge"]
    ),
    difficulty: createDifficulty(2, "MODERATE", 0.7, 20, 1.1),
    content: {
      language: "pt-BR",
      prompt: "Explique com poucas palavras o significado de 'equilíbrio'.",
      instruction: "Responda com uma definição curta e objetiva.",
      stimulus: {
        type: "TEXT",
        value: "Defina o termo equilíbrio."
      }
    },
    responseFormat: {
      type: "TEXT_INPUT",
      placeholder: "Ex.: estado de estabilidade ou balanco entre forcas",
      maxLength: 180
    },
    answerKey: {
      acceptedAnswers: [
        "estado de estabilidade",
        "balanco entre forcas",
        "estado de estabilidade entre forcas",
        "estado de balanceamento"
      ],
      caseSensitive: false,
      scoringStrategy: "TEXT_NORMALIZED",
      score: createScore(),
      explanation: "A resposta deve expressar a ideia de estabilidade ou balanceamento."
    },
    timing: {
      timeLimitSeconds: 35,
      minimumReadingTimeSeconds: 3,
      penalizeTimeout: true
    }
  }),
  GENERAL_INFORMATION: choiceQuestion({
    id: "GK-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "GENERAL_INFORMATION",
    classification: createClassification(
      "CRYSTALLIZED_KNOWLEDGE",
      "GENERAL_INFORMATION",
      "Recuperar conhecimento factual previamente aprendido",
      ["LONG_TERM_MEMORY", "SEMANTIC_RETRIEVAL"],
      ["knowledge", "general-information"]
    ),
    difficulty: createDifficulty(1, "EASY", 0.85, 15, 1),
    content: {
      language: "pt-BR",
      prompt: "Qual é a função principal dos pulmões no corpo humano?",
      instruction: "Escolha a resposta mais correta.",
      stimulus: {
        type: "TEXT",
        value: "Função principal dos pulmões"
      }
    },
    responseFormat: {
      type: "MULTIPLE_CHOICE_SINGLE_ANSWER",
      options: [
        option("A", "A", { text: "Bombear sangue" }, 1),
        option("B", "B", { text: "Realizar trocas gasosas" }, 2),
        option("C", "C", { text: "Produzir hormonios digestivos" }, 3),
        option("D", "D", { text: "Filtrar residuos do sangue" }, 4)
      ]
    },
    answerKey: {
      correctOptionIds: ["B"],
      scoringStrategy: "EXACT_MATCH",
      score: createScore(),
      explanation: "Os pulmões realizam trocas gasosas."
    },
    timing: {
      timeLimitSeconds: 20,
      minimumReadingTimeSeconds: 3,
      penalizeTimeout: true
    }
  }),
  MATRIX_REASONING: choiceQuestion({
    id: "FR-MAT-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "MATRIX_REASONING",
    classification: createClassification(
      "FLUID_REASONING",
      "MATRIX_REASONING",
      "Inferir regra abstrata em matriz visual",
      ["PATTERN_RECOGNITION", "ABSTRACT_REASONING", "WORKING_MEMORY"],
      ["matrix", "visual", "fluid-reasoning"]
    ),
    difficulty: createDifficulty(3, "MODERATE", 0.6, 35, 1.4),
    content: {
      language: "pt-BR",
      prompt: "Qual peca completa a matriz?",
      instruction: "Observe a progressao de forma e quantidade.",
      stimulus: {
        type: "MATRIX",
        rows: 3,
        columns: 3,
        missingCell: { row: 3, column: 3 },
        cells: [
          { row: 1, column: 1, shapes: [{ shape: "circle", count: 1, fill: "solid" }] },
          { row: 1, column: 2, shapes: [{ shape: "circle", count: 2, fill: "solid" }] },
          { row: 1, column: 3, shapes: [{ shape: "circle", count: 3, fill: "solid" }] },
          { row: 2, column: 1, shapes: [{ shape: "square", count: 1, fill: "solid" }] },
          { row: 2, column: 2, shapes: [{ shape: "square", count: 2, fill: "solid" }] },
          { row: 2, column: 3, shapes: [{ shape: "square", count: 3, fill: "solid" }] },
          { row: 3, column: 1, shapes: [{ shape: "triangle", count: 1, fill: "solid" }] },
          { row: 3, column: 2, shapes: [{ shape: "triangle", count: 2, fill: "solid" }] }
        ]
      }
    },
    responseFormat: {
      type: "MULTIPLE_CHOICE_SINGLE_ANSWER",
      options: [
        option("A", "A", { visual: { type: "SHAPE_GROUP", shape: "triangle", count: 1 } }, 1),
        option("B", "B", { visual: { type: "SHAPE_GROUP", shape: "circle", count: 3 } }, 2),
        option("C", "C", { visual: { type: "SHAPE_GROUP", shape: "triangle", count: 3 } }, 3),
        option("D", "D", { visual: { type: "SHAPE_GROUP", shape: "square", count: 3 } }, 4)
      ]
    },
    answerKey: {
      correctOptionIds: ["C"],
      scoringStrategy: "EXACT_MATCH",
      score: createScore(),
      explanation: "As linhas mudam a forma e as colunas aumentam a quantidade."
    },
    timing: {
      timeLimitSeconds: 45,
      minimumReadingTimeSeconds: 4,
      penalizeTimeout: true
    }
  }),
  FIGURE_ANALOGY: choiceQuestion({
    id: "FA-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "FIGURE_ANALOGY",
    classification: createClassification(
      "FLUID_REASONING",
      "FIGURE_ANALOGY",
      "Identificar transformacao visual entre pares de figuras",
      ["PATTERN_RECOGNITION", "ABSTRACT_REASONING"],
      ["visual", "figure-analogy", "shapes"]
    ),
    difficulty: createDifficulty(3, "MODERATE", 0.61, 30, 1.4),
    content: {
      language: "pt-BR",
      prompt: "Qual alternativa completa a analogia visual?",
      instruction: "Aplique na segunda linha a mesma transformacao da primeira.",
      stimulus: {
        type: "MATRIX",
        rows: 2,
        columns: 2,
        missingCell: { row: 2, column: 2 },
        cells: [
          { row: 1, column: 1, shapes: [{ shape: "triangle", count: 1, fill: "outline" }] },
          { row: 1, column: 2, shapes: [{ shape: "triangle", count: 1, fill: "solid" }] },
          { row: 2, column: 1, shapes: [{ shape: "square", count: 1, fill: "outline" }] }
        ]
      }
    },
    responseFormat: {
      type: "MULTIPLE_CHOICE_SINGLE_ANSWER",
      options: [
        option("A", "A", { visual: { type: "SYMBOL", shape: "square", fill: "solid" } }, 1),
        option("B", "B", { visual: { type: "SYMBOL", shape: "triangle", fill: "solid" } }, 2),
        option("C", "C", { visual: { type: "SYMBOL", shape: "square", fill: "outline" } }, 3),
        option("D", "D", { visual: { type: "SYMBOL", shape: "circle", fill: "solid" } }, 4)
      ]
    },
    answerKey: {
      correctOptionIds: ["A"],
      scoringStrategy: "EXACT_MATCH",
      score: createScore(),
      explanation: "A transformacao e mudar de outline para solid mantendo a forma."
    },
    timing: {
      timeLimitSeconds: 40,
      minimumReadingTimeSeconds: 4,
      penalizeTimeout: true
    }
  }),
  SYLLOGISTIC_REASONING: choiceQuestion({
    id: "LOG-007",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "SYLLOGISTIC_REASONING",
    classification: createClassification(
      "LOGICAL_REASONING",
      "SET_RELATIONS",
      "Inferir conclusão válida a partir de premissas",
      ["LOGICAL_INFERENCE", "RULE_APPLICATION"],
      ["logic", "syllogism", "sets"]
    ),
    difficulty: createDifficulty(3, "MODERATE", 0.6, 30, 1.4),
    content: {
      language: "pt-BR",
      prompt: "Todos os A são B. Nenhum B é C. Qual conclusão é necessariamente verdadeira?",
      instruction: "Escolha apenas a conclusão logicamente obrigatória.",
      stimulus: {
        type: "TEXT",
        value: "Todos A sao B. Nenhum B e C."
      }
    },
    responseFormat: {
      type: "MULTIPLE_CHOICE_SINGLE_ANSWER",
      options: [
        option("A", "A", { text: "Todos os C sao A" }, 1),
        option("B", "B", { text: "Nenhum A e C" }, 2),
        option("C", "C", { text: "Alguns C sao A" }, 3),
        option("D", "D", { text: "Alguns A sao C" }, 4)
      ]
    },
    answerKey: {
      correctOptionIds: ["B"],
      scoringStrategy: "EXACT_MATCH",
      score: createScore(),
      explanation: "Se todos A estao em B e nenhum B pertence a C, entao nenhum A pertence a C."
    },
    timing: {
      timeLimitSeconds: 40,
      minimumReadingTimeSeconds: 3,
      penalizeTimeout: true
    }
  }),
  QUANTIFIED_NEGATION: choiceQuestion({
    id: "LOG-QN-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "QUANTIFIED_NEGATION",
    classification: createClassification(
      "LOGICAL_REASONING",
      "QUANTIFIED_NEGATION",
      "Negar corretamente uma afirmacao universal",
      ["LOGICAL_INFERENCE", "QUANTIFIER_REASONING"],
      ["logic", "quantifiers", "negation"]
    ),
    difficulty: createDifficulty(4, "HARD", 0.48, 35, 1.7),
    content: {
      language: "pt-BR",
      prompt: "Se a afirmacao 'Todo programador gosta de logica' e falsa, entao:",
      instruction: "Escolha a negacao logicamente equivalente.",
      stimulus: {
        type: "TEXT",
        value: "Todo programador gosta de logica"
      }
    },
    responseFormat: {
      type: "MULTIPLE_CHOICE_SINGLE_ANSWER",
      options: [
        option("A", "A", { text: "Nenhum programador gosta de logica" }, 1),
        option("B", "B", { text: "Alguns programadores não gostam de lógica" }, 2),
        option("C", "C", { text: "Todos que gostam de logica sao programadores" }, 3),
        option("D", "D", { text: "Não existem programadores" }, 4)
      ]
    },
    answerKey: {
      correctOptionIds: ["B"],
      scoringStrategy: "EXACT_MATCH",
      score: createScore(),
      explanation: "A negação de 'todo X é Y' é 'existe ao menos um X que não é Y'."
    },
    timing: {
      timeLimitSeconds: 45,
      minimumReadingTimeSeconds: 3,
      penalizeTimeout: true
    }
  }),
  NUMERIC_SEQUENCE: choiceQuestion({
    id: "NS-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "NUMERIC_SEQUENCE",
    classification: createClassification(
      "QUANTITATIVE_REASONING",
      "NUMERIC_SEQUENCE",
      "Identificar progressao numerica simples",
      ["PATTERN_RECOGNITION", "NUMERIC_INFERENCE"],
      ["quantitative", "sequence", "numbers"]
    ),
    difficulty: createDifficulty(2, "MODERATE", 0.72, 25, 1.2),
    content: {
      language: "pt-BR",
      prompt: "Complete a sequÃªncia: 2, 4, 8, 16, ?",
      instruction: "Escolha a alternativa que completa corretamente a sequÃªncia.",
      stimulus: {
        type: "TEXT",
        value: "2, 4, 8, 16, ?"
      }
    },
    responseFormat: {
      type: "MULTIPLE_CHOICE_SINGLE_ANSWER",
      options: [
        option("A", "A", { text: "18" }, 1),
        option("B", "B", { text: "24" }, 2),
        option("C", "C", { text: "32" }, 3),
        option("D", "D", { text: "36" }, 4)
      ]
    },
    answerKey: {
      correctOptionIds: ["C"],
      scoringStrategy: "EXACT_MATCH",
      score: createScore(),
      explanation: "A sequÃªncia dobra a cada passo."
    },
    timing: {
      timeLimitSeconds: 30,
      minimumReadingTimeSeconds: 3,
      penalizeTimeout: true
    }
  }),
  ARITHMETIC_PROBLEM: choiceQuestion({
    id: "QR-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "ARITHMETIC_PROBLEM",
    classification: createClassification(
      "QUANTITATIVE_REASONING",
      "PROPORTIONAL_REASONING",
      "Resolver proporcao simples com tempo e producao",
      ["NUMERIC_INFERENCE", "MENTAL_CALCULATION"],
      ["quantitative", "proportion", "arithmetic"]
    ),
    difficulty: createDifficulty(4, "HARD", 0.48, 40, 1.7),
    content: {
      language: "pt-BR",
      prompt: "Se 4 mÃ¡quinas produzem 120 peÃ§as em 3 horas, quantas peÃ§as 6 mÃ¡quinas iguais produzem em 5 horas?",
      instruction: "Considere produÃ§Ã£o proporcional ao nÃºmero de mÃ¡quinas e ao tempo.",
      stimulus: {
        type: "TEXT",
        value: "4 mÃ¡quinas â†’ 120 peÃ§as â†’ 3h. 6 mÃ¡quinas â†’ ? peÃ§as â†’ 5h."
      }
    },
    responseFormat: {
      type: "NUMERIC_INPUT",
      integerOnly: true,
      unit: "peÃ§as",
      min: 0
    },
    answerKey: {
      correctNumericAnswer: 300,
      acceptedTolerance: 0,
      scoringStrategy: "NUMERIC_EXACT",
      score: createScore(),
      explanation: "Cada mÃ¡quina produz 10 peÃ§as por hora. Logo, 6 Ã— 10 Ã— 5 = 300."
    },
    timing: {
      timeLimitSeconds: 55,
      minimumReadingTimeSeconds: 4,
      penalizeTimeout: true
    }
  }),
  MENTAL_ROTATION: choiceQuestion({
    id: "MR-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "MENTAL_ROTATION",
    classification: createClassification(
      "VISUAL_SPATIAL_REASONING",
      "MENTAL_ROTATION",
      "Identificar uma rotacao visual equivalente",
      ["SPATIAL_VISUALIZATION", "MENTAL_ROTATION"],
      ["spatial", "rotation", "visual"]
    ),
    difficulty: createDifficulty(3, "MODERATE", 0.58, 35, 1.4),
    content: {
      language: "pt-BR",
      prompt: "Qual figura representa a mesma peÃ§a apÃ³s rotaÃ§Ã£o?",
      instruction: "Observe a posiÃ§Ã£o relativa dos sÃ­mbolos nas faces.",
      stimulus: {
        type: "CUBE_SCENE",
        camera: {
          rotationX: -20,
          rotationY: 35,
          rotationZ: 0
        },
        cube: {
          faces: {
            front: { symbol: "circle", fill: "solid" },
            right: { symbol: "square", fill: "outline" },
            top: { symbol: "triangle", fill: "solid" }
          }
        }
      }
    },
    responseFormat: {
      type: "MULTIPLE_CHOICE_SINGLE_ANSWER",
      options: [
        option(
          "A",
          "A",
          {
            visual: {
              type: "CUBE_SCENE",
              camera: { rotationX: -20, rotationY: 120, rotationZ: 0 },
              cube: {
                faces: {
                  front: { symbol: "square", fill: "outline" },
                  right: { symbol: "circle", fill: "solid" },
                  top: { symbol: "triangle", fill: "solid" }
                }
              }
            }
          },
          1
        ),
        option(
          "B",
          "B",
          {
            visual: {
              type: "CUBE_SCENE",
              camera: { rotationX: -20, rotationY: 120, rotationZ: 0 },
              cube: {
                faces: {
                  front: { symbol: "triangle", fill: "solid" },
                  right: { symbol: "circle", fill: "solid" },
                  top: { symbol: "square", fill: "outline" }
                }
              }
            }
          },
          2
        )
      ]
    },
    answerKey: {
      correctOptionIds: ["A"],
      scoringStrategy: "EXACT_MATCH",
      score: createScore(),
      explanation: "A alternativa A preserva a relaÃ§Ã£o espacial entre as faces visÃ­veis."
    },
    timing: {
      timeLimitSeconds: 45,
      minimumReadingTimeSeconds: 4,
      penalizeTimeout: true
    }
  }),
  CUBE_VISUALIZATION: choiceQuestion({
    id: "VS-CUBE-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "CUBE_VISUALIZATION",
    classification: createClassification(
      "VISUAL_SPATIAL_REASONING",
      "CUBE_ROTATION",
      "Identificar rotacao valida de um cubo",
      ["SPATIAL_VISUALIZATION", "MENTAL_ROTATION"],
      ["spatial", "cube", "3d", "rotation"]
    ),
    difficulty: createDifficulty(4, "HARD", 0.48, 45, 1.7),
    content: {
      language: "pt-BR",
      prompt: "Qual alternativa representa o mesmo cubo apÃ³s rotaÃ§Ã£o?",
      instruction: "Compare a posiÃ§Ã£o relativa dos sÃ­mbolos nas faces visÃ­veis.",
      stimulus: {
        type: "CUBE_SCENE",
        camera: {
          rotationX: -25,
          rotationY: 35,
          rotationZ: 0
        },
        cube: {
          faces: {
            front: { symbol: "circle", fill: "solid" },
            right: { symbol: "triangle", fill: "outline" },
            top: { symbol: "square", fill: "striped" },
            left: { symbol: "star", fill: "solid" },
            back: { symbol: "diamond", fill: "outline" },
            bottom: { symbol: "cross", fill: "solid" }
          }
        }
      }
    },
    responseFormat: {
      type: "MULTIPLE_CHOICE_SINGLE_ANSWER",
      options: [
        option(
          "A",
          "A",
          {
            visual: {
              type: "CUBE_SCENE",
              camera: { rotationX: -25, rotationY: 125, rotationZ: 0 },
              cube: {
                faces: {
                  front: { symbol: "triangle", fill: "outline" },
                  right: { symbol: "diamond", fill: "outline" },
                  top: { symbol: "square", fill: "striped" }
                }
              }
            }
          },
          1
        ),
        option(
          "B",
          "B",
          {
            visual: {
              type: "CUBE_SCENE",
              camera: { rotationX: -25, rotationY: 125, rotationZ: 0 },
              cube: {
                faces: {
                  front: { symbol: "circle", fill: "solid" },
                  right: { symbol: "triangle", fill: "outline" },
                  top: { symbol: "diamond", fill: "outline" }
                }
              }
            }
          },
          2
        )
      ]
    },
    answerKey: {
      correctOptionIds: ["A"],
      scoringStrategy: "EXACT_MATCH",
      score: createScore(),
      explanation: "A alternativa A preserva a relaÃ§Ã£o espacial apÃ³s a rotaÃ§Ã£o."
    },
    timing: {
      timeLimitSeconds: 55,
      minimumReadingTimeSeconds: 4,
      penalizeTimeout: true
    }
  }),
  DIGIT_SPAN_FORWARD: choiceQuestion({
    id: "WM-FWD-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "DIGIT_SPAN_FORWARD",
    classification: createClassification(
      "WORKING_MEMORY",
      "DIGIT_SPAN_FORWARD",
      "Manter uma sequÃªncia numÃ©rica na mesma ordem",
      ["WORKING_MEMORY", "ATTENTION_CONTROL", "SEQUENCING"],
      ["memory", "digits", "forward-span"]
    ),
    difficulty: createDifficulty(2, "MODERATE", 0.72, 18, 1.2),
    content: {
      language: "pt-BR",
      prompt: "Memorize a sequÃªncia e depois repita os nÃºmeros na mesma ordem.",
      instruction: "A sequÃªncia aparecerÃ¡ por tempo limitado e depois sumirÃ¡.",
      stimulus: {
        type: "MEMORY_SEQUENCE",
        sequenceType: "DIGITS",
        sequence: ["3", "8", "1", "6"],
        presentationMode: "TEMPORARY",
        displayTimeMs: 3500,
        hideBeforeAnswer: true
      }
    },
    responseFormat: {
      type: "SEQUENCE_RECALL",
      inputMode: "DIGITS",
      expectedLength: 4
    },
    answerKey: {
      correctSequence: ["3", "8", "1", "6"],
      scoringStrategy: "SEQUENCE_EXACT",
      score: createScore(),
      explanation: "A resposta correta repete a sequÃªncia original na mesma ordem."
    },
    timing: {
      timeLimitSeconds: 30,
      minimumReadingTimeSeconds: 2,
      penalizeTimeout: true
    }
  }),
  DIGIT_SPAN_BACKWARD: choiceQuestion({
    id: "WM-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "DIGIT_SPAN_BACKWARD",
    classification: createClassification(
      "WORKING_MEMORY",
      "DIGIT_SPAN_BACKWARD",
      "Manter e manipular sequÃªncia numÃ©rica na memÃ³ria",
      ["WORKING_MEMORY", "ATTENTION_CONTROL", "SEQUENCING"],
      ["memory", "digits", "backward-span"]
    ),
    difficulty: createDifficulty(3, "MODERATE", 0.6, 20, 1.4),
    content: {
      language: "pt-BR",
      prompt: "Memorize a sequÃªncia e depois informe os nÃºmeros na ordem inversa.",
      instruction: "A sequÃªncia deve aparecer por tempo limitado e depois sumir.",
      stimulus: {
        type: "MEMORY_SEQUENCE",
        sequenceType: "DIGITS",
        sequence: ["4", "9", "2", "7", "1"],
        presentationMode: "TEMPORARY",
        displayTimeMs: 4000,
        hideBeforeAnswer: true
      }
    },
    responseFormat: {
      type: "SEQUENCE_RECALL",
      inputMode: "DIGITS",
      expectedLength: 5
    },
    answerKey: {
      correctSequence: ["1", "7", "2", "9", "4"],
      scoringStrategy: "SEQUENCE_EXACT",
      score: createScore(),
      explanation: "A resposta correta Ã© a sequÃªncia original em ordem inversa."
    },
    timing: {
      timeLimitSeconds: 35,
      minimumReadingTimeSeconds: 2,
      penalizeTimeout: true
    }
  }),
  LETTER_NUMBER_SEQUENCING: choiceQuestion({
    id: "WM-LNS-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "LETTER_NUMBER_SEQUENCING",
    classification: createClassification(
      "WORKING_MEMORY",
      "LETTER_NUMBER_SEQUENCING",
      "Reorganizar mentalmente letras e nÃºmeros",
      ["WORKING_MEMORY", "SEQUENCING", "ATTENTION_CONTROL"],
      ["memory", "letters", "numbers", "reorder"]
    ),
    difficulty: createDifficulty(4, "HARD", 0.46, 25, 1.7),
    content: {
      language: "pt-BR",
      prompt: "Observe a sequÃªncia e depois responda com nÃºmeros em ordem crescente seguidos das letras em ordem alfabÃ©tica.",
      instruction: "A sequÃªncia some antes da resposta.",
      stimulus: {
        type: "MEMORY_SEQUENCE",
        sequenceType: "ALPHANUMERIC",
        sequence: ["D", "2", "A", "4", "B"],
        presentationMode: "TEMPORARY",
        displayTimeMs: 4500,
        hideBeforeAnswer: true
      }
    },
    responseFormat: {
      type: "SEQUENCE_RECALL",
      inputMode: "ALPHANUMERIC",
      expectedLength: 5
    },
    answerKey: {
      correctSequence: ["2", "4", "A", "B", "D"],
      scoringStrategy: "SEQUENCE_EXACT",
      score: createScore(),
      explanation: "Primeiro nÃºmeros em ordem crescente, depois letras em ordem alfabÃ©tica."
    },
    timing: {
      timeLimitSeconds: 40,
      minimumReadingTimeSeconds: 2,
      penalizeTimeout: true
    }
  }),
  SYMBOL_SEARCH: choiceQuestion({
    id: "PS-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "SYMBOL_SEARCH",
    classification: createClassification(
      "PROCESSING_SPEED",
      "SYMBOL_SEARCH",
      "Localizar rapidamente sÃ­mbolos-alvo entre distratores",
      ["VISUAL_SCANNING", "PROCESSING_SPEED", "SELECTIVE_ATTENTION"],
      ["speed", "symbols", "visual-search"]
    ),
    difficulty: createDifficulty(2, "MODERATE", 0.72, 15, 1.2),
    content: {
      language: "pt-BR",
      prompt: "Indique se algum sÃ­mbolo-alvo aparece na linha de busca.",
      instruction: "Responda o mais rÃ¡pido possÃ­vel, mantendo precisÃ£o.",
      stimulus: {
        type: "SYMBOL_SEARCH",
        targets: ["◆", "▲"],
        searchRow: ["●", "■", "◇", "▲", "○", "□"],
        displayMode: "INLINE_SYMBOLS"
      }
    },
    responseFormat: {
      type: "BINARY_CHOICE",
      options: binaryOptions()
    },
    answerKey: {
      correctOptionIds: ["YES"],
      scoringStrategy: "EXACT_MATCH",
      score: createScore(),
      explanation: "O símbolo ▲ está presente na linha de busca."
    },
    timing: {
      timeLimitSeconds: 20,
      minimumReadingTimeSeconds: 1,
      penalizeTimeout: true
    }
  }),
  CODING: choiceQuestion({
    id: "PS-COD-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "CODING",
    classification: createClassification(
      "PROCESSING_SPEED",
      "CODING",
      "Comparar rapidamente sÃ­mbolos com um padrÃ£o alvo",
      ["VISUAL_SCANNING", "PROCESSING_SPEED", "ASSOCIATIVE_MAPPING"],
      ["speed", "coding", "symbols"]
    ),
    difficulty: createDifficulty(3, "MODERATE", 0.62, 18, 1.3),
    content: {
      language: "pt-BR",
      prompt: "Algum sÃ­mbolo-alvo do cÃ³digo aparece na sequÃªncia apresentada?",
      instruction: "Considere os alvos como pares corretos a serem localizados rapidamente.",
      stimulus: {
        type: "SYMBOL_SEARCH",
        targets: ["△", "◇"],
        searchRow: ["◇", "□", "○", "△", "◇", "○"],
        displayMode: "INLINE_SYMBOLS"
      }
    },
    responseFormat: {
      type: "BINARY_CHOICE",
      options: binaryOptions()
    },
    answerKey: {
      correctOptionIds: ["YES"],
      scoringStrategy: "EXACT_MATCH",
      score: createScore(),
      explanation: "Os dois sÃ­mbolos-alvo aparecem na sequÃªncia apresentada."
    },
    timing: {
      timeLimitSeconds: 22,
      minimumReadingTimeSeconds: 1,
      penalizeTimeout: true
    }
  }),
  CANCELLATION: choiceQuestion({
    id: "AC-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "CANCELLATION",
    classification: createClassification(
      "ATTENTION_CONTROL",
      "SELECTIVE_ATTENTION",
      "Selecionar alvos corretos entre distratores semelhantes",
      ["SELECTIVE_ATTENTION", "INHIBITORY_CONTROL", "VISUAL_SCANNING"],
      ["attention", "cancellation", "visual-grid"]
    ),
    difficulty: createDifficulty(3, "MODERATE", 0.6, 45, 1.4),
    content: {
      language: "pt-BR",
      prompt: "Selecione todos os círculos preenchidos e ignore os demais símbolos.",
      instruction: "Clique apenas nos alvos corretos.",
      stimulus: {
        type: "GRID_SELECTION",
        rows: 4,
        columns: 4,
        targetRule: {
          shape: "circle",
          fill: "solid"
        },
        cells: [
          { id: "r1c1", row: 1, column: 1, shape: "circle", fill: "solid" },
          { id: "r1c2", row: 1, column: 2, shape: "square", fill: "solid" },
          { id: "r1c3", row: 1, column: 3, shape: "circle", fill: "outline" },
          { id: "r1c4", row: 1, column: 4, shape: "circle", fill: "solid" },
          { id: "r2c1", row: 2, column: 1, shape: "triangle", fill: "outline" },
          { id: "r2c2", row: 2, column: 2, shape: "circle", fill: "solid" },
          { id: "r2c3", row: 2, column: 3, shape: "diamond", fill: "solid" },
          { id: "r2c4", row: 2, column: 4, shape: "circle", fill: "outline" },
          { id: "r3c1", row: 3, column: 1, shape: "circle", fill: "solid" },
          { id: "r3c2", row: 3, column: 2, shape: "triangle", fill: "solid" },
          { id: "r3c3", row: 3, column: 3, shape: "circle", fill: "outline" },
          { id: "r3c4", row: 3, column: 4, shape: "square", fill: "outline" },
          { id: "r4c1", row: 4, column: 1, shape: "circle", fill: "solid" },
          { id: "r4c2", row: 4, column: 2, shape: "diamond", fill: "outline" },
          { id: "r4c3", row: 4, column: 3, shape: "circle", fill: "solid" },
          { id: "r4c4", row: 4, column: 4, shape: "triangle", fill: "outline" }
        ]
      }
    },
    responseFormat: {
      type: "VISUAL_SEARCH_SELECTION",
      selectionMode: "MULTIPLE",
      maxSelections: 16
    },
    answerKey: {
      correctEntityIds: ["r1c1", "r1c4", "r2c2", "r3c1", "r4c1", "r4c3"],
      scoringStrategy: "SET_MATCH",
      score: createScore(),
      explanation: "Os alvos são apenas os círculos preenchidos."
    },
    timing: {
      timeLimitSeconds: 55,
      minimumReadingTimeSeconds: 3,
      penalizeTimeout: true
    }
  }),
  SYMBOL_PATTERN: choiceQuestion({
    id: "PR-001",
    version: "1.0.0",
    status: "ACTIVE",
    kind: "SYMBOL_PATTERN",
    classification: createClassification(
      "PATTERN_RECOGNITION",
      "SYMBOL_SEQUENCE",
      "Identificar padrão alternado com transformação progressiva",
      ["PATTERN_RECOGNITION", "VISUAL_WORKING_MEMORY"],
      ["pattern", "symbols", "sequence"]
    ),
    difficulty: createDifficulty(2, "MODERATE", 0.72, 25, 1.2),
    content: {
      language: "pt-BR",
      prompt: "Qual símbolo continua a sequência?",
      instruction: "Observe forma e preenchimento.",
      stimulus: {
        type: "SYMBOL_SEQUENCE",
        items: [
          { shape: "triangle", fill: "outline" },
          { shape: "triangle", fill: "solid" },
          { shape: "square", fill: "outline" },
          { shape: "square", fill: "solid" },
          { shape: "circle", fill: "outline" }
        ]
      }
    },
    responseFormat: {
      type: "MULTIPLE_CHOICE_SINGLE_ANSWER",
      options: [
        option("A", "A", { visual: { type: "SYMBOL", shape: "circle", fill: "solid" } }, 1),
        option("B", "B", { visual: { type: "SYMBOL", shape: "triangle", fill: "solid" } }, 2),
        option("C", "C", { visual: { type: "SYMBOL", shape: "square", fill: "outline" } }, 3),
        option("D", "D", { visual: { type: "SYMBOL", shape: "circle", fill: "outline" } }, 4)
      ]
    },
    answerKey: {
      correctOptionIds: ["A"],
      scoringStrategy: "EXACT_MATCH",
      score: createScore(),
      explanation: "Cada forma aparece duas vezes: primeiro outline, depois solid."
    },
    timing: {
      timeLimitSeconds: 30,
      minimumReadingTimeSeconds: 3,
      penalizeTimeout: true
    }
  })
};

export const questionExampleBank: Question[] = Object.values(questionExamplesByKind);

export const questionExamplesByDomain = questionExampleBank.reduce<
  Partial<Record<CognitiveDomain, Question[]>>
>((accumulator, question) => {
  const current = accumulator[question.classification.domain] ?? [];

  accumulator[question.classification.domain] = [...current, question];
  return accumulator;
}, {});

