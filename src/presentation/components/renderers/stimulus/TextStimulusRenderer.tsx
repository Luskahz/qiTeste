import type { TextStimulus } from "@/domain/types/question.types";

export function TextStimulusRenderer({ stimulus }: { stimulus: TextStimulus }) {
  return (
    <div className="stimulus-board stimulus-board-text">
      <div className="stimulus-board-header">
        <span className="stimulus-board-kicker">Enunciado</span>
      </div>
      <div className="text-stimulus-card">
        <p className="text-stimulus-value">{stimulus.value}</p>
      </div>
    </div>
  );
}
