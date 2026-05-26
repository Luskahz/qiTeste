import type { GridSelectionCell, GridSelectionStimulus } from "@/domain/types/question.types";
import { SymbolRenderer } from "../visual/SymbolRenderer";

function isSelected(cellId: string, selectedEntityIds?: string[]) {
  return Boolean(selectedEntityIds?.includes(cellId));
}

function TargetRuleLegend({
  stimulus
}: {
  stimulus: GridSelectionStimulus;
}) {
  if (!stimulus.targetRule) {
    return null;
  }

  return (
    <div className="grid-target-rule">
      <span className="stimulus-board-kicker">Alvo</span>
      <div className="grid-target-rule-content">
        <SymbolRenderer
          shape={stimulus.targetRule.shape}
          fill={stimulus.targetRule.fill}
          size={34}
          ariaLabel="Alvo"
        />
        <span>
          {stimulus.targetRule.shape} {stimulus.targetRule.fill === "solid" ? "preenchido" : stimulus.targetRule.fill}
        </span>
      </div>
    </div>
  );
}

function GridCellButton({
  cell,
  selected,
  disabled,
  onToggle
}: {
  cell: GridSelectionCell;
  selected: boolean;
  disabled: boolean;
  onToggle?: (cellId: string) => void;
}) {
  const content = (
    <>
      <SymbolRenderer
        shape={cell.shape}
        fill={cell.fill}
        color={cell.color}
        size={32}
        ariaLabel={`Célula ${cell.id}`}
      />
      <span className="grid-cell-coordinates" aria-hidden="true">
        {cell.row},{cell.column}
      </span>
    </>
  );

  if (!onToggle) {
    return <div className={`grid-selection-cell${selected ? " grid-selection-cell-selected" : ""}`}>{content}</div>;
  }

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`Selecionar ${cell.id}`}
      className={`grid-selection-cell${selected ? " grid-selection-cell-selected" : ""}`}
      disabled={disabled}
      onClick={() => onToggle(cell.id)}
    >
      {content}
    </button>
  );
}

export function GridSelectionRenderer({
  stimulus,
  selectedEntityIds,
  onToggleEntity,
  disabled = false
}: {
  stimulus: GridSelectionStimulus;
  selectedEntityIds?: string[];
  onToggleEntity?: (cellId: string) => void;
  disabled?: boolean;
}) {
  return (
    <div className="stimulus-board stimulus-board-emphasis">
      <div className="stimulus-board-header">
        <span className="stimulus-board-kicker">Grade visual</span>
        <TargetRuleLegend stimulus={stimulus} />
      </div>

      <div
        className="grid-selection-board"
        style={{
          gridTemplateColumns: `repeat(${stimulus.columns}, minmax(0, 1fr))`
        }}
      >
        {stimulus.cells.map((cell) => (
          <GridCellButton
            key={cell.id}
            cell={cell}
            selected={isSelected(cell.id, selectedEntityIds)}
            disabled={disabled}
            onToggle={onToggleEntity}
          />
        ))}
      </div>
    </div>
  );
}
