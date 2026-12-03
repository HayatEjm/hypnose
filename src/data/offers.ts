import type { Offer, OfferId } from "@/lib/types";

/**
 * Catalogue des offres. C'est la seule source de vérité pour les prix :
 * l'API de paiement relit ce fichier côté serveur et ignore tout montant
 * qui viendrait du navigateur.
 */
export const OFFERS: Record<OfferId, Offer> = {
  essentiel: {
    id: "essentiel",
    name: "Protocole Ciblé Essentiel",
    priceCents: 4900,
    weeks: 2,
    pitch: "Deux séances, deux semaines. Pour une difficulté récente ou encore légère.",
  },
  approfondi: {
    id: "approfondi",
    name: "Parcours Approfondi",
    priceCents: 8900,
    weeks: 4,
    pitch: "Quatre séances progressives, une par semaine. Pour ce qui est installé depuis un moment.",
  },
  combine: {
    id: "combine",
    name: "Pack Combiné Transformation",
    priceCents: 11900,
    weeks: 6,
    pitch: "Deux objectifs travaillés l’un après l’autre, puis réunis dans une séance d’intégration.",
  },
  "seance-unique": {
    id: "seance-unique",
    name: "Séance 1 à l’unité",
    priceCents: 2900,
    weeks: 1,
    pitch: "Pour essayer avant de vous engager sur un parcours complet.",
  },
};

export const RECOMMENDABLE_OFFERS: OfferId[] = ["essentiel", "approfondi", "combine"];

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}
