/**
 * Contrat partagé entre le bouton d'achat (client) et /api/checkout (serveur).
 *
 * Volontairement, aucune réponse médicale du bilan ne transite par ici :
 * le serveur n'a besoin que de l'offre et des thèmes pour préparer le paiement.
 */
import { THEME_IDS, type OfferId, type ThemeId } from "@/lib/types";

export interface CheckoutRequest {
  offerId: OfferId;
  primaryGoal: ThemeId;
  secondaryGoal?: ThemeId;
}

export type CheckoutResponse =
  | { ok: true; url: string }
  | { ok: false; reason: "invalid_request" | "payments_disabled" | "provider_error"; message: string };

const OFFER_IDS: readonly OfferId[] = ["essentiel", "approfondi", "combine", "seance-unique"];

function isTheme(value: unknown): value is ThemeId {
  return typeof value === "string" && (THEME_IDS as readonly string[]).includes(value);
}

export function parseCheckoutRequest(body: unknown): CheckoutRequest | null {
  if (typeof body !== "object" || body === null) return null;
  const { offerId, primaryGoal, secondaryGoal } = body as Record<string, unknown>;

  if (typeof offerId !== "string" || !OFFER_IDS.includes(offerId as OfferId)) return null;
  if (!isTheme(primaryGoal)) return null;
  if (secondaryGoal !== undefined && (!isTheme(secondaryGoal) || secondaryGoal === primaryGoal)) return null;
  if (offerId === "combine" && secondaryGoal === undefined) return null;

  return { offerId: offerId as OfferId, primaryGoal, secondaryGoal };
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
