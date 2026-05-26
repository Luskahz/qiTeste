import type {
  ChoiceOptionVisual,
  CubeSceneVisual,
  ShapeGroupVisual,
  SymbolVisual
} from "@/domain/types/question.types";
import { CubePreviewRenderer } from "./CubePreviewRenderer";
import { ShapeGroupRenderer } from "./ShapeGroupRenderer";
import { SymbolRenderer } from "./SymbolRenderer";

function isShapeGroupVisual(visual: ChoiceOptionVisual): visual is ShapeGroupVisual {
  return visual.type === "SHAPE_GROUP";
}

function isSymbolVisual(visual: ChoiceOptionVisual): visual is SymbolVisual {
  return visual.type === "SYMBOL";
}

function isCubeVisual(visual: ChoiceOptionVisual): visual is CubeSceneVisual {
  return visual.type === "CUBE_SCENE";
}

export function VisualOptionRenderer({
  visual,
  optionLabel
}: {
  visual: ChoiceOptionVisual;
  optionLabel: string;
}) {
  if (isShapeGroupVisual(visual)) {
    return (
      <div className="visual-option-renderer">
        <ShapeGroupRenderer
          shape={visual.shape}
          count={visual.count}
          fill={visual.fill ?? "solid"}
          size={28}
          ariaLabel={`Opção ${optionLabel}`}
        />
      </div>
    );
  }

  if (isSymbolVisual(visual)) {
    return (
      <div className="visual-option-renderer">
        <SymbolRenderer
          shape={visual.shape}
          fill={visual.fill}
          color={visual.color}
          size={52}
          ariaLabel={`Opção ${optionLabel}`}
        />
      </div>
    );
  }

  if (isCubeVisual(visual)) {
    return (
      <div className="visual-option-renderer">
        <CubePreviewRenderer
          cube={visual.cube}
          camera={visual.camera}
          compact
          size={112}
          ariaLabel={`Opção ${optionLabel}`}
        />
      </div>
    );
  }

  return null;
}
