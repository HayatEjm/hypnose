/**
 * Contrat partagé entre le bouton d'achat (client) et /api/checkout (serveur).
 *
 * Volontairement, aucune réponse médicale du bilan ne transite par ici :
 * le serveur n'a besoin que de l'offre et des thèmes pour préparer le paiement.
 */
import { THEME_IDS, type OfferId, type ThemeId } from "@/lib/types";

/**
 * Acceptations recueillies par les cases à cocher avant le paiement.
 * Elles sont enregistrées avec la commande chez Stripe, comme preuve.
 */
export interface CheckoutConsents {
  /** Version des CGV acceptée (voir TERMS_VERSION). */
  termsVersion: string;
  /** Accès immédiat demandé et perte du droit de rétractation reconnue (art. L221-28 13° C. conso). */
  immediateAccessWaiver: true;
  /** Consentement exprès à l'enregistrement de l'objectif, donnée de santé (art. 9.2.a RGPD). */
  goalDataConsent: true;
}

export interface CheckoutRequest {
  offerId: OfferId;
  primaryGoal: ThemeId;
  secondaryGoal?: ThemeId;
  consents: CheckoutConsents;
}

export type CheckoutResponse =
  | { ok: true; url: string }
  | {
      ok: false;
      reason: "invalid_request" | "consent_required" | "payments_disabled" | "provider_error";
      message: string;
    };

const OFFER_IDS: readonly OfferId[] = ["essentiel", "approfondi", "combine", "seance-unique"];

function isTheme(value: unknown): value is ThemeId {
  return typeof value === "string" && (THEME_IDS as readonly string[]).includes(value);
}

/** Vrai seulement si les trois acceptations sont présentes, pour la version en vigueur. */
export function hasValidConsents(consents: unknown, currentTermsVersion: string): consents is CheckoutConsents {
  if (typeof consents !== "object" || consents === null) return false;
  const { termsVersion, immediateAccessWaiver, goalDataConsent } = consents as Record<string, unknown>;
  return termsVersion === currentTermsVersion && immediateAccessWaiver === true && goalDataConsent === true;
}

/** Valide la forme de la demande. Les acceptations sont vérifiées à part, par `hasValidConsents`. */
export function parseCheckoutRequest(
  body: unknown,
): (Omit<CheckoutRequest, "consents"> & { consents: unknown }) | null {
  if (typeof body !== "object" || body === null) return null;
  const { offerId, primaryGoal, secondaryGoal, consents } = body as Record<string, unknown>;

  if (typeof offerId !== "string" || !OFFER_IDS.includes(offerId as OfferId)) return null;
  if (!isTheme(primaryGoal)) return null;
  if (secondaryGoal !== undefined && (!isTheme(secondaryGoal) || secondaryGoal === primaryGoal)) return null;
  if (offerId === "combine" && secondaryGoal === undefined) return null;

  return { offerId: offerId as OfferId, primaryGoal, secondaryGoal, consents };
}

/** Appel côté client. Ne lève jamais : renvoie toujours une réponse typée. */
export async function startCheckout(request: CheckoutRequest): Promise<CheckoutResponse> {
  try {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
    return (await res.json()) as CheckoutResponse;
  } catch {
    return { ok: false, reason: "provider_error", message: "La connexion a été interrompue. Vous pouvez réessayer." };
  }
}
