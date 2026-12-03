"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";

import { BackHomeLink } from "@/components/ui/BackHomeLink";

const ANCHORS = [
  { href: "#approche", label: "L’approche ericksonienne" },
  { href: "#objectifs", label: "Objectifs" },
  { href: "#deroulement", label: "Comment ça marche" },
  { href: "#precautions", label: "Précautions" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";

  // Sur l'accueil, le logo remonte en haut au lieu de recharger la page.
  function handleLogoClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!onHome) return;
    event.preventDefault();
    window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0 });
  }

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur-md">
      <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/" onClick={handleLogoClick} className="group flex items-baseline gap-3" aria-label="HypHyp, retour à l’accueil">
          <span className="font-serif text-2xl font-medium tracking-tight text-ink">
            Hyp<span className="italic text-sage">Hyp</span>
          </span>
          <span aria-hidden className="hidden h-4 w-px translate-y-0.5 bg-ink/25 sm:block lg:hidden xl:block" />
          <span className="hidden whitespace-nowrap text-[0.8rem] tracking-wide text-ink-soft sm:inline lg:hidden xl:inline">Auto-hypnose</span>
        </Link>

        {onHome ? (
          <nav aria-label="Sections de la page" className="flex items-center gap-7">
            <ul className="hidden items-center gap-6 whitespace-nowrap text-[0.9rem] text-ink-soft lg:flex">
              {ANCHORS.map((a) => (
                <li key={a.href}>
                  <a href={a.href} className="transition-colors hover:text-ink">
                    {a.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/qui-suis-je" className="transition-colors hover:text-ink">
                  Qui suis-je
                </Link>
              </li>
            </ul>
            <Link
              href="/bilan"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-sage"
            >
              Faire mon bilan <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
            </Link>
          </nav>
        ) : (
          <nav aria-label="Navigation" className="flex items-center gap-6 text-sm">
            {pathname !== "/qui-suis-je" && (
              <Link href="/qui-suis-je" className="hidden text-ink-soft transition-colors hover:text-ink sm:inline">
                Qui suis-je
              </Link>
            )}
            <BackHomeLink />
          </nav>
        )}
      </div>
    </header>
  );
}
