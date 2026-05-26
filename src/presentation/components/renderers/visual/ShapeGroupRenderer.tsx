import type { FillStyle, ShapeType } from "@/domain/types/question.types";
import { SymbolRenderer } from "./SymbolRenderer";

interface ShapeGroupRendererProps {
  shape: ShapeType;
  count: number;
  fill?: FillStyle;
  size?: number;
  color?: string;
  className?: string;
  ariaLabel?: string;
}

function resolveColumns(count: number) {
  if (count <= 1) {
    return 1;
  }

  if (count <= 4) {
    return 2;
  }

  if (count <= 6) {
    return 3;
  }

  return 4;
}

export function ShapeGroupRenderer({
  shape,
  count,
  fill = "solid",
  size = 24,
  color,
  className,
  ariaLabel
}: ShapeGroupRendererProps) {
  const columns = resolveColumns(count);
  const items = Array.from({ length: count }, (_, index) => index);

  return (
    <div
      className={className ?? "shape-group-renderer"}
      role="img"
      aria-label={ariaLabel ?? `${count} ${shape}`}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, minmax(0, ${size}px))`,
        justifyContent: "center",
        gap: Math.max(6, Math.round(size * 0.2))
      }}
    >
      {items.map((item) => (
        <SymbolRenderer
          key={`${shape}-${item}`}
          shape={shape}
          fill={fill}
          color={color}
          size={size}
          ariaLabel={`${shape} ${item + 1}`}
        />
      ))}
    </div>
  );
}
