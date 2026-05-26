import type { MatrixCell, MatrixStimulus } from "@/domain/types/question.types";
import { ShapeGroupRenderer } from "../visual/ShapeGroupRenderer";

function findCell(stimulus: MatrixStimulus, row: number, column: number) {
  return stimulus.cells.find((cell) => cell.row === row && cell.column === column) ?? null;
}

function renderShapes(cell: MatrixCell | null) {
  return cell?.shapes.map((shape, index) => (
    <ShapeGroupRenderer
      key={`${shape.shape}-${index}`}
      shape={shape.shape}
      count={shape.count}
      fill={shape.fill}
      size={shape.count > 4 ? 18 : 22}
      ariaLabel={`${shape.count} ${shape.shape}`}
    />
  ));
}

function MatrixCellCard({
  cell,
  isMissing,
  label
}: {
  cell: MatrixCell | null;
  isMissing: boolean;
  label?: string;
}) {
  return (
    <div className={`matrix-cell-card${isMissing ? " matrix-cell-card-missing" : ""}`}>
      {label ? <span className="matrix-cell-label">{label}</span> : null}
      <div className="matrix-cell-surface">
        {isMissing ? <span className="matrix-cell-question">?</span> : renderShapes(cell)}
      </div>
    </div>
  );
}

function AnalogyLayout({ stimulus }: { stimulus: MatrixStimulus }) {
  const topLeft = findCell(stimulus, 1, 1);
  const topRight = findCell(stimulus, 1, 2);
  const bottomLeft = findCell(stimulus, 2, 1);

  return (
    <div className="matrix-analogy-board" role="img" aria-label="Analogia visual">
      <div className="matrix-analogy-row">
        <MatrixCellCard cell={topLeft} isMissing={false} label="A" />
        <span className="matrix-analogy-arrow" aria-hidden="true">
          →
        </span>
        <MatrixCellCard cell={topRight} isMissing={false} label="B" />
      </div>
      <div className="matrix-analogy-row">
        <MatrixCellCard cell={bottomLeft} isMissing={false} label="C" />
        <span className="matrix-analogy-arrow" aria-hidden="true">
          →
        </span>
        <MatrixCellCard cell={null} isMissing label="?" />
      </div>
    </div>
  );
}

function GridLayout({ stimulus }: { stimulus: MatrixStimulus }) {
  const rows = Array.from({ length: stimulus.rows }, (_, index) => index + 1);
  const columns = Array.from({ length: stimulus.columns }, (_, index) => index + 1);

  return (
    <div
      className="matrix-grid-board"
      style={{
        gridTemplateColumns: `repeat(${stimulus.columns}, minmax(0, 1fr))`
      }}
      role="img"
      aria-label={`${stimulus.rows} por ${stimulus.columns} matriz`}
    >
      {rows.flatMap((row) =>
        columns.map((column) => {
          const isMissing =
            stimulus.missingCell.row === row &&
            stimulus.missingCell.column === column;

          return (
            <MatrixCellCard
              key={`r${row}c${column}`}
              cell={findCell(stimulus, row, column)}
              isMissing={isMissing}
            />
          );
        })
      )}
    </div>
  );
}

export function MatrixStimulusRenderer({
  stimulus,
  variant = "matrix"
}: {
  stimulus: MatrixStimulus;
  variant?: "matrix" | "analogy";
}) {
  const shouldUseAnalogyLayout =
    variant === "analogy" && stimulus.rows === 2 && stimulus.columns === 2;

  return (
    <div className="stimulus-board stimulus-board-emphasis">
      <div className="stimulus-board-header">
        <span className="stimulus-board-kicker">
          {shouldUseAnalogyLayout ? "Analogia visual" : "Matriz visual"}
        </span>
      </div>
      {shouldUseAnalogyLayout ? (
        <AnalogyLayout stimulus={stimulus} />
      ) : (
        <GridLayout stimulus={stimulus} />
      )}
    </div>
  );
}
