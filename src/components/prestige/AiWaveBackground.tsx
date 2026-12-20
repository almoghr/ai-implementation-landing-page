import { useMemo } from "react";

// One seamless tile is 1200 units wide; the SVG holds two tiles and drifts by half.
const TILE = 1200;
const HEIGHT = 800;
const STEP = 12;
const WAVES = [
  { base: 170, amp: 44, amp2: 14, phase: 0.0, opacity: 0.35 },
  { base: 270, amp: 56, amp2: 18, phase: 1.1, opacity: 0.25 },
  { base: 370, amp: 40, amp2: 12, phase: 2.2, opacity: 0.3 },
  { base: 470, amp: 62, amp2: 16, phase: 3.3, opacity: 0.2 },
  { base: 570, amp: 36, amp2: 10, phase: 4.4, opacity: 0.25 },
  { base: 670, amp: 50, amp2: 14, phase: 5.5, opacity: 0.18 },
];

function wavePath(base: number, amp: number, amp2: number, phase: number) {
  const points: string[] = [];
  for (let x = 0; x <= TILE * 2; x += STEP) {
    const t = (2 * Math.PI * x) / TILE;
    const y = base + amp * Math.sin(t + phase) + amp2 * Math.sin(2 * t + phase * 1.7);
    points.push(`${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`);
  }
  return points.join(" ");
}

/** Slowly drifting gold waves in the hero. Purely decorative and hidden from assistive tech. */
export function AiWaveBackground() {
  const paths = useMemo(
    () => WAVES.map((w) => ({ d: wavePath(w.base, w.amp, w.amp2, w.phase), opacity: w.opacity })),
    [],
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_25%,#000_75%,transparent)]"
    >
      <svg
        focusable="false"
        viewBox={`0 0 ${TILE * 2} ${HEIGHT}`}
        preserveAspectRatio="none"
        className="absolute inset-y-0 left-0 h-full text-lux-gold-deep motion-safe:animate-[wave-drift_28s_linear_infinite] dark:text-lux-gold"
        style={{ width: "200%" }}
      >
        {paths.map((path, index) => (
          <path
            key={index}
            d={path.d}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            opacity={path.opacity}
          />
        ))}
      </svg>
    </div>
  );
}
