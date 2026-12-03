"use client";

import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/data/offers";
import { THEMES } from "@/data/themes";
import type { AlternativeOffer } from "@/lib/recommendationEngine";
import type { AnamnesisAnswers, OfferId } from "@/lib/types";

/** Ce que couvre chaque formule, dit simplement. */
function scope(offerId: OfferId, answers: AnamnesisAnswers): string {
  const primary = THEMES[answers.primaryGoal].label.toLowerCase();
  if (offerId === "combine" && answers.secondaryGoal !== "none") {
    return `${primary} puis ${THEMES[answers.secondaryGoal].label.toLowerCase()}`;
  }
  return `${primary} uniquement`;
}

export function AlternativeOffers({
  alternatives,
  answers,
  recommendedWeeks,
  pending,
  onBuy,
}: {
  alternatives: AlternativeOffer[];
  answers: AnamnesisAnswers;
  recommendedWeeks: number;
  pending: OfferId | null;
  onBuy: (offerId: OfferId) => void;
}) {
  if (alternatives.length === 0) return null;

  return (
    <div className="mt-14">
      <h3 className="font-serif text-2xl">Vous préférez une autre formule&nbsp;?</h3>
      <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
        Notre proposition n’est qu’une proposition. Vous pouvez choisir un autre protocole, c’est vous
        qui savez le mieux où vous en êtes.
      </p>

      <ul className="mt-6 border-t border-ink/15">
        {alternatives.map(({ offer, sessionCount }) => {
          const shorter = offer.weeks < recommendedWeeks;
          return (
            <li
              key={offer.id}
              className="grid gap-4 border-b border-ink/15 py-6 sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-8"
            >
              <div>
                <p className="font-serif text-xl">{offer.name}</p>
                <p className="mt-1 text-sm text-ink-soft">
                  {sessionCount} séances sur {offer.weeks} semaines · {scope(offer.id, answers)}
                  {shorter && <span className="italic"> · plus court que conseillé</span>}
                </p>
              </div>
              <p className="font-serif text-3xl font-light">{formatPrice(offer.priceCents)}</p>
              <Button variant="outline" onClick={() => onBuy(offer.id)} disabled={pending !== null}>
                {pending === offer.id && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
                Choisir
                <span className="sr-only"> {offer.name}</span>
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
