import Link from "next/link";

/** La mention reprise partout sur le site (bilan, résultats, pied de page). */
export const WELLBEING_NOTICE =
  "Les séances HypHyp sont une pratique de bien-être. Elles ne remplacent pas un avis, un diagnostic ou un traitement médical. Ne pas écouter en conduisant.";

export function WellbeingNotice({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs leading-relaxed text-ink-soft ${className}`}>
      {WELLBEING_NOTICE}{" "}
      <Link href="/informations-importantes" className="link-quiet">
        Informations importantes
      </Link>
    </p>
  );
}
