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
    <section id="approche" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-20">
        <div className="md:sticky md:top-28 md:self-start">
          <SectionHeading index="01" eyebrow="L’approche">
            Une hypnose qui <em className="text-sage">accompagne</em> au lieu de diriger.
          </SectionHeading>
          <p className="mt-6 max-w-sm leading-relaxed text-ink-soft">
            Oubliez le pendule et le « dormez ». L’hypnose ericksonienne ressemble plutôt à ces moments où
            l’on se perd dans un livre : un état naturel, que vous connaissez déjà.
          </p>
        </div>

        <dl className="divide-y divide-ink/10 border-y border-ink/10">
          {PRINCIPLES.map((p) => (
            <div key={p.term} className="grid gap-2 py-8 sm:grid-cols-[9rem_1fr] sm:gap-8">
              <dt className="font-serif text-2xl italic text-ink">{p.term}</dt>
              <dd className="leading-relaxed text-ink-soft">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
