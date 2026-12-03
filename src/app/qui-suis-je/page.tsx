import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";

import { HorizonDrawing } from "@/components/about/HorizonDrawing";
import { ButtonLink } from "@/components/ui/Button";
import { ABOUT_IS_DRAFT, CREDENTIALS, PORTRAIT } from "@/data/about";

export const metadata: Metadata = {
  title: "Qui suis-je",
  description: "La praticienne derrière les séances HypHyp : son parcours et sa façon d’accompagner.",
};

/** Ce qui reste à compléter : surligné tant que la page est en brouillon. */
function ToFill({ children }: { children: ReactNode }) {
  if (!ABOUT_IS_DRAFT) return null;
  return <mark className="rounded bg-sand/70 px-1 text-ink">[{children}]</mark>;
}

export default function AboutPage() {
  return (
    <article className="shell py-8 md:py-[clamp(2.5rem,7vh,4.5rem)]">
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-12 lg:gap-16">
        {/* Mobile : bandeau bas ; ordinateur : portrait à côté du texte. */}
        <figure>
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-mist md:aspect-[4/5] md:rounded-[2rem]">
            {PORTRAIT ? (
              <Image
                src={PORTRAIT.src}
                alt={PORTRAIT.alt}
                fill
                sizes="(min-width: 768px) 36vw, 92vw"
                className="object-cover object-[50%_10%] md:object-center"
                priority
              />
            ) : (
              <HorizonDrawing className="absolute inset-0 size-full text-ink/70" />
            )}
          </div>
          {PORTRAIT?.credit && <figcaption className="mt-2 text-xs text-ink-soft">{PORTRAIT.credit}</figcaption>}
        </figure>

        <div className="max-w-2xl">
          <p className="flex flex-wrap items-center gap-3">
            <span className="eyebrow">Qui suis-je</span>
            {ABOUT_IS_DRAFT && (
              <span className="rounded-full bg-sand/70 px-2.5 py-0.5 text-xs text-ink-soft">Texte provisoire</span>
            )}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-light leading-tight text-ink lg:text-5xl">
            Bonjour, je suis <ToFill>Prénom</ToFill>.
          </h1>

          <div className="mt-5 space-y-4 leading-relaxed text-ink-soft lg:text-[1.05rem]">
            <p>
              Avant l’hypnose, <ToFill>votre parcours d’avant</ToFill>. Puis j’ai découvert l’hypnose ericksonienne
              {" "}<ToFill>quand, comment</ToFill>, et sa douceur m’a tout de suite touchée : on ne force rien, on
              s’appuie sur les ressources que chacun porte déjà.
            </p>
            <p>
              Je me suis formée, puis j’ai accompagné des personnes en séance <ToFill>en cabinet à [ville], en
              visio…</ToFill> : stress, confiance, tabac, sommeil, rapport au corps.
            </p>
            <p>
              Les audios HypHyp sont nés de ces séances : mes protocoles, avec ma voix, à écouter chez vous, à votre
              rythme.
            </p>
          </div>

          <ul className="mt-6 space-y-1.5 rounded-2xl bg-sage-pale/50 px-5 py-4 text-sm leading-relaxed text-ink">
            {CREDENTIALS.map((line) => {
              const [text, note] = line.split(" [");
              return (
                <li key={line} className="flex gap-2.5">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-sage" />
                  <span>
                    {text}
                    {note && (
                      <>
                        {" "}
                        <ToFill>{note.replace(/\]$/, "")}</ToFill>
                      </>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>

          <ButtonLink href="/bilan" className="mt-7">
            Faire mon bilan <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
