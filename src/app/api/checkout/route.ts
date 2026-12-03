import { TERMS_VERSION } from "@/data/legal";
import { hasValidConsents, parseCheckoutRequest, type CheckoutResponse } from "@/lib/checkout";
import { createCheckoutSession, paymentsEnabled } from "@/lib/server/payments";

function reply(body: CheckoutResponse, status: number): Response {
  return Response.json(body, { status });
}

export async function POST(request: Request): Promise<Response> {
  const payload = parseCheckoutRequest(await request.json().catch(() => null));
  if (!payload) {
    return reply({ ok: false, reason: "invalid_request", message: "La demande est incomplète." }, 400);
  }

  // Sans les cases cochées, pas de paiement : c'est ce qui rend la renonciation
  // au droit de rétractation opposable (art. L221-28 13° C. conso).
  if (!hasValidConsents(payload.consents, TERMS_VERSION)) {
    return reply(
      {
        ok: false,
        reason: "consent_required",
        message: "Cochez les trois cases au-dessus des offres pour continuer. Si la page est ancienne, rechargez-la.",
      },
      400,
    );
  }
  const order = { ...payload, consents: payload.consents };

  if (!paymentsEnabled()) {
    return reply(
      {
        ok: false,
        reason: "payments_disabled",
        message: "Le paiement en ligne ouvre très bientôt. Votre bilan reste disponible sur cette page.",
      },
      503,
    );
  }

  try {
    const origin = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(request.url).origin;
    const url = await createCheckoutSession(order, origin);
    if (!url) throw new Error("Stripe n’a pas renvoyé d’URL de paiement");
    return reply({ ok: true, url }, 200);
  } catch (error) {
    console.error("[checkout]", error);
    return reply(
      { ok: false, reason: "provider_error", message: "Le service de paiement ne répond pas. Réessayez dans un instant." },
      502,
    );
  }
}
