import type { ReactNode } from "react";

import { BackHomeLink } from "@/components/ui/BackHomeLink";
import { LEGAL_IS_DRAFT } from "@/data/legal";

/**
 * Valeur légale à afficher. Tant qu'elle n'est pas renseignée dans
 * src/data/legal.ts, on affiche un repère surligné plutôt qu'un vide.
 */
export function Fill({ value, label }: { value: string | null; label: string }) {
  if (value) return <>{value}</>;
  return <mark className="rounded bg-sand px-1 text-ink">[{label} à compléter]</mark>;
}

/** Mise en page commune aux pages légales : titre, date, bandeau brouillon, sommaire. */
export function LegalLayout({
  eyebrow = "Informations légales",
  title,
  updated,
  toc,
  children,
}: {
  eyebrow?: string;
  title: string;
  updated: string;
  toc?: { id: string; label: string }[];
  children: ReactNode;
}) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      {LEGAL_IS_DRAFT && (
        <p className="mb-10 rounded-2xl border border-sand bg-sand/30 px-5 py-3 text-sm text-ink-soft">
          Texte provisoire, à compléter et à faire relire par un professionnel du droit avant la mise en ligne. Les
          passages surlignés sont à remplir.
        </p>
      )}

      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-4 font-serif text-4xl font-light leading-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 text-sm text-ink-soft">En vigueur au {updated}</p>

      {toc && (
        <nav aria-label="Sommaire" className="mt-10 border-y border-ink/10 py-6">
          <ol className="grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2">
            {toc.map((item, index) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="link-quiet text-ink-soft">
                  {index + 1}. {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className="legal-prose mt-10">{children}</div>

      <BackHomeLink className="mt-14" />
    </article>
  );
}

/** Un article numéroté, ancré pour le sommaire. */
export function Clause({ id, n, title, children }: { id: string; n?: number; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titre`}>
      <h2 id={`${id}-titre`}>
        {n !== undefined && <span className="text-ink-soft">Article {n}. </span>}
        {title}
      </h2>
      {children}
    </section>
  );
}
