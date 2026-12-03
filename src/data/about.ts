/**
 * Page « Qui suis-je ».
 *
 * TEXTE PROVISOIRE : à relire et compléter par la praticienne avant le lancement.
 * Tant que `ABOUT_IS_DRAFT` vaut true, la page l'indique à l'écran.
 */
export const ABOUT_IS_DRAFT = true;

/**
 * Photo de la page. Laisser à null pour afficher le dessin au trait.
 * Pour une photo : la déposer dans public/images/ et renseigner src, alt et,
 * si la licence le demande, le crédit.
 */
export const PORTRAIT: { src: string; alt: string; credit?: string } | null = null;

/** Formations, telles qu'à afficher. Les mentions entre crochets sont à confirmer. */
export const CREDENTIALS = [
  "Maître Praticienne en hypnose ericksonienne, certifiée ICFHE [intitulé complet à confirmer]",
  "Formée à l’accompagnement du sevrage tabagique, Institut Européen de Spécialisation au Sevrage Tabagique [à confirmer]",
] as const;
