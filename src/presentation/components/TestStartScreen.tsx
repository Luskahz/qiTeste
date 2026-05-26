interface TestStartScreenProps {
  testName: string;
  disclaimer: string;
  questionCount: number;
  participantReference: string;
  onParticipantReferenceChange: (value: string) => void;
  onStart: () => void;
}

export function TestStartScreen({
  testName,
  disclaimer,
  questionCount,
  participantReference,
  onParticipantReferenceChange,
  onStart
}: TestStartScreenProps) {
  return (
    <section className="panel intro-panel">
      <div>
        <p className="eyebrow">Coleta experimental</p>
        <h1 className="page-title">{testName}</h1>
        <p className="page-lead">
          Aplicação preparada para consumir perguntas públicas, registrar métricas
          detalhadas por item e manter a correção em camada privada.
        </p>

        <div className="warning-banner">
          <strong>Disclaimer:</strong> {disclaimer}
        </div>

        <div className="form-grid">
          <label className="field">
            <span className="field-label">Identificador opcional</span>
            <input
              className="text-input"
              value={participantReference}
              onChange={(event) => onParticipantReferenceChange(event.target.value)}
              placeholder="Ex.: user-123 ou participante-01"
            />
            <p className="field-hint">
              Se ficar em branco, a sessão será criada com identificador anônimo.
            </p>
          </label>

          <div className="actions">
            <button type="button" className="button button-primary" onClick={onStart}>
              Iniciar bateria
            </button>
          </div>
        </div>
      </div>

      <aside className="panel-stack">
        <div className="side-card">
          <h2 className="side-card-title">Estrutura ativa</h2>
          <ul className="checklist">
            <li>{questionCount} questões declarativas com classificação, tempo e validação.</li>
            <li>O frontend recebe apenas a pergunta pública, sem gabarito.</li>
            <li>Correção, métricas derivadas e integridade ficam em camada privada.</li>
          </ul>
        </div>

        <div className="highlight-box">
          <strong>O que é coletado</strong>
          <span>Tempo total e primeira interação</span>
          <span>Trocas de alternativa, foco e dispositivo</span>
          <span>Relatório técnico por domínio, subdomínio e dificuldade</span>
        </div>
      </aside>
    </section>
  );
}
