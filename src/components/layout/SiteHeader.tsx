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
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur-md supports-[backdrop-filter]:bg-paper/75">
      <div className="mx-auto flex h-[var(--header-h)] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" onClick={handleLogoClick} className="group flex items-baseline gap-3" aria-label="HypHyp, retour à l’accueil">
          <span className="font-serif text-2xl font-medium tracking-tight text-ink">
            Hyp<span className="italic text-sage">Hyp</span>
          </span>
          <span aria-hidden className="hidden h-4 w-px translate-y-0.5 bg-ink/25 sm:block" />
          <span className="hidden text-[0.8rem] tracking-wide text-ink-soft sm:inline">Auto-hypnose</span>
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
            </ul>
            <Link
              href="/bilan"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-sage"
            >
              Faire mon bilan <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
            </Link>
          </nav>
        ) : (
          <BackHomeLink />
        )}
      </div>
    </header>
  );
}
