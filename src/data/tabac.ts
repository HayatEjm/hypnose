import type { Choice } from "@/data/questions";
import type { Phase } from "@/data/programs";
import type {
  CigarettesPerDay,
  TabacAttempts,
  TabacMoment,
  TabacMotive,
  TabacProfile,
  TabacReadiness,
  TabacWorry,
} from "@/lib/types";

/**
 * Bilan tabac. Chaque réponse peut donner des points à un ou plusieurs profils ;
 * le moteur additionne et garde le profil le plus marqué.
 * Les quatre audios sont les mêmes pour tout le monde : seul l'ordre change.
 */

type Points = Partial<Record<TabacProfile, number>>;
type ScoredChoice<V extends string> = Choice<V> & { points: Points };

export const PER_DAY_CHOICES: Choice<CigarettesPerDay>[] = [
  { value: "lt10", label: "Moins de 10" },
  { value: "10to20", label: "Entre 10 et 20" },
  { value: "gt20", label: "Plus de 20" },
];

export const MOMENT_CHOICES: ScoredChoice<TabacMoment>[] = [
  { value: "rituels", label: "Avec le café, après les repas, en voiture", points: { habitude: 1 } },
  { value: "emotions", label: "Quand je suis stressé·e, contrarié·e, ou que je m’ennuie", points: { emotion: 1 } },
  { value: "social", label: "En soirée, avec des amis", points: { habitude: 1 } },
  {
    value: "continu",
    label: "Toute la journée : dès que je ne fume pas, j’y pense",
    points: { habitude: 1, emotion: 1 },
  },
];

export const WORRY_CHOICES: ScoredChoice<TabacWorry>[] = [
  { value: "stress", label: "Gérer le stress sans cigarette", points: { emotion: 1 } },
  { value: "gestes", label: "Les gestes automatiques, la main qui cherche le paquet", points: { habitude: 1 } },
  { value: "envie", label: "Une partie de moi n’a pas vraiment envie d’arrêter", points: { ambivalence: 1 } },
  { value: "rechute", label: "Rechuter, comme les autres fois", points: { rechute: 1 } },
];

export const ATTEMPT_CHOICES: ScoredChoice<TabacAttempts>[] = [
  { value: "jamais", label: "Jamais", points: {} },
  { value: "une", label: "Une fois", points: {} },
  { value: "plusieurs", label: "Plusieurs fois, et j’ai repris", points: { rechute: 2 } },
];

export const MOTIVE_CHOICES: ScoredChoice<TabacMotive>[] = [
  { value: "moi", label: "Pour moi", points: {} },
  { value: "sante", label: "Pour ma santé", points: {} },
  { value: "proches", label: "Pour mes proches", points: {} },
  { value: "demande", label: "Quelqu’un me le demande", points: { ambivalence: 1 } },
];

export const READINESS_CHOICES: ScoredChoice<TabacReadiness>[] = [
  { value: "maintenant", label: "Je suis prêt·e, je veux arrêter maintenant", points: {} },
  { value: "bientot", label: "Dans les semaines qui viennent", points: {} },
  { value: "hesite", label: "J’hésite encore", points: { ambivalence: 1 } },
];

/** En cas d'égalité, le premier de cette liste l'emporte. */
export const PROFILE_PRIORITY: TabacProfile[] = ["rechute", "ambivalence", "emotion", "habitude"];

export interface TabacProfileInfo {
  label: string;
  /** Ce qu'on dit à la personne sur la page de résultats. */
  message: string;
  /** Les 2 audios du Pack Essentiel (et du Pack Combiné), dans l'ordre. */
  essential: [Phase, Phase];
  /** Les 4 audios du Pack Approfondi, dans l'ordre. */
  deep: [Phase, Phase, Phase, Phase];
}

/*
 * Rappel des audios (data/programs.ts) :
 *   preparation  = La croisée des chemins
 *   liberation   = La partie qui fumait
 *   ancrage      = L'ancre de liberté
 *   renforcement = Tenir dans la durée
 */
export const TABAC_PROFILES: Record<TabacProfile, TabacProfileInfo> = {
  habitude: {
    label: "La cigarette des habitudes",
    message:
      "Chez vous, la cigarette est collée à des moments précis : le café, la voiture, la fin du repas. On commence par la décision, puis on détache ces moments un par un.",
    essential: ["preparation", "ancrage"],
    deep: ["preparation", "ancrage", "liberation", "renforcement"],
  },
  emotion: {
    label: "La cigarette qui calme",
    message:
      "Chez vous, la cigarette sert surtout à faire retomber la pression. On commence par lui trouver un autre chemin vers le calme, avant de toucher au reste.",
    essential: ["liberation", "ancrage"],
    deep: ["liberation", "preparation", "ancrage", "renforcement"],
  },
  ambivalence: {
    label: "Une partie de vous hésite",
    message:
      "Une partie de vous veut arrêter, une autre n’est pas encore sûre. C’est normal. Plutôt que de la forcer, on commence par l’écouter, et la décision vient ensuite.",
    essential: ["liberation", "preparation"],
    deep: ["liberation", "preparation", "ancrage", "renforcement"],
  },
  rechute: {
    label: "Vous savez arrêter",
    message:
      "Vous avez déjà arrêté : vous savez le faire. Le défi, c’est de tenir. On prépare la suite dès le début, pour que cette fois la décision reste légère.",
    essential: ["preparation", "renforcement"],
    deep: ["preparation", "ancrage", "renforcement", "liberation"],
  },
};

export const HEAVY_SMOKER_NOTE =
  "Au-delà de 20 cigarettes par jour, parlez-en aussi à votre médecin ou à votre pharmacien : un substitut nicotinique peut accompagner les séances et rendre les premiers jours plus doux.";
