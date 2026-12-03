import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ThemeDrawing } from "@/components/decor/LineArt";
import { Reveal } from "@/components/decor/Reveal";
import { THEME_LIST } from "@/data/themes";

import { SectionHeading } from "./SectionHeading";

export function Goals() {
  return (
    <section id="objectifs" className="shell section-y">
      <SectionHeading index="02" eyebrow="Objectifs">
        Six raisons de venir.{" "}
        <span className="text-ink-soft">Souvent, il y en a deux.</span>
      </SectionHeading>
      <Reveal delay={120}>
        <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
          Le bilan vous permet d’en choisir un principal et, si vous le souhaitez, un second.
        </p>
      </Reveal>

      <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
        {THEME_LIST.map((theme, i) => (
          <li key={theme.id}>
            <Reveal delay={(i % 3) * 110}>
              <Link href={`/bilan?objectif=${theme.id}`} className="group block border-t border-ink/15 py-6">
                <ThemeDrawing
                  theme={theme.id}
                  className="size-12 text-sage transition-transform duration-700 ease-out group-hover:-translate-y-1 group-hover:rotate-[-4deg]"
                />
                <span className="mt-2 flex items-center gap-2 font-serif text-2xl text-ink">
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
