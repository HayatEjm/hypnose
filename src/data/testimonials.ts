import type { ThemeId } from "@/lib/types";

export interface Testimonial {
  theme: ThemeId;
  author: string;
  context: string;
  quote: string;
}

/**
 * ⚠️ TEXTES D'EXEMPLE — à remplacer par de vrais avis avant la mise en ligne.
 * Publier des avis inventés est une pratique commerciale trompeuse
 * (art. L121-4 du Code de la consommation). Tant que ce drapeau vaut `true`,
 * l'interface affiche une mention « exemples ».
 */
export const TESTIMONIALS_ARE_PLACEHOLDERS = true;

export const TESTIMONIALS: Testimonial[] = [
  // Stress
  {
    theme: "stress",
    author: "Claire",
    context: "cadre, 41 ans",
    quote:
      "Je l’écoute dans le train du retour. Je ne sais pas trop ce qui se passe pendant, mais j’arrive chez moi sans la boule au ventre.",
  },
  {
    theme: "stress",
    author: "Mehdi",
    context: "infirmier de nuit",
    quote: "La voix ne m’ordonne jamais rien. C’est la première fois qu’un truc de relaxation ne m’agace pas.",
  },
  {
    theme: "stress",
    author: "Anne",
    context: "54 ans",
    quote: "Au bout de la troisième écoute, j’ai remarqué que je respirais autrement en réunion. Sans y penser.",
  },
  // Sommeil
  {
    theme: "sommeil",
    author: "Julien",
    context: "jeune papa",
    quote: "Je ne suis jamais arrivé à la fin de la séance 2. Je prends ça comme un bon signe.",
  },
  {
    theme: "sommeil",
    author: "Sophie",
    context: "enseignante",
    quote: "Les réveils de 3 h n’ont pas disparu, mais je me rendors. Ça change tout le lendemain.",
  },
  {
    theme: "sommeil",
    author: "Patrick",
    context: "retraité",
    quote: "J’étais sceptique. Ma femme l’est moins depuis que je ne tourne plus dans le lit.",
  },
  // Tabac
  {
    theme: "tabac",
    author: "Karim",
    context: "fumeur pendant 15 ans",
    quote: "Ce n’est pas magique, j’ai eu des envies. Mais elles passaient plus vite, et je savais quoi en faire.",
  },
  {
    theme: "tabac",
    author: "Laure",
    context: "36 ans",
    quote: "J’avais peur qu’on me fasse la morale. Personne ne m’a fait la morale.",
  },
  {
    theme: "tabac",
    author: "Thomas",
    context: "commercial",
    quote: "La séance d’ancrage, je la réécoute encore les jours difficiles. Trois mois sans.",
  },
  // Confiance
  {
    theme: "confiance",
    author: "Inès",
    context: "étudiante",
    quote: "Mon oral de master, je l’ai passé en pensant à la petite image de la séance 1. Ça m’a fait sourire.",
  },
  {
    theme: "confiance",
    author: "David",
    context: "manager",
    quote: "Je dis non plus facilement. Je ne m’en suis rendu compte qu’en lisant mes mails de la semaine.",
  },
  {
    theme: "confiance",
    author: "Nadia",
    context: "reconversion",
    quote: "Rien de spectaculaire, plutôt une manière plus douce de me parler à moi-même.",
  },
  // Poids
  {
    theme: "poids",
    author: "Virginie",
    context: "47 ans",
    quote: "Le grignotage du soir s’est calmé. Je ne me suis pas privée, j’avais juste moins besoin.",
  },
  {
    theme: "poids",
    author: "Lucas",
    context: "télétravail",
    quote: "J’ai appris à faire la différence entre la faim et l’ennui. Ça paraît bête, mais non.",
  },
  {
    theme: "poids",
    author: "Hélène",
    context: "maman de trois enfants",
    quote: "C’est le seul quart d’heure de la journée où personne ne me demande rien. Et ça se voit dans mon assiette.",
  },
  // Phobie
  {
    theme: "phobie",
    author: "Marc",
    context: "peur de l’avion",
    quote: "J’ai pris un vol pour Lisbonne. Pas détendu, mais assis, et sans compter les minutes.",
  },
  {
    theme: "phobie",
    author: "Camille",
    context: "peur du dentiste",
    quote: "J’ai écouté la séance 3 dans la salle d’attente. J’ai pu ouvrir la bouche sans trembler.",
  },
  {
    theme: "phobie",
    author: "Yanis",
    context: "peur des chiens",
    quote: "Le chien du voisin aboie toujours autant. Moi, je sursaute moins.",
  },
];

export function testimonialsFor(theme: ThemeId, count = 3): Testimonial[] {
  return TESTIMONIALS.filter((t) => t.theme === theme).slice(0, count);
}
