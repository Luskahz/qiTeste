import { useId } from "react";

import type { FillStyle, ShapeType } from "@/domain/types/question.types";

interface SymbolRendererProps {
  shape: ShapeType;
  fill: FillStyle;
  size?: number;
  color?: string;
  className?: string;
  ariaLabel?: string;
}

const VIEWBOX_SIZE = 48;

function polygonPoints(shape: ShapeType) {
  switch (shape) {
    case "triangle":
      return "24,7 41,39 7,39";
    case "diamond":
      return "24,7 41,24 24,41 7,24";
    case "star":
      return "24,6 29.3,17.2 41.7,18.3 32,26.6 35.2,38.8 24,31.6 12.8,38.8 16,26.6 6.3,18.3 18.7,17.2";
    case "hexagon":
      return "24,6 38.5,14.5 38.5,33.5 24,42 9.5,33.5 9.5,14.5";
    default:
      return "";
  }
}

function renderShape(shape: ShapeType, fillColor: string, strokeColor: string) {
  const shared = {
    fill: fillColor,
    stroke: strokeColor,
    strokeWidth: 2.25,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const
  };

  switch (shape) {
    case "circle":
      return <circle cx="24" cy="24" r="14" {...shared} />;
    case "square":
      return <rect x="10" y="10" width="28" height="28" rx="5" {...shared} />;
    case "triangle":
    case "diamond":
    case "star":
    case "hexagon":
      return <polygon points={polygonPoints(shape)} {...shared} />;
    case "cross":
      return (
        <path
          d="M18 8h12v10h10v12H30v10H18V30H8V18h10z"
          {...shared}
        />
      );
    case "arrow":
      return (
        <path
          d="M8 24h18v-9l14 9-14 9v-9H8z"
          {...shared}
        />
      );
    default:
      return null;
  }
}

export function resolveShapeToken(token: string): ShapeType | null {
  switch (token.toLowerCase()) {
    case "circle":
      return "circle";
    case "square":
      return "square";
    case "triangle":
      return "triangle";
    case "diamond":
      return "diamond";
    case "star":
      return "star";
    case "cross":
      return "cross";
    case "hexagon":
      return "hexagon";
    case "arrow":
      return "arrow";
    default:
      return null;
  }
}

export function SymbolRenderer({
  shape,
  fill,
  size = 40,
  color = "#0d5f72",
  className,
  ariaLabel
}: SymbolRendererProps) {
  const patternBaseId = useId().replace(/:/g, "");
  const patternId = `${patternBaseId}-${shape}-${fill}`;
  const strokeColor = color;

  return (
    <svg
      role="img"
      aria-label={ariaLabel ?? shape}
      className={className}
      width={size}
      height={size}
      viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
      style={{ overflow: "visible" }}
    >
      <defs>
        <pattern id={`${patternId}-striped`} width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M-1 7l8-8M2 8l8-8M5 9l8-8" stroke={color} strokeWidth="1.4" />
        </pattern>
        <pattern id={`${patternId}-dotted`} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill={color} />
          <circle cx="4.5" cy="4.5" r="1" fill={color} />
        </pattern>
      </defs>

      {renderShape(shape, "transparent", strokeColor)}
      {fill === "solid" ? renderShape(shape, color, "none") : null}
      {fill === "striped"
        ? renderShape(shape, `url(#${patternId}-striped)`, "none")
        : null}
      {fill === "dotted"
        ? renderShape(shape, `url(#${patternId}-dotted)`, "none")
        : null}
    </svg>
  );
}
