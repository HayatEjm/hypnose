/**
 * Types du domaine HypHyp.
 * Tout ce qui décrit une réponse au bilan, une offre ou une séance vit ici,
 * pour que le front, le moteur et l'API parlent exactement la même langue.
 */

export const THEME_IDS = ["stress", "sommeil", "tabac", "confiance", "poids", "phobie"] as const;
export type ThemeId = (typeof THEME_IDS)[number];

export type SecondaryGoal = ThemeId | "none";

export type Seniority = "lt6m" | "6m2y" | "gt2y";
export type ImpactBand = "low" | "mid" | "high";

export const PAST_APPROACHES = ["none", "therapy", "sport", "medication"] as const;
export type PastApproach = (typeof PAST_APPROACHES)[number];

export type Experience = "beginner" | "intermediate" | "advanced";

/** VAKOG simplifié : on ne garde que les trois canaux les plus parlants à l'écoute. */
export type SensoryChannel = "visual" | "auditory" | "kinesthetic";

/* Bilan tabac : posé seulement quand l'arrêt du tabac fait partie des objectifs. */
export type TabacProfile = "habitude" | "emotion" | "ambivalence" | "rechute";
export type CigarettesPerDay = "lt10" | "10to20" | "gt20";
export type TabacMoment = "rituels" | "emotions" | "social" | "continu";
export type TabacWorry = "stress" | "gestes" | "envie" | "rechute";
export type TabacAttempts = "jamais" | "une" | "plusieurs";
export type TabacMotive = "moi" | "sante" | "proches" | "demande";
export type TabacReadiness = "maintenant" | "bientot" | "hesite";

export interface TabacAnswers {
  perDay: CigarettesPerDay;
  moments: TabacMoment[];
  worry: TabacWorry;
  attempts: TabacAttempts;
  motive: TabacMotive;
  readiness: TabacReadiness;
}

/** Réponses complètes au bilan. Les identifiants Q1…Q8 sont ceux du cahier des charges. */
export interface AnamnesisAnswers {
  /** Q8 — posée en premier dans le parcours, voir README. */
  contraindication: boolean;
  /** Q1 */
  primaryGoal: ThemeId;
  /** Q2 */
  secondaryGoal: SecondaryGoal;
  /** Q3 */
  seniority: Seniority;
  /** Q4 */
  impact: ImpactBand;
  /** Q5 — informatif, n'influence pas le choix du pack. */
  pastApproaches: PastApproach[];
  /** Q6 */
  experience: Experience;
  /** Q7 — optionnel : null = "je ne sais pas". */
  sensoryChannel: SensoryChannel | null;
  /** Bilan tabac : présent si et seulement si « tabac » est l'un des deux objectifs. */
  tabac: TabacAnswers | null;
}

/** Réponses en cours de saisie : tout peut encore être vide. */
export type DraftAnswers = {
  [K in Exclude<keyof AnamnesisAnswers, "tabac">]?: AnamnesisAnswers[K];
} & { tabac?: Partial<TabacAnswers> };

export type OfferId = "essentiel" | "approfondi" | "combine" | "seance-unique";

export interface Offer {
  id: OfferId;
  name: string;
  /** Prix en centimes, pour éviter toute erreur d'arrondi côté paiement. */
  priceCents: number;
  weeks: number;
  pitch: string;
}

export type SessionKind = "intro" | "core" | "integration";

export interface Session {
  /** Position dans l'ordre d'écoute, à partir de 1. */
  order: number;
  kind: SessionKind;
  /** Étape du parcours (« Préparation », « Libération »…), affichée au-dessus du titre. */
  phase: string | null;
  title: string;
  theme: ThemeId | null;
  minutes: number;
  week: number;
  summary: string;
}

export type Recommendation =
  | { status: "blocked" }
  | {
      status: "recommended";
      offer: Offer;
      intensity: number;
      sessions: Session[];
      inductionNote: string;
      /** Profil tabac, si le bilan tabac a été posé. */
      tabacProfile: TabacProfile | null;
      answers: AnamnesisAnswers;
    };
