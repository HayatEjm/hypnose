import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { THEME_LIST } from "@/data/themes";

import { SectionHeading } from "./SectionHeading";

export function Goals() {
  return (
    <section id="objectifs" className="border-t border-ink/10 bg-mist/50">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading index="02" eyebrow="Objectifs">
            Six raisons de venir.
            <br />
            <span className="text-ink-soft">Souvent, il y en a deux.</span>
          </SectionHeading>
          <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
            Le bilan vous permet d’en choisir un principal et, si vous le souhaitez, un second.
          </p>
        </div>

        <ol className="mt-16 grid border-t border-ink/15 md:grid-cols-2 md:gap-x-16">
          {THEME_LIST.map((theme, i) => (
            <li key={theme.id} className="border-b border-ink/15">
              <Link
                href={`/bilan?objectif=${theme.id}`}
                className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-7"
              >
                <span className="font-serif text-3xl font-light italic text-sage/70 transition-colors group-hover:text-sage">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-serif text-2xl text-ink">{theme.label}</span>
                  <span className="mt-1.5 block max-w-sm text-[0.95rem] leading-relaxed text-ink-soft">
                    {theme.blurb}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="text-ink-soft/50 transition-all group-hover:translate-x-1 group-hover:text-sage"
                >
                  <ArrowRight className="size-4" strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
