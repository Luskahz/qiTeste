import type { CubeSceneStimulus } from "@/domain/types/question.types";
import { CubePreviewRenderer } from "../visual/CubePreviewRenderer";

export function CubeSceneRenderer({
  stimulus,
  compact = false
}: {
  stimulus: CubeSceneStimulus;
  compact?: boolean;
}) {
  return (
    <div className={`stimulus-board stimulus-board-emphasis${compact ? " stimulus-board-compact" : ""}`}>
      {!compact ? (
        <div className="stimulus-board-header">
          <span className="stimulus-board-kicker">Cubo espacial</span>
        </div>
      ) : null}

      <div className="cube-stage">
        <CubePreviewRenderer
          cube={stimulus.cube}
          camera={stimulus.camera}
          compact={compact}
          size={compact ? 124 : 220}
        />
      </div>
    </div>
  );
}
