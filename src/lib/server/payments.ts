import "server-only";

import Stripe from "stripe";

import { OFFERS } from "@/data/offers";
import { THEMES } from "@/data/themes";
import type { CheckoutRequest } from "@/lib/checkout";

let client: Stripe | null = null;

/** Renvoie null tant que STRIPE_SECRET_KEY n'est pas configurée. */
function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  client ??= new Stripe(key);
  return client;
}

export function paymentsEnabled(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

/**
 * Crée une session Stripe Checkout. Le montant vient du catalogue serveur,
 * jamais de la requête.
 */
export async function createCheckoutSession(request: CheckoutRequest, origin: string): Promise<string | null> {
  const stripe = getStripe();
  if (!stripe) return null;

  const offer = OFFERS[request.offerId];
  const themes = [request.primaryGoal, request.secondaryGoal]
    .filter((t): t is NonNullable<typeof t> => Boolean(t))
    .map((t) => THEMES[t].label)
    .join(" + ");

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    locale: "fr",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "eur",
          unit_amount: offer.priceCents,
          product_data: { name: offer.name, description: themes },
        },
      },
    ],
    metadata: {
      offerId: offer.id,
      primaryGoal: request.primaryGoal,
      secondaryGoal: request.secondaryGoal ?? "",
    },
    success_url: `${origin}/merci?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/bilan`,
  });

  return session.url;
}
