"use client";

import Link from "next/link";
import type { ReactNode } from "react";

export interface ConsentState {
  terms: boolean;
  waiver: boolean;
  goalData: boolean;
}

export const NO_CONSENT: ConsentState = { terms: false, waiver: false, goalData: false };

export function allConsentsGiven(state: ConsentState): boolean {
  return state.terms && state.waiver && state.goalData;
}

function Check({
  id,
  checked,
  onChange,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-1 size-4 shrink-0 accent-sage"
      />
      <label htmlFor={id} className="text-[0.92rem] leading-relaxed text-ink-soft">
        {children}
      </label>
    </div>
  );
}

/**
 * Les trois acceptations à donner avant de payer. Aucune case n'est cochée
 * par défaut : la loi exige un accord exprès, et une case précochée n'en est pas un.
 */
export function PurchaseConsents({
  value,
  onChange,
  error,
}: {
  value: ConsentState;
  onChange: (next: ConsentState) => void;
  error: string | null;
}) {
  return (
    <fieldset
      id="avant-paiement"
      aria-describedby={error ? "avant-paiement-erreur" : undefined}
      className={`mt-8 space-y-4 border p-6 sm:p-7 ${error ? "border-ink/50" : "border-ink/15"}`}
    >
      <legend className="px-2 text-sm font-semibold text-ink">Avant de payer</legend>

      <Check id="consent-terms" checked={value.terms} onChange={(terms) => onChange({ ...value, terms })}>
        J’ai lu et j’accepte les{" "}
        <Link href="/cgv" target="_blank" className="link-quiet text-ink">
          conditions générales de vente
        </Link>
        .
      </Check>

      <Check id="consent-waiver" checked={value.waiver} onChange={(waiver) => onChange({ ...value, waiver })}>
        Je demande à recevoir mes séances <strong className="font-semibold text-ink">immédiatement</strong> après le
        paiement, et je reconnais qu’une fois l’accès fourni,{" "}
        <strong className="font-semibold text-ink">je perds mon droit de rétractation</strong> de 14 jours (art. L221-28
        13° du Code de la consommation).
      </Check>

      <Check id="consent-goal" checked={value.goalData} onChange={(goalData) => onChange({ ...value, goalData })}>
        J’accepte que l’objectif choisi (par exemple le sommeil ou l’arrêt du tabac) soit enregistré avec ma commande,
        uniquement pour me livrer les bonnes séances.{" "}
        <Link href="/confidentialite#objectif" target="_blank" className="link-quiet text-ink">
          En savoir plus
        </Link>
      </Check>

      <p className="pt-1 text-xs leading-relaxed text-ink-soft">
        Vos réponses au bilan, elles, ne quittent pas votre navigateur. Seuls l’offre et l’objectif sont transmis pour
        le paiement.
      </p>

      {error && (
        <p id="avant-paiement-erreur" role="alert" className="text-sm font-medium text-ink">
          {error}
        </p>
      )}
    </fieldset>
  );
}
