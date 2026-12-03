import type { Metadata } from "next";

import { BackHomeLink } from "@/components/ui/BackHomeLink";
import { WELLBEING_NOTICE } from "@/components/ui/WellbeingNotice";

export const metadata: Metadata = {
  title: "Informations importantes",
  description: "Ce qu’il faut savoir avant d’écouter les séances HypHyp.",
};

const SEE_A_PROFESSIONAL_FIRST = [
  "un trouble psychiatrique sévère non stabilisé (schizophrénie, psychose, trouble bipolaire en phase aiguë) ;",
  "un trouble du comportement alimentaire (anorexie, boulimie, crises d’hyperphagie) ;",
  "une épilepsie non équilibrée ;",
  "une période de crise : idées suicidaires, deuil très récent, choc traumatique en cours.",
];

const GOOD_TO_KNOW = [
  "Écoutez les séances assis·e ou allongé·e, au calme. Jamais en conduisant, ni en utilisant une machine.",
  "Si vous suivez un traitement, ne le modifiez pas sans en parler à votre médecin.",
  "Vous restez conscient·e et libre pendant toute la séance : vous pouvez l’arrêter à tout moment, simplement en ouvrant les yeux.",
];

export default function ImportantInfoPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-16 sm:px-8">
      <p className="eyebrow">À savoir</p>
      <h1 className="mt-4 font-serif text-4xl font-light sm:text-5xl">Informations importantes</h1>

      <div className="mt-10 space-y-10 leading-relaxed text-ink-soft [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-ink">
        <p className="text-lg text-ink">{WELLBEING_NOTICE}</p>

        <section>
          <h2>Quand se faire d’abord accompagner</h2>
          <p className="mt-3">
            L’auto-hypnose est une pratique douce, qui convient à la grande majorité des personnes. Dans certaines
            situations, il vaut mieux commencer par un professionnel de santé, qui pourra vous suivre de près :
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            {SEE_A_PROFESSIONAL_FIRST.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-4">Le bilan vous pose la question dès le début, pour vous orienter au mieux.</p>
        </section>

        <section>
          <h2>Bon à savoir</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            {GOOD_TO_KNOW.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Besoin d’aide maintenant ?</h2>
          <p className="mt-3">
            En cas de détresse, appelez le 3114 (prévention du suicide, 24 h/24, gratuit) ou le 15.
          </p>
        </section>
      </div>

      <BackHomeLink className="mt-14" />
    </article>
  );
}
