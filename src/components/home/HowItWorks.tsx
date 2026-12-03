import { Reveal } from "@/components/decor/Reveal";

import { SectionHeading } from "./SectionHeading";

const STEPS = [
  {
    when: "Aujourd’hui, 3 minutes",
    title: "Le bilan",
    text: "Huit questions sur ce que vous vivez, depuis quand, et comment vous aimez être guidé·e. Rien n’est enregistré tant que vous n’achetez pas.",
  },
  {
    when: "Juste après",
    title: "Votre feuille de route",
    text: "On vous propose un parcours, séance par séance, dans l’ordre où les écouter. Vous voyez tout avant de payer, et vous pouvez commencer par une seule séance.",
  },
  {
    when: "Une fois par semaine, environ",
    title: "L’écoute",
    text: "20 à 30 minutes, allongé·e ou bien assis·e, avec un casque si possible. Les fichiers restent à vous : réécoutez autant que vous voulez, c’est même conseillé.",
  },
] as const;

export function HowItWorks() {
  return (
    <section id="deroulement" className="bg-sand">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <SectionHeading index="03" eyebrow="Comment ça marche">
          Trois temps, <em className="text-sage">aucun</em> rendez-vous.
        </SectionHeading>

        <ol className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          {/* Fil horizontal qui relie les étapes sur grand écran. */}
          <span aria-hidden className="absolute left-0 right-0 top-[0.4rem] hidden h-px bg-ink/15 md:block" />
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative pl-8 md:pl-0 md:pt-10">
              <span
                aria-hidden
                className="absolute left-0 top-1.5 size-3 rounded-full border-2 border-sage bg-sand md:top-0"
              />
              <Reveal delay={i * 150}>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-soft">{step.when}</p>
              <h3 className="mt-3 font-serif text-3xl">
                <span className="mr-2 italic text-sage">{i + 1}.</span>
                {step.title}
              </h3>
              <p className="mt-4 max-w-sm leading-relaxed text-ink-soft">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <p className="mt-16 max-w-2xl border-l-2 border-sage pl-5 font-serif text-xl italic leading-relaxed text-ink">
          Pourquoi plusieurs séances ? Parce qu’un chemin se trace en repassant au même endroit. Chaque écoute
          renforce un peu plus la nouvelle réponse, jusqu’à ce qu’elle devienne la plus simple.
        </p>
      </div>
    </section>
  );
}
