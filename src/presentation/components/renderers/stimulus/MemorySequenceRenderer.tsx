import type { MemorySequenceStimulus } from "@/domain/types/question.types";

export function MemorySequenceRenderer({
  stimulus,
  elapsedMs = 0
}: {
  stimulus: MemorySequenceStimulus;
  elapsedMs?: number;
}) {
  const isVisible = !stimulus.hideBeforeAnswer || elapsedMs < stimulus.displayTimeMs;

  return (
    <div className="stimulus-board stimulus-board-emphasis">
      <div className="stimulus-board-header">
        <span className="stimulus-board-kicker">Memória sequencial</span>
        <span className="stimulus-board-chip">
          {Math.ceil(stimulus.displayTimeMs / 1000)}s de exposição
        </span>
      </div>

      <div className="memory-stage">
        {isVisible ? (
          <div className="memory-token-row" role="img" aria-label="Sequência visível">
            {stimulus.sequence.map((token, index) => (
              <span key={`${token}-${index}`} className="memory-token">
                {token}
              </span>
            ))}
          </div>
        ) : (
          <div className="memory-hidden-card">
            A sequência foi ocultada. Responda a partir do que você memorizou.
          </div>
        )}
      </div>
    </div>
  );
}
