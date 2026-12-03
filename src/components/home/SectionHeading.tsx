import type { ReactNode } from "react";

import { Reveal } from "@/components/decor/Reveal";

/** Titre de section façon sommaire de revue : numéro, surtitre, titre. */
export function SectionHeading({
  index,
  eyebrow,
  tone = "light",
  children,
}: {
  index: string;
  eyebrow: string;
  tone?: "light" | "dark";
  children: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <Reveal>
      <p className="flex items-baseline gap-3">
        <span className={`font-serif text-sm italic ${dark ? "text-paper/60" : "text-ink-soft"}`}>{index}</span>
        <span className={`eyebrow ${dark ? "!text-sage-pale" : ""}`}>{eyebrow}</span>
      </p>
      <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-[1.1] tracking-tight sm:text-5xl">
        {children}
      </h2>
    </Reveal>
  );
}
