import type {
  Experience,
  ImpactBand,
  PastApproach,
  Seniority,
  SensoryChannel,
} from "@/lib/types";

/**
 * Libellés des questions du bilan. Les scores sont lus par le moteur de
 * règles, les textes par l'interface : les deux restent synchronisés ici.
 */

export interface Choice<V extends string> {
  value: V;
  label: string;
  hint?: string;
}

export const SENIORITY_CHOICES: (Choice<Seniority> & { score: number })[] = [
  { value: "lt6m", label: "Moins de 6 mois", score: 1 },
  { value: "6m2y", label: "Entre 6 mois et 2 ans", score: 2 },
  { value: "gt2y", label: "Plus de 2 ans", score: 3 },
];

export const IMPACT_CHOICES: (Choice<ImpactBand> & { score: number; range: string })[] = [
  { value: "low", label: "Ça me gêne de temps en temps", range: "1 à 4", score: 1 },
  { value: "mid", label: "J’y pense souvent, ça pèse", range: "5 à 7", score: 2 },
  { value: "high", label: "Ça organise une bonne partie de mes journées", range: "8 à 10", score: 3 },
];

export const PAST_APPROACH_CHOICES: Choice<PastApproach>[] = [
  { value: "none", label: "Rien pour l’instant" },
  { value: "therapy", label: "Un suivi avec un thérapeute" },
  { value: "sport", label: "Du sport, de la méditation, de la respiration" },
  { value: "medication", label: "Des médicaments ou des substituts" },
];

export const EXPERIENCE_CHOICES: Choice<Experience>[] = [
  {
    value: "beginner",
    label: "Jamais essayé",
    hint: "On ajoute une courte séance pour vous montrer comment ça se passe.",
  },
  { value: "intermediate", label: "Quelques fois", hint: "Une séance en cabinet, une appli, une vidéo." },
  { value: "advanced", label: "J’ai l’habitude", hint: "Vous savez déjà vous laisser porter." },
];

export const CHANNEL_CHOICES: Choice<SensoryChannel>[] = [
  { value: "visual", label: "Des images", hint: "un paysage, une lumière, des couleurs" },
  { value: "auditory", label: "Des sons", hint: "une voix, la pluie, un silence qui s’installe" },
  { value: "kinesthetic", label: "Des sensations", hint: "une chaleur, un poids qui s’allège" },
];
