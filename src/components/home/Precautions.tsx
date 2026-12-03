import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

import { SectionHeading } from "./SectionHeading";

const NOT_FOR = [
  "Un trouble psychiatrique sévère non stabilisé : schizophrénie, psychose, trouble bipolaire en phase aiguë.",
  "Un trouble du comportement alimentaire : anorexie, boulimie, crises d’hyperphagie.",
  "Une épilepsie non équilibrée.",
  "Une situation de crise : idées suicidaires, deuil très récent, choc traumatique en cours.",
];

const ALWAYS = [
  "Jamais en conduisant, ni en utilisant une machine.",
  "Ne modifiez aucun traitement sans en parler à votre médecin.",
  "Les séances accompagnent, elles ne soignent pas : c’est une pratique de bien-être.",
];

export function Precautions() {
  return (
    <section id="precautions" className="shell section-y">
      <SectionHeading index="04" eyebrow="Précautions">
        Ce que l’hypnose n’est pas.
      </SectionHeading>

      <div className="mt-10 grid gap-12 md:mt-12 md:grid-cols-2 md:gap-16 lg:gap-20">
        <div>
          <h3 className="font-serif text-2xl">Ces séances ne sont pas pour vous si vous vivez…</h3>
          <ul className="mt-6 space-y-4">
            {NOT_FOR.map((item) => (
              <li key={item} className="flex gap-4 leading-relaxed text-ink-soft">
                <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-ink/40" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-ink-soft">
            Dans ces cas-là, un professionnel de santé saura mieux vous accompagner. Le bilan vous pose la question
            dès le début, pour ne pas vous faire perdre de temps.
          </p>
        </div>

        <div>
          <h3 className="font-serif text-2xl">Et pour tout le monde</h3>
          <ul className="mt-6 space-y-4">
            {ALWAYS.map((item) => (
              <li key={item} className="flex gap-4 leading-relaxed text-ink-soft">
                <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-sage" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-ink/15 pt-10 sm:flex-row sm:items-center">
        <p className="max-w-lg font-serif text-2xl leading-snug">
          Prêt·e à voir ce qui vous conviendrait&nbsp;? Le bilan ne vous engage à rien.
        </p>
        <ButtonLink href="/bilan" className="shrink-0">
          Faire mon bilan <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
        </ButtonLink>
      </div>
    </section>
  );
}
