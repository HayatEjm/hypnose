import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";

import { HorizonDrawing } from "@/components/about/HorizonDrawing";
import { BackHomeLink } from "@/components/ui/BackHomeLink";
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
    <article className="shell section-y">
      {ABOUT_IS_DRAFT && (
        <p className="mb-10 rounded-2xl border border-sand bg-sand/30 px-5 py-3 text-sm text-ink-soft">
          Texte provisoire, à relire et compléter avant la mise en ligne. Les passages surlignés sont à remplir.
        </p>
      )}

      <div className="grid items-start gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14 lg:gap-20">
        <figure className="mx-auto w-full max-w-sm md:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-mist">
            {PORTRAIT ? (
              <Image
                src={PORTRAIT.src}
                alt={PORTRAIT.alt}
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
                priority
              />
            ) : (
              <HorizonDrawing className="absolute inset-0 size-full text-ink/70" />
            )}
          </div>
          {PORTRAIT?.credit && <figcaption className="mt-2 text-xs text-ink-soft">{PORTRAIT.credit}</figcaption>}
        </figure>

        <div className="max-w-2xl">
          <p className="eyebrow">Qui suis-je</p>
          <h1 className="mt-4 font-serif text-4xl font-light leading-tight text-ink sm:text-5xl">
            Je m’appelle <ToFill>Prénom</ToFill>, et je crois que chacun porte déjà ses propres ressources.
          </h1>

          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
            <p>
              Avant l’hypnose, il y a eu une autre vie : <ToFill>votre métier ou votre parcours d’avant</ToFill>. Et,
              comme beaucoup, des périodes où l’on avance avec le stress pour compagnon, sans toujours savoir comment
              le poser.
            </p>
            <p>
              J’ai découvert l’hypnose ericksonienne <ToFill>quand, et comment</ToFill>. Ce qui m’a touchée tout de
              suite, c’est sa douceur : on ne force rien, on ne prend le contrôle de personne. On parle à cette partie
              de nous qui sait déjà, et on lui laisse trouver son chemin.
            </p>
            <p>
              J’ai voulu en faire mon métier. Je me suis formée, puis j’ai commencé à accompagner des personnes en
              séance <ToFill>en cabinet à [ville], en visio…</ToFill>. Stress, confiance, tabac, sommeil, rapport au
              corps : chaque histoire est différente, mais j’ai souvent vu la même chose, ce moment où quelqu’un
              s’aperçoit qu’il a plus de ressources qu’il ne le pensait.
            </p>
            <p>
              Les audios HypHyp sont nés de ces séances. Ce sont les protocoles que j’utilise avec mes clients,
              enregistrés avec ma voix, pour que vous puissiez les écouter chez vous, au moment qui vous convient, et
              les réécouter autant que nécessaire.
            </p>
            <p>
              Ce que je vous souhaite ? Un peu plus de calme, et la confiance d’y revenir par vous-même.
            </p>
          </div>

          <section aria-labelledby="formation" className="mt-12 border-t border-ink/10 pt-8">
            <h2 id="formation" className="eyebrow">
              Formation
            </h2>
            <ul className="mt-4 space-y-3 text-ink">
              {CREDENTIALS.map((line) => {
                const [text, note] = line.split(" [");
                return (
                  <li key={line} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sage" />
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
          </section>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href="/bilan">
              Faire mon bilan <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
            </ButtonLink>
            <BackHomeLink />
          </div>
        </div>
      </div>
    </article>
  );
}
