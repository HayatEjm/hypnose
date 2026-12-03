import Link from "next/link";

import { WELLBEING_NOTICE } from "@/components/ui/WellbeingNotice";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-paper">
      <div className="shell grid gap-10 py-12 text-sm text-ink-soft md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-serif text-xl text-ink">
            Hyp<span className="italic text-sage">Hyp</span>
          </p>
          <p className="mt-3 max-w-xs leading-relaxed">
            Séances d’auto-hypnose ericksonienne à écouter chez vous, à votre rythme.
          </p>
        </div>

        <div>
          <p className="eyebrow">À savoir</p>
          <p className="mt-3 max-w-xs leading-relaxed">{WELLBEING_NOTICE}</p>
        </div>

        <div>
          <p className="eyebrow">Le site</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/qui-suis-je" className="link-quiet">
                Qui suis-je
              </Link>
            </li>
            <li>
              <Link href="/mentions-legales" className="link-quiet">
                Mentions légales
              </Link>
            </li>
            <li>
              <Link href="/cgv" className="link-quiet">
                Conditions générales de vente
              </Link>
            </li>
            <li>
              <Link href="/confidentialite" className="link-quiet">
                Confidentialité
              </Link>
            </li>
            <li>
              <Link href="/informations-importantes" className="link-quiet">
                Informations importantes
              </Link>
            </li>
            <li>
              <Link href="/bilan" className="link-quiet">
                Faire le bilan
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="shell pb-8 text-xs text-ink-soft/80">
        En cas de détresse, appelez le 3114 (prévention du suicide, 24 h/24) ou le 15.
      </p>
    </footer>
  );
}
