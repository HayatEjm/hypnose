/**
 * Moteur de recommandation HypHyp.
 *
 * Fonctions pures, sans React ni accès réseau : on peut les appeler depuis
 * le navigateur, une route API ou un test unitaire et obtenir le même résultat.
 */
import { OFFERS } from "@/data/offers";
import { IMPACT_CHOICES, SENIORITY_CHOICES } from "@/data/questions";
import { THEMES } from "@/data/themes";
import type {
  AnamnesisAnswers,
  Offer,
  Recommendation,
  Session,
  SensoryChannel,
  ThemeId,
} from "@/lib/types";

/** Seuil inclusif sous lequel un protocole court suffit. */
export const ESSENTIAL_MAX_INTENSITY = 3;

export function seniorityScore(value: AnamnesisAnswers["seniority"]): number {
  return SENIORITY_CHOICES.find((c) => c.value === value)?.score ?? 0;
}

export function impactScore(value: AnamnesisAnswers["impact"]): number {
  return IMPACT_CHOICES.find((c) => c.value === value)?.score ?? 0;
}

/** Score_Intensité = Score(Q3) + Score(Q4), compris entre 2 et 6. */
export function intensityScore(answers: Pick<AnamnesisAnswers, "seniority" | "impact">): number {
  return seniorityScore(answers.seniority) + impactScore(answers.impact);
}

export function pickOffer(answers: AnamnesisAnswers): Offer {
  if (answers.secondaryGoal !== "none") return OFFERS.combine;
  if (intensityScore(answers) <= ESSENTIAL_MAX_INTENSITY) return OFFERS.essentiel;
  return OFFERS.approfondi;
}

export function recommend(answers: AnamnesisAnswers): Recommendation {
  if (answers.contraindication) return { status: "blocked" };

  const offer = pickOffer(answers);
  return {
    status: "recommended",
    offer,
    intensity: intensityScore(answers),
    sessions: buildRoadmap(offer, answers),
    inductionNote: inductionNote(answers.sensoryChannel),
    answers,
  };
}

export interface AlternativeOffer {
  offer: Offer;
  sessionCount: number;
}

/**
 * Les autres protocoles que la personne peut acheter à la place de celui
 * recommandé. Le Pack Combiné n'est proposé que si un second objectif existe.
 */
export function alternativeOffers(answers: AnamnesisAnswers, recommended: Offer): AlternativeOffer[] {
  const candidates: Offer[] = [OFFERS.essentiel, OFFERS.approfondi];
  if (answers.secondaryGoal !== "none") candidates.push(OFFERS.combine);
  return candidates
    .filter((offer) => offer.id !== recommended.id)
    .map((offer) => ({ offer, sessionCount: buildRoadmap(offer, answers).length }));
}

/* -------------------------------------------------------------------------- */
/*  Feuille de route                                                           */
/* -------------------------------------------------------------------------- */

type SessionDraft = Omit<Session, "order">;

function core(theme: ThemeId, phase: string, summary: string, minutes: number, week: number): SessionDraft {
  return { kind: "core", theme, title: `${phase} · ${THEMES[theme].label}`, summary, minutes, week };
}

const INTRO_SESSION: SessionDraft = {
  kind: "intro",
  theme: null,
  title: "Découvrir l’auto-hypnose",
  summary:
    "Vingt minutes pour comprendre ce que vous allez vivre : comment on entre en transe légère, comment on en revient, et pourquoi il n’y a rien à réussir.",
  minutes: 20,
  week: 1,
};

function essentialRoadmap(theme: ThemeId): SessionDraft[] {
  const { intention } = THEMES[theme];
  return [
    core(theme, "Premier apaisement", `Une première séance pour ${intention}.`, 25, 1),
    core(theme, "Ancrage", "On installe un signal simple que vous pourrez retrouver seul·e, au quotidien.", 25, 2),
  ];
}

function deepRoadmap(theme: ThemeId): SessionDraft[] {
  return [
    core(theme, "Préparation", "Faire connaissance avec votre état de calme et le rendre familier.", 22, 1),
    core(theme, "Libération", "Desserrer ce qui retient, à votre rythme, sans forcer.", 28, 2),
    core(theme, "Ancrage", "Associer ce nouvel état à des situations concrètes de votre vie.", 25, 3),
    core(theme, "Renforcement", "Consolider, pour que ça tienne quand la séance est finie.", 25, 4),
  ];
}

function combinedRoadmap(primary: ThemeId, secondary: ThemeId): SessionDraft[] {
  return [
    core(primary, "Préparation et libération", `Une première étape pour ${THEMES[primary].intention}.`, 28, 1),
    core(primary, "Ancrage", "Installer un repère que vous pourrez retrouver seul·e.", 25, 2),
    core(secondary, "Préparation et libération", `On passe au second objectif : ${THEMES[secondary].intention}.`, 28, 3),
    core(secondary, "Ancrage", "Le même travail d’ancrage, appliqué à ce second objectif.", 25, 4),
    {
      kind: "integration",
      theme: null,
      title: "Intégration",
      summary:
        "Les deux objectifs se rejoignent. Cette séance arrive après une semaine de réécoute libre, pour laisser le temps au travail de se faire.",
      minutes: 30,
      week: 6,
    },
  ];
}

export function buildRoadmap(offer: Offer, answers: AnamnesisAnswers): Session[] {
  let drafts: SessionDraft[];
  switch (offer.id) {
    case "combine":
      // pickOffer garantit secondaryGoal !== "none" pour cette offre.
      drafts = combinedRoadmap(answers.primaryGoal, answers.secondaryGoal as ThemeId);
      break;
    case "essentiel":
      drafts = essentialRoadmap(answers.primaryGoal);
      break;
    default:
      drafts = deepRoadmap(answers.primaryGoal);
  }

  if (answers.experience === "beginner") drafts = [INTRO_SESSION, ...drafts];

  return drafts.map((draft, index) => ({ ...draft, order: index + 1 }));
}

/* -------------------------------------------------------------------------- */
/*  Canal sensoriel (VAKOG)                                                    */
/* -------------------------------------------------------------------------- */

/**
 * Les séances sont enregistrées en une seule version qui mêle images, sons et
 * sensations. Q7 sert à dire à la personne sur quoi poser son attention.
 */
const INDUCTION_NOTES: Record<SensoryChannel | "mixed", string> = {
  visual:
    "Chaque séance mêle images, sons et sensations. Vous qui pensez d’abord en images, laissez-vous porter surtout par les paysages et les couleurs : le reste suivra.",
  auditory:
    "Chaque séance mêle images, sons et sensations. Vous qui êtes sensible aux sons, laissez la voix, la pluie et les silences vous guider : le reste suivra.",
  kinesthetic:
    "Chaque séance mêle images, sons et sensations. Vous qui ressentez d’abord dans le corps, suivez la chaleur et le poids qui se dépose : le reste suivra.",
  mixed:
    "Chaque séance mêle images, sons et sensations. Votre attention gardera naturellement ce qui lui parle, sans que vous ayez à choisir.",
};

export function inductionNote(channel: SensoryChannel | null): string {
  return INDUCTION_NOTES[channel ?? "mixed"];
}

/* -------------------------------------------------------------------------- */
/*  Validation                                                                 */
/* -------------------------------------------------------------------------- */

/** Vérifie qu'un brouillon est complet ; renvoie les réponses typées ou null. */
export function finalizeAnswers(draft: Partial<AnamnesisAnswers>): AnamnesisAnswers | null {
  const { contraindication, primaryGoal, secondaryGoal, seniority, impact, pastApproaches, experience } = draft;
  if (contraindication === undefined || !primaryGoal || !secondaryGoal || !seniority || !impact || !experience) {
    return null;
  }
  if (secondaryGoal === primaryGoal) return null;
  return {
    contraindication,
    primaryGoal,
    secondaryGoal,
    seniority,
    impact,
    pastApproaches: pastApproaches ?? [],
    experience,
    sensoryChannel: draft.sensoryChannel ?? null,
  };
}
