import type { ReactNode } from "react";

/** Titre de section façon sommaire de revue : numéro, surtitre, titre. */
export function SectionHeading({
  index,
  eyebrow,
  children,
}: {
  index: string;
  eyebrow: string;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="flex items-baseline gap-3">
        <span className="font-serif text-sm italic text-ink-soft">{index}</span>
        <span className="eyebrow">{eyebrow}</span>
      </p>
      <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-[1.1] tracking-tight sm:text-5xl">
        {children}
      </h2>
    </div>
  );
}
