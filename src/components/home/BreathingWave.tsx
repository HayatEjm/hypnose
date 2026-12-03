/**
 * Onde respiratoire du hero.
 *
 * Trois sinusoïdes tracées au trait fin, pas de dégradé ni de flou.
 * - Un groupe monte et redescend sur 10 s (5 s inspiration, 5 s expiration).
 * - Le tracé glisse lentement vers la gauche pour que l'onde vive.
 * Avec `prefers-reduced-motion`, tout reste immobile (classes `motion-safe:`).
 */

const WIDTH = 2880; // deux fois la largeur du viewBox : on fait glisser de 50 %
const PERIOD = 720; // divise WIDTH / 2, pour que la boucle soit invisible

function sinePath(amplitude: number, baseline: number, phase: number): string {
  const step = 12;
  const points: string[] = [];
  for (let x = 0; x <= WIDTH; x += step) {
    const y = baseline + amplitude * Math.sin(((x + phase) / PERIOD) * Math.PI * 2);
    points.push(`${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`);
  }
  return points.join(" ");
}

const LINES = [
  { amplitude: 46, phase: 0, width: 1.6, opacity: 0.55, color: "var(--color-sage)" },
  { amplitude: 34, phase: 140, width: 1.1, opacity: 0.35, color: "var(--color-moss)" },
  { amplitude: 58, phase: 300, width: 0.8, opacity: 0.22, color: "var(--color-ink)" },
] as const;

export function BreathingWave() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <svg
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[7%] h-[18%] w-full overflow-visible sm:bottom-[8%] sm:h-[38%]"
      >
        <g className="origin-center motion-safe:animate-breathe [transform-box:fill-box]">
          <g className="motion-safe:animate-drift">
            {LINES.map((line) => (
              <path
                key={line.phase}
                d={sinePath(line.amplitude, 200, line.phase)}
                fill="none"
                stroke={line.color}
                strokeOpacity={line.opacity}
                strokeWidth={line.width}
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
              />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
