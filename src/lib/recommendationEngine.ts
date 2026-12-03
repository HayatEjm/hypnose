/**
 * Moteur de recommandation HypHyp.
 *
 * Fonctions pures, sans React ni accès réseau : on peut les appeler depuis
 * le navigateur, une route API ou un test unitaire et obtenir le même résultat.
 */
import { OFFERS } from "@/data/offers";
import { IMPACT_CHOICES, SENIORITY_CHOICES } from "@/data/questions";
import { PHASES, PHASE_LABEL, PROGRAMS, type Phase } from "@/data/programs";
import {
  ATTEMPT_CHOICES,
  MOMENT_CHOICES,
  MOTIVE_CHOICES,
  PROFILE_PRIORITY,
  READINESS_CHOICES,
  TABAC_PROFILES,
  WORRY_CHOICES,
} from "@/data/tabac";
import type {
  AnamnesisAnswers,
  DraftAnswers,
  Offer,
  Recommendation,
  Session,
  SensoryChannel,
  TabacAnswers,
  TabacProfile,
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
    tabacProfile: answers.tabac ? tabacProfile(answers.tabac) : null,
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

function core(theme: ThemeId, phase: Phase, week: number, showPhase = true): SessionDraft {
  const { title, summary, minutes } = PROGRAMS[theme].deep[phase];
  return { kind: "core", theme, phase: showPhase ? PHASE_LABEL[phase] : null, title, summary, minutes, week };
}

/** Les séances d'un objectif dans l'ordre d'écoute ; pour le tabac, l'ordre dépend du profil. */
function phasesFor(theme: ThemeId, length: "essential" | "deep", answers: AnamnesisAnswers): Phase[] {
  if (theme === "tabac" && answers.tabac) return TABAC_PROFILES[tabacProfile(answers.tabac)][length];
  return length === "deep" ? PHASES : PROGRAMS[theme].essential;
}

/** Sessions d'un objectif. L'étape n'est affichée que si l'ordre est l'ordre classique. */
function sessionsFor(theme: ThemeId, length: "essential" | "deep", answers: AnamnesisAnswers, firstWeek: number) {
  const reordered = theme === "tabac" && answers.tabac !== null;
  return phasesFor(theme, length, answers).map((phase, i) => core(theme, phase, firstWeek + i, !reordered));
}

const INTRO_SESSION: SessionDraft = {
  kind: "intro",
  theme: null,
  phase: null,
  title: "Découvrir l’auto-hypnose",
  summary:
    "Vingt minutes pour comprendre ce que vous allez vivre : comment on entre en transe légère, comment on en revient, et pourquoi il n’y a rien à réussir.",
  minutes: 20,
  week: 1,
};

function combinedRoadmap(primary: ThemeId, secondary: ThemeId, answers: AnamnesisAnswers): SessionDraft[] {
  return [
    ...sessionsFor(primary, "essential", answers, 1),
    ...sessionsFor(secondary, "essential", answers, 3),
    {
      kind: "integration",
      theme: null,
      phase: null,
      title: "Intégration",
      summary:
        "Les deux objectifs se rejoignent. Cette séance arrive après une semaine de réécoute libre, pour laisser le temps au travail de se faire.",
      minutes: 30,
      week: 6,
    },
  ];
}

/** La séance vendue seule pour un objectif : la première du parcours tabac, la séance clé ailleurs. */
export function singleSession(answers: AnamnesisAnswers): Session {
  const theme = answers.primaryGoal;
  const phase = theme === "tabac" ? phasesFor(theme, "deep", answers)[0] : PROGRAMS[theme].single;
  return { ...core(theme, phase, 1), order: 1 };
}

/* -------------------------------------------------------------------------- */
/*  Profil tabac                                                               */
/* -------------------------------------------------------------------------- */

export function tabacScores(tabac: TabacAnswers): Record<TabacProfile, number> {
  const scores: Record<TabacProfile, number> = { habitude: 0, emotion: 0, ambivalence: 0, rechute: 0 };
  const picked = [
    ...MOMENT_CHOICES.filter((c) => tabac.moments.includes(c.value)),
    WORRY_CHOICES.find((c) => c.value === tabac.worry),
    ATTEMPT_CHOICES.find((c) => c.value === tabac.attempts),
    MOTIVE_CHOICES.find((c) => c.value === tabac.motive),
    READINESS_CHOICES.find((c) => c.value === tabac.readiness),
  ];
  for (const choice of picked) {
    for (const [profile, points] of Object.entries(choice?.points ?? {})) {
      scores[profile as TabacProfile] += points ?? 0;
    }
  }
  return scores;
}

/** Le profil le plus marqué ; en cas d'égalité, PROFILE_PRIORITY tranche. */
export function tabacProfile(tabac: TabacAnswers): TabacProfile {
  const scores = tabacScores(tabac);
  return PROFILE_PRIORITY.reduce((best, p) => (scores[p] > scores[best] ? p : best), PROFILE_PRIORITY[0]);
}

export function needsTabacBilan(draft: { primaryGoal?: ThemeId; secondaryGoal?: ThemeId | "none" }): boolean {
  return draft.primaryGoal === "tabac" || draft.secondaryGoal === "tabac";
}

export function buildRoadmap(offer: Offer, answers: AnamnesisAnswers): Session[] {
  let drafts: SessionDraft[];
  switch (offer.id) {
    case "combine":
      // pickOffer garantit secondaryGoal !== "none" pour cette offre.
      drafts = combinedRoadmap(answers.primaryGoal, answers.secondaryGoal as ThemeId, answers);
      break;
    case "essentiel":
      drafts = sessionsFor(answers.primaryGoal, "essential", answers, 1);
      break;
    default:
      drafts = sessionsFor(answers.primaryGoal, "deep", answers, 1);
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
export function finalizeAnswers(draft: DraftAnswers): AnamnesisAnswers | null {
  const { contraindication, primaryGoal, secondaryGoal, seniority, impact, pastApproaches, experience } = draft;
  if (contraindication === undefined || !primaryGoal || !secondaryGoal || !seniority || !impact || !experience) {
    return null;
  }
  if (secondaryGoal === primaryGoal) return null;
  let tabac: TabacAnswers | null = null;
  if (needsTabacBilan(draft)) {
    tabac = completeTabac(draft.tabac);
    if (!tabac) return null;
  }
  return {
    contraindication,
    primaryGoal,
    secondaryGoal,
    seniority,
    impact,
    pastApproaches: pastApproaches ?? [],
    experience,
    sensoryChannel: draft.sensoryChannel ?? null,
    tabac,
  };
}

export function completeTabac(t: Partial<TabacAnswers> | undefined): TabacAnswers | null {
  if (!t?.perDay || !t.moments?.length || !t.worry || !t.attempts || !t.motive || !t.readiness) return null;
  return { perDay: t.perDay, moments: t.moments, worry: t.worry, attempts: t.attempts, motive: t.motive, readiness: t.readiness };
}
