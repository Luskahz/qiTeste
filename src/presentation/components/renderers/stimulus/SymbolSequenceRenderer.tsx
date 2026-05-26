import type { SymbolSequenceStimulus } from "@/domain/types/question.types";
import { SymbolRenderer } from "../visual/SymbolRenderer";

export function SymbolSequenceRenderer({
  stimulus
}: {
  stimulus: SymbolSequenceStimulus;
}) {
  return (
    <div className="stimulus-board stimulus-board-emphasis">
      <div className="stimulus-board-header">
        <span className="stimulus-board-kicker">Sequência visual</span>
      </div>

      <div className="sequence-strip" role="img" aria-label="Sequência de símbolos">
        {stimulus.items.map((item, index) => (
          <div key={`${item.shape}-${index}`} className="sequence-card">
            <SymbolRenderer
              shape={item.shape}
              fill={item.fill}
              color={item.color}
              size={44}
              ariaLabel={item.label ?? item.shape}
            />
          </div>
        ))}
        <div className="sequence-card sequence-card-missing" aria-hidden="true">
          ?
        </div>
      </div>
    </div>
  );
}
