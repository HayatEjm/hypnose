import { parseCheckoutRequest, type CheckoutResponse } from "@/lib/checkout";
import { createCheckoutSession, paymentsEnabled } from "@/lib/server/payments";

function reply(body: CheckoutResponse, status: number): Response {
  return Response.json(body, { status });
}

export async function POST(request: Request): Promise<Response> {
  const payload = parseCheckoutRequest(await request.json().catch(() => null));
  if (!payload) {
    return reply({ ok: false, reason: "invalid_request", message: "La demande est incomplète." }, 400);
  }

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
    const url = await createCheckoutSession(payload, origin);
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
