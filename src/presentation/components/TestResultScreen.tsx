import type { FinalReport } from "@/domain/types/report.types";
import {
  formatDurationMs,
  formatPercent,
  formatScore,
  humanizeToken
} from "@/presentation/utils/formatters";

interface TestResultScreenProps {
  report: FinalReport;
  onRestart: () => void;
  onExportAttempts: () => void;
  onExportReport: () => void;
}

export function TestResultScreen({
  report,
  onRestart,
  onExportAttempts,
  onExportReport
}: TestResultScreenProps) {
  return (
    <section className="panel result-panel">
      <header className="result-header">
        <div>
          <p className="eyebrow">Resultado técnico</p>
          <h1 className="page-title">Resumo final da sessão</h1>
          <p className="page-lead">{report.interpretation.technicalSummary}</p>
        </div>

        <div className="progress-panel">
          <div className="progress-label">
            <span>Questões concluídas</span>
            <span>{report.summary.totalQuestions}</span>
          </div>
          <progress
            className="progress-bar"
            value={report.summary.totalQuestions}
            max={report.summary.totalQuestions}
          />
        </div>
      </header>

      <div className="metrics-grid">
        <div className="metric-card">
          <span className="metric-label">Acurácia geral</span>
          <strong className="metric-value">{formatPercent(report.summary.accuracy)}</strong>
        </div>
        <div className="metric-card">
          <span className="metric-label">Pontuação ponderada</span>
          <strong className="metric-value">{formatScore(report.summary.weightedScore)}</strong>
        </div>
        <div className="metric-card">
          <span className="metric-label">Tempo médio</span>
          <strong className="metric-value">
            {formatDurationMs(report.summary.averageResponseTimeMs)}
          </strong>
        </div>
        <div className="metric-card">
          <span className="metric-label">Eficiência média nas respondidas</span>
          <strong className="metric-value">
            {formatPercent(report.summary.averageEfficiencyAnsweredOnly)}
          </strong>
        </div>
      </div>

      <div className="summary-grid">
        <div className="summary-card">
          <strong>Indicadores gerais</strong>
          <p>Total: {report.summary.totalQuestions}</p>
          <p>
            Respondidas: {report.summary.answeredQuestions} | Puladas:{" "}
            {report.summary.skippedQuestions} | Timeouts:{" "}
            {report.summary.timeoutQuestions}
          </p>
          <p>
            Acertos: {report.summary.correctAnswers} | Erros:{" "}
            {report.summary.incorrectAnswers}
          </p>
          <p>
            Eficiência nas respondidas:{" "}
            {formatPercent(report.summary.averageEfficiencyAnsweredOnly)} | Incluindo
            puladas:{" "}
            {formatPercent(report.summary.averageEfficiencyIncludingSkipped)}
          </p>
          <p>
            Hesitação média: {formatPercent(report.summary.averageHesitationIndex)} |
            Proxy de confiança: {formatPercent(report.summary.averageConfidenceProxy)}
          </p>
        </div>

        <div className="summary-card">
          <strong>Consistência entre domínios</strong>
          <p>{formatPercent(report.summary.domainConsistencyIndex)}</p>
          <p>Melhor domínio: {humanizeToken(report.interpretation.bestDomain ?? "N/A")}</p>
          <p>Ponto mais fraco: {humanizeToken(report.interpretation.weakestDomain ?? "N/A")}</p>
        </div>
      </div>

      <div>
        <h2 className="section-title">Desempenho por domínio</h2>
        <div className="domain-list">
          {report.domains.map((domain) => (
            <div key={domain.domain} className="domain-row">
              <strong>{humanizeToken(domain.domain)}</strong>
              <span>{formatPercent(domain.accuracy)}</span>
              <span>
                {domain.correctAnswers}/{domain.answeredQuestions} corretas |{" "}
                {formatDurationMs(domain.averageResponseTimeMs)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="table-wrap">
        <table className="result-table">
          <thead>
            <tr>
              <th>Dificuldade</th>
              <th>Total</th>
              <th>Respondidas</th>
              <th>Acertos</th>
              <th>Acurácia</th>
              <th>Tempo médio</th>
            </tr>
          </thead>
          <tbody>
            {report.difficultyBreakdown.map((difficulty) => (
              <tr key={difficulty.difficultyLevel}>
                <td>
                  {difficulty.difficultyLevel} | {difficulty.difficultyLabel}
                </td>
                <td>{difficulty.totalQuestions}</td>
                <td>{difficulty.answeredQuestions}</td>
                <td>{difficulty.correctAnswers}</td>
                <td>{formatPercent(difficulty.accuracy)}</td>
                <td>{formatDurationMs(difficulty.averageResponseTimeMs)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="warning-banner">
        <strong>Disclaimer:</strong> {report.interpretation.disclaimer}
      </div>

      <div className="actions">
        <button type="button" className="button button-primary" onClick={onExportReport}>
          Exportar relatório final
        </button>
        <button type="button" className="button button-secondary" onClick={onExportAttempts}>
          Exportar tentativas corrigidas
        </button>
        <button type="button" className="button button-danger" onClick={onRestart}>
          Reiniciar aplicação
        </button>
      </div>
    </section>
  );
}
