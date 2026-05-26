const ITEM_BANK_VERSION = "simple-cognitive-battery-v1.0.0";

const questions = [
  {
    id: "LOG-001",
    domain: "Raciocínio lógico",
    difficulty: 1,
    prompt: "Todos os veículos do grupo A são vermelhos. O veículo X pertence ao grupo A. O que se pode concluir?",
    options: [
      "X pode ser vermelho ou azul",
      "X é vermelho",
      "X não é vermelho",
      "Não há conclusão possível"
    ],
    correctIndex: 1
  },
  {
    id: "SEQ-001",
    domain: "Sequência numérica",
    difficulty: 1,
    prompt: "Complete a sequência: 2, 4, 8, 16, ?",
    options: ["18", "24", "32", "36"],
    correctIndex: 2
  },
  {
    id: "VRB-001",
    domain: "Analogia verbal",
    difficulty: 1,
    prompt: "Médico está para hospital assim como professor está para:",
    options: ["Quadro", "Escola", "Livro", "Aluno"],
    correctIndex: 1
  },
  {
    id: "MAT-001",
    domain: "Raciocínio abstrato",
    difficulty: 1,
    prompt: "Qual alternativa mantém o padrão? ▲, ■, ▲, ■, ▲, ?",
    options: ["▲", "■", "●", "◆"],
    correctIndex: 1
  },
  {
    id: "SEQ-002",
    domain: "Sequência numérica",
    difficulty: 2,
    prompt: "Complete a sequência: 3, 6, 11, 18, 27, ?",
    options: ["34", "36", "38", "40"],
    correctIndex: 2
  },
  {
    id: "LOG-002",
    domain: "Raciocínio lógico",
    difficulty: 2,
    prompt: "Se alguns A são B e todos os B são C, qual conclusão é necessariamente verdadeira?",
    options: [
      "Todos os A são C",
      "Alguns A são C",
      "Nenhum A é C",
      "Todos os C são A"
    ],
    correctIndex: 1
  },
  {
    id: "VRB-002",
    domain: "Classificação verbal",
    difficulty: 2,
    prompt: "Qual palavra não pertence ao mesmo grupo?",
    options: ["Carro", "Moto", "Bicicleta", "Garagem"],
    correctIndex: 3
  },
  {
    id: "ESP-001",
    domain: "Raciocínio espacial",
    difficulty: 2,
    prompt: "Imagine um cubo. Se todas as faces forem pintadas e ele for cortado em 8 cubos iguais, quantos cubos pequenos terão 3 faces pintadas?",
    options: ["4", "6", "8", "12"],
    correctIndex: 2
  },
  {
    id: "SEQ-003",
    domain: "Sequência numérica",
    difficulty: 2,
    prompt: "Complete a sequência: 1, 1, 2, 3, 5, 8, ?",
    options: ["11", "12", "13", "15"],
    correctIndex: 2
  },
  {
    id: "LOG-003",
    domain: "Raciocínio lógico",
    difficulty: 3,
    prompt: "Se 'nenhum gato é peixe' e 'todo peixe nada', qual conclusão é válida?",
    options: [
      "Nenhum gato nada",
      "Alguns gatos nadam",
      "Nenhum peixe é gato",
      "Todo animal que nada é peixe"
    ],
    correctIndex: 2
  },
  {
    id: "MAT-002",
    domain: "Raciocínio abstrato",
    difficulty: 3,
    prompt: "Série de símbolos: A1, B2, C4, D8, ?",
    options: ["E10", "E12", "E16", "F16"],
    correctIndex: 2
  },
  {
    id: "NUM-001",
    domain: "Raciocínio quantitativo",
    difficulty: 3,
    prompt: "Um produto custa R$ 80. Após aumento de 25%, qual é o novo preço?",
    options: ["R$ 90", "R$ 95", "R$ 100", "R$ 105"],
    correctIndex: 2
  },
  {
    id: "LOG-004",
    domain: "Raciocínio lógico",
    difficulty: 3,
    prompt: "Se João é mais alto que Pedro, e Pedro é mais alto que Ana, então:",
    options: [
      "Ana é mais alta que João",
      "João é mais alto que Ana",
      "Pedro é mais alto que João",
      "Não é possível comparar João e Ana"
    ],
    correctIndex: 1
  },
  {
    id: "VRB-003",
    domain: "Analogia verbal",
    difficulty: 3,
    prompt: "Semente está para árvore assim como ideia está para:",
    options: ["Livro", "Projeto", "Caneta", "Opinião"],
    correctIndex: 1
  },
  {
    id: "SEQ-004",
    domain: "Sequência numérica",
    difficulty: 4,
    prompt: "Complete a sequência: 5, 9, 17, 33, 65, ?",
    options: ["97", "113", "129", "145"],
    correctIndex: 2
  },
  {
    id: "LOG-005",
    domain: "Raciocínio lógico",
    difficulty: 4,
    prompt: "Cinco pessoas estão em fila. Ana está antes de Bruno. Carlos está depois de Bruno. Davi está antes de Ana. Quem necessariamente está antes de Carlos?",
    options: ["Apenas Bruno", "Ana e Bruno", "Davi, Ana e Bruno", "Ninguém necessariamente"],
    correctIndex: 2
  },
  {
    id: "NUM-002",
    domain: "Raciocínio quantitativo",
    difficulty: 4,
    prompt: "Se 3 máquinas produzem 90 peças em 2 horas, quantas peças 5 máquinas iguais produzem em 4 horas?",
    options: ["180", "240", "300", "360"],
    correctIndex: 2
  },
  {
    id: "ESP-002",
    domain: "Raciocínio espacial",
    difficulty: 4,
    prompt: "Um quadrado é girado 90° no sentido horário. O canto superior esquerdo vai para qual posição?",
    options: ["Superior direito", "Inferior direito", "Inferior esquerdo", "Continua no mesmo lugar"],
    correctIndex: 0
  },
  {
    id: "LOG-006",
    domain: "Raciocínio lógico",
    difficulty: 5,
    prompt: "Se a afirmação 'Todo programador gosta de lógica' é falsa, então necessariamente:",
    options: [
      "Nenhum programador gosta de lógica",
      "Alguns programadores não gostam de lógica",
      "Todos que gostam de lógica são programadores",
      "Não existem programadores"
    ],
    correctIndex: 1
  },
  {
    id: "SEQ-005",
    domain: "Sequência numérica",
    difficulty: 5,
    prompt: "Complete a sequência: 2, 6, 12, 20, 30, ?",
    options: ["36", "40", "42", "44"],
    correctIndex: 2
  }
];

const stateKey = "cognitiveBatterySession";

const screens = {
  start: document.getElementById("start-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen")
};

const elements = {
  form: document.getElementById("participant-form"),
  name: document.getElementById("participant-name"),
  age: document.getElementById("participant-age"),
  education: document.getElementById("participant-education"),
  notes: document.getElementById("participant-notes"),
  resumeButton: document.getElementById("resume-button"),
  questionDomain: document.getElementById("question-domain"),
  questionTitle: document.getElementById("question-title"),
  questionDifficulty: document.getElementById("question-difficulty"),
  questionId: document.getElementById("question-id"),
  questionTimer: document.getElementById("question-timer"),
  questionPrompt: document.getElementById("question-prompt"),
  options: document.getElementById("options"),
  progressLabel: document.getElementById("progress-label"),
  progressBar: document.getElementById("progress-bar"),
  confidence: document.getElementById("confidence"),
  confidenceLabel: document.getElementById("confidence-label"),
  nextButton: document.getElementById("next-button"),
  skipButton: document.getElementById("skip-button"),
  scoreLabel: document.getElementById("score-label"),
  accuracyLabel: document.getElementById("accuracy-label"),
  durationLabel: document.getElementById("duration-label"),
  omissionsLabel: document.getElementById("omissions-label"),
  domainSummary: document.getElementById("domain-summary"),
  answersTable: document.getElementById("answers-table"),
  finalNotes: document.getElementById("final-notes"),
  exportJson: document.getElementById("export-json"),
  exportCsv: document.getElementById("export-csv"),
  restart: document.getElementById("restart-button")
};

let session = null;
let currentQuestionStartedAt = null;
let timerId = null;
let currentAnswerChanges = 0;
let lastSelectedIndex = null;

function nowIso() {
  return new Date().toISOString();
}

function formatDuration(ms) {
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return minutes > 0 ? `${minutes}min ${seconds}s` : `${seconds}s`;
}

function showScreen(name) {
  Object.values(screens).forEach(screen => screen.classList.add("hidden"));
  screens[name].classList.remove("hidden");
}

function saveSession() {
  localStorage.setItem(stateKey, JSON.stringify(session));
}

function loadSession() {
  const raw = localStorage.getItem(stateKey);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function clearSession() {
  localStorage.removeItem(stateKey);
}

function buildSession(participant) {
  return {
    testName: "Bateria Cognitiva Simples — Registro de Métricas",
    itemBankVersion: ITEM_BANK_VERSION,
    disclaimer: "Instrumento experimental de coleta de métricas. Não é teste psicológico padronizado e não fornece QI clínico.",
    participant,
    environment: {
      userAgent: navigator.userAgent,
      language: navigator.language,
      platform: navigator.platform,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight
      }
    },
    scoring: {
      totalQuestions: questions.length,
      scoreType: "raw_score",
      scoreInterpretation: "Quantidade de acertos no banco de itens atual. Não converter para QI sem validação normativa."
    },
    startedAt: nowIso(),
    endedAt: null,
    totalDurationMs: null,
    currentIndex: 0,
    answers: [],
    finalNotes: "",
    completed: false
  };
}

function getCurrentQuestion() {
  return questions[session.currentIndex];
}

function startQuestionTimer() {
  clearInterval(timerId);
  currentQuestionStartedAt = Date.now();
  currentAnswerChanges = 0;
  lastSelectedIndex = null;
  timerId = setInterval(() => {
    const elapsedMs = Date.now() - currentQuestionStartedAt;
    elements.questionTimer.textContent = formatDuration(elapsedMs);
  }, 300);
}

function renderQuestion() {
  const q = getCurrentQuestion();
  const number = session.currentIndex + 1;

  elements.questionDomain.textContent = q.domain;
  elements.questionTitle.textContent = `Pergunta ${number}`;
  elements.questionDifficulty.textContent = `Dificuldade ${q.difficulty}/5`;
  elements.questionId.textContent = q.id;
  elements.questionTimer.textContent = "0s";
  elements.questionPrompt.textContent = q.prompt;
  elements.progressLabel.textContent = `${number}/${questions.length}`;
  elements.progressBar.max = questions.length;
  elements.progressBar.value = number;
  elements.confidence.value = "50";
  elements.confidenceLabel.textContent = "50%";

  elements.options.innerHTML = "";

  q.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "option";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = String(index);
    input.addEventListener("change", () => {
      if (lastSelectedIndex !== null && lastSelectedIndex !== index) {
        currentAnswerChanges += 1;
      }
      lastSelectedIndex = index;
    });

    const text = document.createElement("span");
    text.textContent = option;

    label.append(input, text);
    elements.options.append(label);
  });

  startQuestionTimer();
  showScreen("quiz");
}

function collectCurrentAnswer({ skipped }) {
  const q = getCurrentQuestion();
  const selected = document.querySelector("input[name='answer']:checked");
  const selectedIndex = skipped || !selected ? null : Number(selected.value);
  const answeredAt = nowIso();
  const elapsedMs = Date.now() - currentQuestionStartedAt;

  return {
    questionId: q.id,
    domain: q.domain,
    difficulty: q.difficulty,
    prompt: q.prompt,
    options: q.options.map((text, index) => ({ index, text })),
    correctIndex: q.correctIndex,
    correctAnswer: q.options[q.correctIndex],
    selectedIndex,
    selectedAnswer: selectedIndex === null ? null : q.options[selectedIndex],
    isCorrect: selectedIndex === q.correctIndex,
    isOmitted: selectedIndex === null,
    confidencePercent: Number(elements.confidence.value),
    answerChanges: currentAnswerChanges,
    questionStartedAt: new Date(currentQuestionStartedAt).toISOString(),
    answeredAt,
    responseTimeMs: elapsedMs,
    responseTimeSeconds: Number((elapsedMs / 1000).toFixed(2))
  };
}

function advance({ skipped = false } = {}) {
  session.answers.push(collectCurrentAnswer({ skipped }));

  if (session.currentIndex < questions.length - 1) {
    session.currentIndex += 1;
    saveSession();
    renderQuestion();
    return;
  }

  finishSession();
}

function finishSession() {
  clearInterval(timerId);
  session.completed = true;
  session.endedAt = nowIso();
  session.totalDurationMs = new Date(session.endedAt).getTime() - new Date(session.startedAt).getTime();
  saveSession();
  renderResults();
}

function summarizeSession() {
  const total = questions.length;
  const correct = session.answers.filter(a => a.isCorrect).length;
  const omissions = session.answers.filter(a => a.isOmitted).length;
  const accuracy = total === 0 ? 0 : correct / total;

  const byDomain = {};
  for (const answer of session.answers) {
    if (!byDomain[answer.domain]) {
      byDomain[answer.domain] = {
        domain: answer.domain,
        total: 0,
        correct: 0,
        omitted: 0,
        totalTimeMs: 0
      };
    }

    byDomain[answer.domain].total += 1;
    byDomain[answer.domain].correct += answer.isCorrect ? 1 : 0;
    byDomain[answer.domain].omitted += answer.isOmitted ? 1 : 0;
    byDomain[answer.domain].totalTimeMs += answer.responseTimeMs;
  }

  return {
    rawScore: correct,
    totalQuestions: total,
    accuracy,
    accuracyPercent: Number((accuracy * 100).toFixed(2)),
    omissions,
    totalDurationMs: session.totalDurationMs,
    totalDurationSeconds: Number((session.totalDurationMs / 1000).toFixed(2)),
    averageResponseTimeMs: session.answers.length
      ? Math.round(session.answers.reduce((sum, a) => sum + a.responseTimeMs, 0) / session.answers.length)
      : 0,
    byDomain: Object.values(byDomain).map(item => ({
      ...item,
      accuracyPercent: Number(((item.correct / item.total) * 100).toFixed(2)),
      averageTimeMs: Math.round(item.totalTimeMs / item.total)
    }))
  };
}

function renderResults() {
  const summary = summarizeSession();

  elements.scoreLabel.textContent = `${summary.rawScore}/${summary.totalQuestions}`;
  elements.accuracyLabel.textContent = `${summary.accuracyPercent}%`;
  elements.durationLabel.textContent = formatDuration(summary.totalDurationMs);
  elements.omissionsLabel.textContent = String(summary.omissions);

  elements.domainSummary.innerHTML = "";
  for (const domain of summary.byDomain) {
    const row = document.createElement("div");
    row.className = "domain-row";
    row.innerHTML = `
      <strong>${escapeHtml(domain.domain)}</strong>
      <span>${domain.correct}/${domain.total}</span>
      <span>${domain.accuracyPercent}% · média ${formatDuration(domain.averageTimeMs)}</span>
    `;
    elements.domainSummary.append(row);
  }

  renderAnswersTable();
  showScreen("result");
}

function renderAnswersTable() {
  const rows = session.answers.map(answer => `
    <tr>
      <td>${escapeHtml(answer.questionId)}</td>
      <td>${escapeHtml(answer.domain)}</td>
      <td>${answer.difficulty}/5</td>
      <td>${escapeHtml(answer.selectedAnswer ?? "—")}</td>
      <td>${answer.isCorrect ? "Sim" : "Não"}</td>
      <td>${answer.isOmitted ? "Sim" : "Não"}</td>
      <td>${answer.responseTimeSeconds}s</td>
      <td>${answer.confidencePercent}%</td>
      <td>${answer.answerChanges}</td>
    </tr>
  `).join("");

  elements.answersTable.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Domínio</th>
          <th>Dif.</th>
          <th>Resposta</th>
          <th>Acertou</th>
          <th>Omitiu</th>
          <th>Tempo</th>
          <th>Confiança</th>
          <th>Trocas</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function buildExportPayload() {
  session.finalNotes = elements.finalNotes.value.trim();

  return {
    ...session,
    summary: summarizeSession(),
    exportedAt: nowIso()
  };
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();

  URL.revokeObjectURL(url);
}

function exportJson() {
  const payload = buildExportPayload();
  saveSession();

  const safeName = sanitizeFileName(session.participant.name || "respondente");
  downloadFile(
    `resultado-cognitivo-${safeName}.json`,
    JSON.stringify(payload, null, 2),
    "application/json;charset=utf-8"
  );
}

function exportCsv() {
  const payload = buildExportPayload();
  const headers = [
    "participantName",
    "age",
    "education",
    "startedAt",
    "endedAt",
    "questionId",
    "domain",
    "difficulty",
    "selectedIndex",
    "selectedAnswer",
    "correctIndex",
    "correctAnswer",
    "isCorrect",
    "isOmitted",
    "confidencePercent",
    "answerChanges",
    "responseTimeMs",
    "questionStartedAt",
    "answeredAt",
    "prompt"
  ];

  const rows = payload.answers.map(answer => [
    payload.participant.name,
    payload.participant.age ?? "",
    payload.participant.education ?? "",
    payload.startedAt,
    payload.endedAt,
    answer.questionId,
    answer.domain,
    answer.difficulty,
    answer.selectedIndex ?? "",
    answer.selectedAnswer ?? "",
    answer.correctIndex,
    answer.correctAnswer,
    answer.isCorrect,
    answer.isOmitted,
    answer.confidencePercent,
    answer.answerChanges,
    answer.responseTimeMs,
    answer.questionStartedAt,
    answer.answeredAt,
    answer.prompt
  ]);

  const csv = [
    headers.map(csvEscape).join(","),
    ...rows.map(row => row.map(csvEscape).join(","))
  ].join("\n");

  const safeName = sanitizeFileName(session.participant.name || "respondente");
  downloadFile(
    `resultado-cognitivo-${safeName}.csv`,
    csv,
    "text/csv;charset=utf-8"
  );
}

function csvEscape(value) {
  const normalized = String(value ?? "");
  return `"${normalized.replaceAll('"', '""')}"`;
}

function sanitizeFileName(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

elements.form.addEventListener("submit", event => {
  event.preventDefault();

  const participant = {
    name: elements.name.value.trim(),
    age: elements.age.value ? Number(elements.age.value) : null,
    education: elements.education.value || null,
    initialNotes: elements.notes.value.trim(),
    consentStatement: "O respondente iniciou voluntariamente a bateria experimental."
  };

  if (!participant.name) {
    alert("Informe o nome do respondente.");
    return;
  }

  session = buildSession(participant);
  saveSession();
  renderQuestion();
});

elements.resumeButton.addEventListener("click", () => {
  const saved = loadSession();
  if (!saved) return;

  session = saved;
  if (session.completed) {
    renderResults();
  } else {
    renderQuestion();
  }
});

elements.nextButton.addEventListener("click", () => advance({ skipped: false }));
elements.skipButton.addEventListener("click", () => advance({ skipped: true }));

elements.confidence.addEventListener("input", () => {
  elements.confidenceLabel.textContent = `${elements.confidence.value}%`;
});

elements.exportJson.addEventListener("click", exportJson);
elements.exportCsv.addEventListener("click", exportCsv);

elements.restart.addEventListener("click", () => {
  const confirmed = confirm("Isso apagará a sessão salva neste navegador. Continuar?");
  if (!confirmed) return;

  clearInterval(timerId);
  clearSession();
  session = null;
  elements.form.reset();
  elements.finalNotes.value = "";
  elements.resumeButton.classList.add("hidden");
  showScreen("start");
});

window.addEventListener("beforeunload", () => {
  if (session) saveSession();
});

const saved = loadSession();
if (saved) {
  elements.resumeButton.classList.remove("hidden");
}
