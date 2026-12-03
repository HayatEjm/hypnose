import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ThemeDrawing } from "@/components/decor/LineArt";
import { Reveal } from "@/components/decor/Reveal";
import { THEME_LIST } from "@/data/themes";

import { SectionHeading } from "./SectionHeading";

export function Goals() {
  return (
    <section id="objectifs" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading index="02" eyebrow="Objectifs">
          Six raisons de venir.
          <br />
          <span className="text-ink-soft">Souvent, il y en a deux.</span>
        </SectionHeading>
        <Reveal delay={120}>
          <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
            Le bilan vous permet d’en choisir un principal et, si vous le souhaitez, un second.
          </p>
        </Reveal>
      </div>

      <ul className="mt-14 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
        {THEME_LIST.map((theme, i) => (
          <li key={theme.id}>
            <Reveal delay={(i % 3) * 110}>
              <Link href={`/bilan?objectif=${theme.id}`} className="group block border-t border-ink/15 py-8">
                <ThemeDrawing
                  theme={theme.id}
                  className="size-16 text-sage transition-transform duration-700 ease-out group-hover:-translate-y-1 group-hover:rotate-[-4deg]"
                />
                <span className="mt-4 flex items-center gap-2 font-serif text-2xl text-ink">
                  {theme.label}
                  <ArrowRight
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-4 -translate-x-1 text-sage opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </span>
                <span className="mt-2 block max-w-sm text-[0.95rem] leading-relaxed text-ink-soft">{theme.blurb}</span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
