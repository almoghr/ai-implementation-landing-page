import { useMemo } from "react";

const WIDTH = 1200;
const HEIGHT = 800;
const R = 44; // hexagon radius
const COS30 = Math.sqrt(3) / 2;

// Small seeded PRNG so the pattern looks the same on every load.
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

type Point = [number, number];

function hexagon(cx: number, cy: number): Point[] {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i;
    return [cx + R * Math.cos(angle), cy + R * Math.sin(angle)];
  });
}

function toPoints(points: Point[]) {
  return points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
}

function buildPattern() {
  const random = createRandom(11);
  const hexes: { points: Point[]; accent: boolean }[] = [];
  const traces: { path: Point[]; ring: Point }[] = [];

  const cols = Math.ceil(WIDTH / (1.5 * R)) + 2;
  const rows = Math.ceil(HEIGHT / (2 * COS30 * R)) + 2;

  for (let c = -1; c < cols; c++) {
    for (let r = -1; r < rows; r++) {
      const cx = c * 1.5 * R;
      const cy = r * 2 * COS30 * R + (c % 2 !== 0 ? COS30 * R : 0);
      if (cx < -R || cx > WIDTH + R || cy < -R || cy > HEIGHT + R) continue;

      const points = hexagon(cx, cy);
      hexes.push({ points, accent: random() < 0.08 });

      // Some hexagons get a circuit trace leaving one corner, ending in a ring like the logo.
      if (random() < 0.18) {
        const corner = points[Math.floor(random() * 6)];
        const outward = Math.atan2(corner[1] - cy, corner[0] - cx);
        const length = R * (0.8 + random() * 0.5);
        const p1: Point = [corner[0] + Math.cos(outward) * length, corner[1] + Math.sin(outward) * length];
        const side = random() < 0.5 ? -1 : 1;
        const p2: Point = [p1[0] + side * length * 0.8, p1[1]];
        traces.push({ path: [corner, p1, p2], ring: p2 });
      }
    }
  }
  return { hexes, traces };
}

/** Decorative honeycomb with circuit traces, echoing the AI2Business symbol. Hidden from assistive tech. */
export function AiCircuitBackground() {
  const { hexes, traces } = useMemo(buildPattern, []);

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full text-lux-gold-deep dark:text-lux-gold [mask-image:radial-gradient(ellipse_75%_70%_at_50%_30%,#000_40%,transparent_100%)]"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2">
        {hexes.map((hex, index) => (
          <polygon key={index} points={toPoints(hex.points)} />
        ))}
      </g>

      <g fill="currentColor" opacity="0.06">
        {hexes
          .filter((hex) => hex.accent)
          .map((hex, index) => (
            <polygon key={index} points={toPoints(hex.points)} />
          ))}
      </g>

      <g fill="none" stroke="currentColor" strokeWidth="1.25" opacity="0.4">
        {traces.map((trace, index) => (
          <polyline key={index} points={toPoints(trace.path)} />
        ))}
      </g>

      <g fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5">
        {traces.map((trace, index) => (
          <circle key={index} cx={trace.ring[0]} cy={trace.ring[1]} r="4" />
        ))}
      </g>
    </svg>
  );
}
