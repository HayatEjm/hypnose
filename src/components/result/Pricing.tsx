"use client";

import { Check, LoaderCircle } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { WellbeingNotice } from "@/components/ui/WellbeingNotice";
import { BackHomeLink } from "@/components/ui/BackHomeLink";
import { OFFERS, formatPrice } from "@/data/offers";

import { AlternativeOffers } from "./AlternativeOffers";
import { startCheckout, type CheckoutRequest } from "@/lib/checkout";
import { alternativeOffers, singleSession } from "@/lib/recommendationEngine";
import type { AnamnesisAnswers, Offer, OfferId } from "@/lib/types";

function useCheckout(answers: AnamnesisAnswers) {
  const [pending, setPending] = useState<OfferId | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function buy(offerId: OfferId) {
    setPending(offerId);
    setMessage(null);
    const request: CheckoutRequest = {
      offerId,
      primaryGoal: answers.primaryGoal,
      secondaryGoal: offerId === "combine" && answers.secondaryGoal !== "none" ? answers.secondaryGoal : undefined,
    };
    const result = await startCheckout(request);
    if (result.ok) {
      window.location.assign(result.url);
      return;
    }
    setMessage(result.message);
    setPending(null);
  }

  return { buy, pending, message };
}

export function Pricing({
  offer,
  sessionCount,
  answers,
  onRestart,
}: {
  offer: Offer;
  sessionCount: number;
  answers: AnamnesisAnswers;
  onRestart: () => void;
}) {
  const { buy, pending, message } = useCheckout(answers);
  const single = OFFERS["seance-unique"];
  const singleTitle = singleSession(answers).title;
  const perSession = Math.round(offer.priceCents / sessionCount);

  const included = [
    `${sessionCount} séances audio de 20 à 30 minutes`,
    "Téléchargement MP3 et écoute en ligne, sans limite",
    `Un rythme conseillé sur ${offer.weeks} semaines, que vous adaptez`,
  ];

  return (
    <section aria-labelledby="pricing-title">
      <p className="eyebrow">Tarifs</p>
      <h2 id="pricing-title" className="mt-3 font-serif text-3xl font-light sm:text-4xl">
        Commencer quand vous voulez
      </h2>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Offre recommandée */}
        <article className="border border-sage/40 bg-white p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage">Recommandé pour vous</p>
          <h3 className="mt-3 font-serif text-3xl">{offer.name}</h3>
          <p className="mt-2 text-ink-soft">{offer.pitch}</p>

          <p className="mt-7 flex items-baseline gap-3">
            <span className="font-serif text-6xl font-light tracking-tight">{formatPrice(offer.priceCents)}</span>
            <span className="text-sm text-ink-soft">soit {formatPrice(perSession)} la séance, en une fois</span>
          </p>

          <ul className="mt-7 space-y-2.5">
            {included.map((line) => (
              <li key={line} className="flex gap-3 text-[0.95rem] text-ink">
                <Check className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden />
                {line}
              </li>
            ))}
          </ul>

          <Button onClick={() => buy(offer.id)} disabled={pending !== null} className="mt-8 w-full py-3.5 text-base sm:w-auto sm:px-8">
            {pending === offer.id && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
            Je choisis ce parcours
          </Button>
        </article>

        {/* Séance à l'unité + garantie */}
        <div className="flex flex-col gap-6">
          <article className="border border-ink/15 p-7">
            <h3 className="font-serif text-2xl">Pas encore sûr·e&nbsp;?</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
              Prenez seulement «&nbsp;{singleTitle}&nbsp;», la séance clé de votre objectif. Vous verrez comment ça se
              passe pour vous avant de décider de la suite.
            </p>
            <Button variant="outline" onClick={() => buy("seance-unique")} disabled={pending !== null} className="mt-5">
              {pending === "seance-unique" && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
              Cette séance seule · {formatPrice(single.priceCents)}
            </Button>
          </article>

          <article className="bg-sand p-7">
            <h3 className="font-serif text-2xl italic">Satisfait ou réorienté</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
              Si, après la première séance, le parcours ne vous correspond pas, écrivez-nous. On vous propose un autre
              protocole à la place, sans frais.
            </p>
          </article>
        </div>
      </div>

      <AlternativeOffers
        alternatives={alternativeOffers(answers, offer)}
        answers={answers}
        recommendedWeeks={offer.weeks}
        pending={pending}
        onBuy={buy}
      />

      <p role="status" aria-live="polite" className="mt-5 min-h-6 text-sm text-ink-soft">
        {message}
      </p>
      <WellbeingNotice className="mt-2 max-w-2xl" />

      <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-ink/10 pt-8">
        <Button variant="outline" onClick={onRestart}>
          Refaire le bilan
        </Button>
        <BackHomeLink />
      </div>
    </section>
  );
}
