import type { ThemeId } from "@/lib/types";

export interface Theme {
  id: ThemeId;
  /** Libellé court, utilisé dans les choix et les récapitulatifs. */
  label: string;
  /** Forme utilisée au milieu d'une phrase : « travailler sur … ». */
  inSentence: string;
  /** Une phrase pour l'accueil, écrite comme on la dirait. */
  blurb: string;
  /** Ce que les séances cherchent à installer, en une image. */
  intention: string;
}

export const THEMES: Record<ThemeId, Theme> = {
  stress: {
    id: "stress",
    label: "Stress et anxiété",
    inSentence: "le stress",
    blurb: "Quand le corps reste en alerte longtemps après que la journée est finie.",
    intention: "retrouver un endroit calme à l’intérieur, et savoir y revenir",
  },
  sommeil: {
    id: "sommeil",
    label: "Sommeil",
    inSentence: "le sommeil",
    blurb: "Les pensées qui tournent à 2 h du matin, les nuits qui ne reposent pas.",
    intention: "laisser le sommeil venir plutôt que d’aller le chercher",
  },
  tabac: {
    id: "tabac",
    label: "Arrêt du tabac",
    inSentence: "l’arrêt du tabac",
    blurb: "Vous avez décidé d’arrêter. Il reste à le faire avec un peu moins de lutte.",
    intention: "accompagner une décision déjà prise, geste après geste",
  },
  confiance: {
    id: "confiance",
    label: "Confiance en soi",
    inSentence: "la confiance en soi",
    blurb: "Prendre la parole, dire non, oser. Sans devenir quelqu’un d’autre.",
    intention: "redonner de la place à des ressources qui sont déjà là",
  },
  poids: {
    id: "poids",
    label: "Bien dans son corps",
    inSentence: "le fait d’être bien dans votre corps",
    blurb: "Manger pour se consoler, se regarder sans indulgence. Ici, pas de chiffre sur la balance : être bien dans son corps, quelle que soit sa corpulence.",
    intention: "vous sentir bien dans votre corps tel qu’il est, et retrouver une relation apaisée à la nourriture",
  },
  phobie: {
    id: "phobie",
    label: "Peurs et phobies",
    inSentence: "une peur précise",
    blurb: "L’avion, les araignées, le dentiste : une peur qui prend trop de place.",
    intention: "remettre de la distance entre la situation et la réaction",
  },
};

export const THEME_LIST: Theme[] = Object.values(THEMES);
