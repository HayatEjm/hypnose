import { CHANNEL_CHOICES, SENIORITY_CHOICES } from "@/data/questions";
import { THEMES } from "@/data/themes";
import type { AnamnesisAnswers, Offer } from "@/lib/types";

function headline(answers: AnamnesisAnswers): string {
  const primary = THEMES[answers.primaryGoal].inSentence;
  if (answers.secondaryGoal === "none") return `Un parcours pour ${primary}.`;
  return `D’abord ${primary}, ensuite ${THEMES[answers.secondaryGoal].inSentence}.`;
}

/** Un mot adapté à ce que la personne a déjà essayé (Q5). */
function pastApproachNote(answers: AnamnesisAnswers): string | null {
  const tried = answers.pastApproaches;
  if (tried.includes("medication")) {
    return "Vous avez mentionné un traitement : gardez-le tel quel. Les séances viennent à côté, jamais à la place, et c’est votre médecin qui décide d’éventuels ajustements.";
  }
  if (tried.includes("therapy")) {
    return "Si vous êtes suivi·e en ce moment, ces séances peuvent prolonger ce travail entre deux rendez-vous. N’hésitez pas à en parler à votre thérapeute.";
  }
  if (tried.includes("sport")) {
    return "Vous connaissez déjà la méditation ou le sport : vous avez une longueur d’avance. L’hypnose s’appuie sur la même capacité à porter son attention ailleurs.";
  }
  return null;
}

export function Summary({
  answers,
  offer,
  sessionCount,
}: {
  answers: AnamnesisAnswers;
  offer: Offer;
  sessionCount: number;
}) {
  const seniority = SENIORITY_CHOICES.find((c) => c.value === answers.seniority)?.label;
  const channel = CHANNEL_CHOICES.find((c) => c.value === answers.sensoryChannel);
  const note = pastApproachNote(answers);

  const recap: [string, string][] = [
    ["Objectif principal", THEMES[answers.primaryGoal].label],
    ["Second objectif", answers.secondaryGoal === "none" ? "Aucun, un seul à la fois" : THEMES[answers.secondaryGoal].label],
    ["Depuis", seniority ? seniority.toLowerCase() : "—"],
    ["Dominante sensorielle", channel ? channel.label : "Un peu de tout"],
  ];

  return (
    <section aria-labelledby="bilan-title">
      <p className="eyebrow">Votre bilan</p>
      <h1
        id="bilan-title"
        tabIndex={-1}
        className="mt-4 max-w-3xl text-balance font-serif text-4xl font-light leading-[1.08] tracking-tight outline-none sm:text-6xl"
      >
        {headline(answers)}
      </h1>
      <p className="mt-5 text-lg text-ink-soft">
        Nous vous proposons le <strong className="font-semibold text-ink">{offer.name}</strong> : {sessionCount}{" "}
        séances sur {offer.weeks} semaines.
      </p>

      <dl className="mt-10 grid grid-cols-2 border-y border-ink/10 md:grid-cols-4">
        {recap.map(([term, value], i) => (
          <div key={term} className={`py-5 pr-4 ${i % 2 === 1 ? "pl-4 md:pl-0" : ""} ${i > 0 ? "md:border-l md:border-ink/10 md:pl-5" : ""}`}>
            <dt className="text-xs uppercase tracking-[0.14em] text-ink-soft">{term}</dt>
            <dd className="mt-1.5 font-serif text-xl">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1fr] md:gap-14">
        <p className="leading-relaxed text-ink-soft">
          <span className="font-serif text-lg italic text-ink">Pourquoi {sessionCount} séances&nbsp;? </span>
          Le cerveau apprend par répétition. Une réaction installée depuis longtemps a creusé son chemin ; une nouvelle
          façon de réagir a besoin d’être parcourue plusieurs fois avant de devenir naturelle. C’est ce
          qu’on appelle la neuroplasticité, et c’est pour ça que les séances sont espacées d’une
          semaine : le temps que le travail se fasse, entre deux écoutes.
        </p>
        {note && <p className="border-l-2 border-sage pl-5 leading-relaxed text-ink-soft">{note}</p>}
      </div>
    </section>
  );
}
