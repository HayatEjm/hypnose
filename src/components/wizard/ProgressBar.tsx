export function ProgressBar({ steps, current }: { steps: readonly string[]; current: number }) {
  return (
    <div>
      <p className="flex items-baseline justify-between text-sm text-ink-soft">
        <span>
          Étape <span className="font-medium text-ink">{current + 1}</span> sur {steps.length}
        </span>
        <span className="font-serif italic">{steps[current]}</span>
      </p>
      <ol
        className="mt-3 grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
        aria-label="Progression du bilan"
      >
        {steps.map((label, i) => (
          <li key={label} aria-current={i === current ? "step" : undefined}>
            <span className="sr-only">
              {label} {i < current ? "(terminée)" : i === current ? "(en cours)" : ""}
            </span>
            <span
              aria-hidden
              className={`block h-[3px] rounded-full transition-colors duration-500 ${
                i <= current ? "bg-sage" : "bg-ink/10"
              }`}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}
