import type {
  CubeCamera,
  CubeFaceName,
  CubeFaceVisual,
  CubeSceneDefinition
} from "@/domain/types/question.types";
import { SymbolRenderer, resolveShapeToken } from "./SymbolRenderer";

interface CubePreviewRendererProps {
  cube: CubeSceneDefinition;
  camera: CubeCamera;
  size?: number;
  compact?: boolean;
  ariaLabel?: string;
}

const VISIBLE_FACES: Array<{
  name: CubeFaceName;
  className: string;
  center: { x: number; y: number };
  fill: string;
}> = [
  {
    name: "top",
    className: "cube-face-top",
    center: { x: 80, y: 40 },
    fill: "#eef7f8"
  },
  {
    name: "front",
    className: "cube-face-front",
    center: { x: 50, y: 94 },
    fill: "#f9fdff"
  },
  {
    name: "right",
    className: "cube-face-right",
    center: { x: 110, y: 94 },
    fill: "#dceff2"
  }
];

function facePolygon(faceName: CubeFaceName) {
  switch (faceName) {
    case "top":
      return "80,14 140,44 80,74 20,44";
    case "front":
      return "20,44 80,74 80,144 20,114";
    case "right":
      return "80,74 140,44 140,114 80,144";
    default:
      return "";
  }
}

function faceSymbol(face: CubeFaceVisual | undefined, size: number) {
  if (!face) {
    return <span className="cube-face-fallback">—</span>;
  }

  const shape = resolveShapeToken(face.symbol);

  if (!shape) {
    return <span className="cube-face-token">{face.symbol}</span>;
  }

  return (
    <SymbolRenderer
      shape={shape}
      fill={face.fill}
      size={size}
      ariaLabel={face.symbol}
    />
  );
}

export function CubePreviewRenderer({
  cube,
  camera,
  size = 188,
  compact = false,
  ariaLabel = "Cubo declarativo"
}: CubePreviewRendererProps) {
  const symbolSize = compact ? 24 : 34;

  return (
    <div
      className={`cube-preview${compact ? " cube-preview-compact" : ""}`}
      role="img"
      aria-label={ariaLabel}
      style={{
        width: size,
        height: size,
        transform: `perspective(960px) rotateX(${camera.rotationX * 0.25}deg) rotateY(${camera.rotationY * 0.12}deg) rotateZ(${camera.rotationZ}deg)`
      }}
    >
      <svg
        className="cube-preview-svg"
        viewBox="0 0 160 160"
        width={size}
        height={size}
        aria-hidden="true"
      >
        {VISIBLE_FACES.map((face) => (
          <polygon
            key={face.name}
            className={`cube-face-polygon ${face.className}`}
            points={facePolygon(face.name)}
            fill={face.fill}
            stroke="#20566a"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        ))}
      </svg>

      {VISIBLE_FACES.map((face) => {
        const cubeFace = cube.faces[face.name];

        return (
          <div
            key={face.name}
            className={`cube-face-symbol-layer cube-face-symbol-${face.name}`}
            style={{
              left: `${face.center.x}px`,
              top: `${face.center.y}px`
            }}
          >
            {faceSymbol(cubeFace, symbolSize)}
          </div>
        );
      })}
    </div>
  );
}
