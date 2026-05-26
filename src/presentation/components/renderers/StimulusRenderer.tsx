import type {
  QuestionKind,
  QuestionStimulus
} from "@/domain/types/question.types";
import { CubeSceneRenderer } from "./stimulus/CubeSceneRenderer";
import { GridSelectionRenderer } from "./stimulus/GridSelectionRenderer";
import { MatrixStimulusRenderer } from "./stimulus/MatrixStimulusRenderer";
import { MemorySequenceRenderer } from "./stimulus/MemorySequenceRenderer";
import { SymbolSearchRenderer } from "./stimulus/SymbolSearchRenderer";
import { SymbolSequenceRenderer } from "./stimulus/SymbolSequenceRenderer";
import { TextStimulusRenderer } from "./stimulus/TextStimulusRenderer";

interface StimulusRendererProps {
  stimulus: QuestionStimulus;
  kind: QuestionKind;
  elapsedMs?: number;
  selectedEntityIds?: string[];
  onToggleEntity?: (entityId: string) => void;
  disabled?: boolean;
}

export function StimulusRenderer({
  stimulus,
  kind,
  elapsedMs,
  selectedEntityIds,
  onToggleEntity,
  disabled
}: StimulusRendererProps) {
  switch (stimulus.type) {
    case "TEXT":
      return <TextStimulusRenderer stimulus={stimulus} />;
    case "MATRIX":
      return (
        <MatrixStimulusRenderer
          stimulus={stimulus}
          variant={kind === "FIGURE_ANALOGY" ? "analogy" : "matrix"}
        />
      );
    case "SYMBOL_SEQUENCE":
      return <SymbolSequenceRenderer stimulus={stimulus} />;
    case "CUBE_SCENE":
      return <CubeSceneRenderer stimulus={stimulus} />;
    case "GRID_SELECTION":
      return (
        <GridSelectionRenderer
          stimulus={stimulus}
          selectedEntityIds={selectedEntityIds}
          onToggleEntity={onToggleEntity}
          disabled={disabled}
        />
      );
    case "MEMORY_SEQUENCE":
      return <MemorySequenceRenderer stimulus={stimulus} elapsedMs={elapsedMs} />;
    case "SYMBOL_SEARCH":
      return <SymbolSearchRenderer stimulus={stimulus} />;
    default:
      return null;
  }
}
