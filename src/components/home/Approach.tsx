import { Pebbles } from "@/components/decor/LineArt";
import { Reveal } from "@/components/decor/Reveal";

import { SectionHeading } from "./SectionHeading";

const PRINCIPLES = [
  {
    term: "Permissive",
    text: "Pas d’ordres, pas de « détendez-vous ». La voix propose, vous disposez. Si une image ne vous parle pas, vous en trouvez une autre, et c’est très bien comme ça.",
  },
  {
    term: "Sur mesure",
    text: "Milton Erickson partait de ce que la personne apporte : ses mots, ses habitudes, même ses résistances. Le bilan sert à ça, à partir de vous plutôt que d’un script générique.",
  },
  {
    term: "Indirecte",
    text: "Des histoires, des métaphores, des suggestions ouvertes. On parle à la partie de vous qui sait déjà comment changer, sans forcer la porte.",
  },
] as const;

export function Approach() {
  return (
    <section id="approche" className="bg-forest text-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 lg:gap-20">
          <div className="flex flex-col">
            <SectionHeading index="01" eyebrow="L’approche" tone="dark">
              Une hypnose qui <em className="text-sage-pale">accompagne</em> au lieu de diriger.
            </SectionHeading>
            <Reveal delay={120}>
              <p className="mt-6 max-w-sm leading-relaxed text-paper/75">
                Oubliez le pendule et le « dormez ». L’hypnose ericksonienne ressemble plutôt à ces moments où
                l’on se perd dans un livre : un état naturel, que vous connaissez déjà.
              </p>
            </Reveal>
            {/* Les galets se posent en bas de la colonne, alignés sur la fin de la liste. */}
            <Pebbles className="mt-12 hidden w-36 self-start text-sage-pale/70 md:mt-auto md:block lg:w-40" />
          </div>

          <dl className="divide-y divide-paper/15 border-y border-paper/15">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.term} delay={i * 120}>
                <div className="grid gap-2 py-8 sm:grid-cols-[9rem_1fr] sm:gap-8">
                  <dt className="font-serif text-2xl italic">{p.term}</dt>
                  <dd className="leading-relaxed text-paper/75">{p.text}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
