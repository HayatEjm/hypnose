"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, () => window.matchMedia(REDUCED).matches, () => false);
}

/**
 * Un cercle qui respire (5 s / 5 s), calé sur l'onde du hero.
 * La personne peut l'arrêter. Il ne démarre pas tout seul si
 * `prefers-reduced-motion` est actif.
 */
export function BreatheWithUs() {
  const reducedMotion = usePrefersReducedMotion();
  // null tant que la personne n'a pas touché au bouton : on suit alors sa préférence système.
  const [userChoice, setUserChoice] = useState<boolean | null>(null);
  const running = userChoice ?? !reducedMotion;
  const [phase, setPhase] = useState<"in" | "out">("in");

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setPhase((p) => (p === "in" ? "out" : "in")), 5000);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <section aria-label="Exercice de respiration" className="bg-forest text-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 sm:px-8 md:grid-cols-[1fr_1fr] md:py-32">
        <div>
          <p className="eyebrow !text-sage-pale">Une minute, là, maintenant</p>
          <h2 className="mt-4 font-serif text-4xl font-light leading-tight sm:text-5xl">
            Avant de lire la suite, <em>respirez</em> avec le cercle.
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-paper/70">
            Il grandit pendant cinq secondes, se resserre pendant cinq autres. Pas besoin de bien faire : suivez-le de
            loin, et remarquez simplement ce qui change.
          </p>
          <button
            type="button"
            onClick={() => setUserChoice(!running)}
            className="link-quiet mt-8 text-sm text-paper/80"
          >
            {running ? "Arrêter le cercle" : "Relancer le cercle"}
          </button>
        </div>

        <div className="relative mx-auto grid aspect-square w-full max-w-sm place-items-center">
          <span className="absolute inset-0 rounded-full border border-paper/15" />
          <span
            className="absolute rounded-full bg-sage-pale transition-all ease-in-out"
            style={{
              inset: phase === "in" && running ? "4%" : "30%",
              transitionDuration: "5000ms",
              opacity: phase === "in" && running ? 0.28 : 0.14,
            }}
          />
          <span aria-live="polite" className="relative font-serif text-2xl italic">
            {running ? (phase === "in" ? "inspirez" : "expirez") : "en pause"}
          </span>
        </div>
      </div>
    </section>
  );
}
