/**
 * Informations légales de l'éditrice et paramètres des CGV.
 *
 * À COMPLÉTER AVANT LA MISE EN LIGNE. Toute valeur laissée à `null` s'affiche
 * sur le site comme un champ surligné « [à compléter] », pour qu'aucun oubli
 * ne passe inaperçu. Tant que `LEGAL_IS_DRAFT` vaut true, les pages légales
 * affichent aussi un bandeau « texte provisoire ».
 *
 * Ces textes ont été rédigés avec soin mais ne constituent pas un avis
 * d'avocat : une relecture par un professionnel du droit reste conseillée.
 */

export const LEGAL_IS_DRAFT = true;

/**
 * Version des CGV. À changer à chaque modification des conditions : elle est
 * enregistrée avec chaque commande (preuve de la version acceptée).
 */
export const TERMS_VERSION = "2026-12-03";
export const TERMS_DATE_LABEL = "3 décembre 2026";

type Fill = string | null;

export const PUBLISHER: {
  /** Nom et prénom (entreprise individuelle) ou dénomination sociale. */
  name: Fill;
  /** Ex. « Entrepreneure individuelle (micro-entreprise) » ou « SASU au capital de 1 000 € ». */
  status: Fill;
  /** Nom commercial affiché. */
  brand: string;
  siret: Fill;
  /** Ex. « Immatriculée au Registre national des entreprises (RNE) ». */
  registry: Fill;
  /** Adresse postale (domicile ou domiciliation). */
  address: Fill;
  email: Fill;
  phone: Fill;
  /** Directrice de la publication : en principe, la praticienne elle-même. */
  publicationDirector: Fill;
  /**
   * Mention TVA. En franchise en base : « TVA non applicable, article 293 B du CGI ».
   * Sinon : numéro de TVA intracommunautaire et prix TTC.
   */
  vat: Fill;
} = {
  name: null,
  status: null,
  brand: "HypHyp",
  siret: null,
  registry: null,
  address: null,
  email: null,
  phone: null,
  publicationDirector: null,
  vat: null,
};

/** Médiateur de la consommation (adhésion obligatoire, art. L612-1 C. conso). */
export const MEDIATOR: { name: Fill; address: Fill; website: Fill } = {
  name: null,
  address: null,
  website: null,
};

/** Hébergeur du site (art. 6 de la loi pour la confiance dans l'économie numérique). */
export const HOST = {
  name: "Vercel Inc.",
  address: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
  website: "https://vercel.com",
} as const;

/** Prestataire qui envoie les e-mails de livraison (à choisir). */
export const EMAIL_PROVIDER: Fill = null;

/** Durée pendant laquelle l'espace d'écoute en ligne reste garanti, en mois. */
export const ONLINE_ACCESS_MONTHS = 24;

/** Délai pour demander la réorientation, en jours après l'achat. */
export const REORIENTATION_DAYS = 30;
