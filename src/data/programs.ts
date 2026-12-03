import type { ThemeId } from "@/lib/types";

/**
 * Les séances réelles de chaque objectif, d'après les protocoles de Said.
 *
 * Chaque audio = induction commune + travail propre à la séance + retour commun
 * (retour « sommeil » pour les séances du soir). Les textes des protocoles
 * restent hors du dépôt : on ne garde ici que le titre et une phrase d'accroche.
 */

export type Phase = "preparation" | "liberation" | "ancrage" | "renforcement";

export const PHASE_LABEL: Record<Phase, string> = {
  preparation: "Préparation",
  liberation: "Libération",
  ancrage: "Ancrage",
  renforcement: "Renforcement",
};

export interface ProgramSession {
  title: string;
  summary: string;
  minutes: number;
}

export interface Program {
  /** Le Pack Approfondi, dans l'ordre d'écoute. */
  deep: Record<Phase, ProgramSession>;
  /** Les deux phases reprises dans le Pack Essentiel et le Pack Combiné. */
  essential: [Phase, Phase];
  /** La séance vendue seule. */
  single: Phase;
}

const cascade: ProgramSession = {
  title: "La cascade de bien-être",
  summary: "Un lieu calme, une eau claire qui emporte les tensions. La séance pour apprendre à vous poser.",
  minutes: 22,
};

export const PROGRAMS: Record<ThemeId, Program> = {
  stress: {
    deep: {
      preparation: cascade,
      liberation: {
        title: "La barque aux angoisses",
        summary: "Déposer ce qui vous inquiète dans une barque, et la regarder s’éloigner.",
        minutes: 25,
      },
      ancrage: {
        title: "La couleur apaisante",
        summary: "Retrouver une couleur qui vous calme, et l’emporter avec vous dans les moments tendus.",
        minutes: 25,
      },
      renforcement: {
        title: "Le coffre enfoui",
        summary: "Ranger ce qui appartient au passé, pour laisser plus de place à aujourd’hui.",
        minutes: 25,
      },
    },
    essential: ["liberation", "ancrage"],
    single: "liberation",
  },

  confiance: {
    deep: {
      preparation: cascade,
      liberation: {
        title: "Le nettoyage respiratoire",
        summary: "Chaque respiration transforme peu à peu ce qui vous freinait.",
        minutes: 25,
      },
      ancrage: {
        title: "La pierre de confiance",
        summary: "Une pierre à garder en poche, chargée de vos réussites passées.",
        minutes: 25,
      },
      renforcement: {
        title: "La modélisation",
        summary: "Choisir une capacité que vous voulez développer, et laisser l’inconscient s’en inspirer.",
        minutes: 28,
      },
    },
    essential: ["liberation", "ancrage"],
    single: "liberation",
  },

  tabac: {
    deep: {
      preparation: {
        title: "La croisée des chemins",
        summary: "Regarder les deux routes possibles, et sentir laquelle vous appelle vraiment.",
        minutes: 25,
      },
      liberation: {
        title: "La partie qui fumait",
        summary: "Comprendre ce que la cigarette vous apportait, et lui trouver un autre chemin.",
        minutes: 25,
      },
      ancrage: {
        title: "L’ancre de liberté",
        summary: "Un geste simple, associé à votre meilleur souvenir, pour traverser les envies.",
        minutes: 25,
      },
      renforcement: {
        title: "Tenir dans la durée",
        summary: "Consolider les semaines qui suivent, pour que la décision reste légère.",
        minutes: 22,
      },
    },
    essential: ["preparation", "ancrage"],
    single: "preparation",
  },

  poids: {
    deep: {
      preparation: cascade,
      liberation: {
        title: "La montgolfière",
        summary: "Laisser partir ce qui pèse à l’intérieur, et regarder votre corps avec plus de douceur.",
        minutes: 25,
      },
      ancrage: {
        title: "La jauge",
        summary: "Réapprendre à écouter votre corps : la vraie faim, et le moment où l’on est rassasié.",
        minutes: 22,
      },
      renforcement: {
        title: "Les envies qui passent",
        summary: "Une envie de grignoter est un signal. Écouter ce qu’elle demande, puis la laisser passer.",
        minutes: 22,
      },
    },
    essential: ["liberation", "ancrage"],
    single: "liberation",
  },

  sommeil: {
    deep: {
      preparation: {
        ...cascade,
        summary: "Un lieu calme, une eau claire qui emporte les tensions de la journée, puis on glisse vers le sommeil.",
      },
      liberation: {
        title: "La barque de nuit",
        summary: "Allongé·e dans une barque, vous laissez les pensées sur la rive. À écouter au lit.",
        minutes: 20,
      },
      ancrage: {
        title: "Réveil nocturne",
        summary: "Une version courte, pour retrouver le sommeil quand on se réveille au milieu de la nuit.",
        minutes: 8,
      },
      renforcement: {
        title: "Le coffre de la nuit",
        summary: "Ranger les pensées qui tournent avant de dormir, et les laisser là jusqu’au matin.",
        minutes: 22,
      },
    },
    essential: ["liberation", "ancrage"],
    single: "liberation",
  },

  phobie: {
    deep: {
      preparation: {
        title: "La couleur apaisante",
        summary: "Installer un calme que vous pourrez retrouver d’un geste, avant de regarder la peur en face.",
        minutes: 25,
      },
      liberation: {
        title: "La salle de projection",
        summary: "Revoir la situation de loin, depuis la cabine du projectionniste, jusqu’à ce qu’elle perde de sa force.",
        minutes: 25,
      },
      ancrage: {
        title: "Un pas plus près",
        summary: "On reprend la salle de projection et on avance d’une étape, à votre rythme.",
        minutes: 25,
      },
      renforcement: {
        title: "La pierre de confiance",
        summary: "Se voir, dans quelques semaines, faire face calmement à cette situation.",
        minutes: 25,
      },
    },
    essential: ["preparation", "liberation"],
    single: "liberation",
  },
};

export const PHASES: Phase[] = ["preparation", "liberation", "ancrage", "renforcement"];
