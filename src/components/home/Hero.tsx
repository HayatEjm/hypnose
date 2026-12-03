import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

import { BreathingWave } from "./BreathingWave";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-var(--header-h))] items-center justify-center overflow-hidden px-5">
      {/* Disque sable, comme un soleil bas, qui respire au rythme de l'onde. */}
      <span
        aria-hidden
        className="absolute left-1/2 top-[44%] -z-10 size-[min(82vw,560px)] rounded-full bg-sand [transform:translate(-50%,-50%)] motion-safe:animate-sun"
      />
      <BreathingWave />

      <div className="relative z-10 mx-auto max-w-3xl pb-24 text-center sm:pb-28">
        <p className="eyebrow">Auto-hypnose ericksonienne · séances audio</p>

        <h1 className="mt-6 text-balance font-serif text-[2.75rem] font-light leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
          Vous n’avez <em className="font-normal text-sage">rien</em> à réussir.
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft">
          Des séances d’hypnose à écouter chez vous, choisies d’après ce que vous vivez en ce moment.
          Vous vous installez, vous écoutez, et votre attention fait le reste.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
          <ButtonLink href="/bilan" className="px-7 py-3 text-base">
            Faire mon bilan <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
          </ButtonLink>
          <a href="#deroulement" className="link-quiet text-[0.95rem] text-ink-soft">
            Voir comment ça se passe
          </a>
        </div>

        <p className="mt-6 text-sm text-ink-soft/80">8 questions, environ 3 minutes, sans créer de compte.</p>
      </div>

      {/* Repère respiratoire, calé sur l'animation de l'onde. */}
      <p
        aria-hidden
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 font-serif text-sm italic text-sage/80 motion-safe:block"
      >
        <span className="absolute left-1/2 -translate-x-1/2 animate-breathe-in">inspirez</span>
        <span className="absolute left-1/2 -translate-x-1/2 animate-breathe-out">expirez</span>
      </p>
    </section>
  );
}
