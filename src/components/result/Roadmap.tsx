import { Headphones, Infinity as InfinityIcon } from "lucide-react";

import { TABAC_PROFILES } from "@/data/tabac";
import type { Session, TabacProfile } from "@/lib/types";

const KIND_LABEL: Record<Session["kind"], string> = {
  intro: "Pour commencer",
  core: "",
  integration: "Pour finir",
};

export function Roadmap({
  sessions,
  inductionNote,
  tabacProfile,
}: {
  sessions: Session[];
  inductionNote: string;
  tabacProfile: TabacProfile | null;
}) {
  const profile = tabacProfile ? TABAC_PROFILES[tabacProfile] : null;
  return (
    <section aria-labelledby="roadmap-title">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">Feuille de route</p>
          <h2 id="roadmap-title" className="mt-3 font-serif text-3xl font-light sm:text-4xl">
            Dans l’ordre où les écouter
          </h2>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-soft">
          <li className="flex items-center gap-1.5">
            <Headphones className="size-4 text-sage" aria-hidden /> MP3 à télécharger ou en streaming
          </li>
          <li className="flex items-center gap-1.5">
            <InfinityIcon className="size-4 text-sage" aria-hidden /> Accès illimité
          </li>
        </ul>
      </div>

      {profile && (
        <div className="mt-8 max-w-2xl border-l-2 border-sage pl-5">
          <p className="text-xs uppercase tracking-[0.14em] text-ink-soft">Votre profil tabac</p>
          <p className="mt-1.5 font-serif text-2xl">{profile.label}</p>
          <p className="mt-2 leading-relaxed text-ink-soft">{profile.message}</p>
        </div>
      )}

      <ol className="mt-10">
        {sessions.map((session, i) => {
          const isLast = i === sessions.length - 1;
          return (
            <li key={session.order} className="grid grid-cols-[3.5rem_1fr] gap-x-4 sm:grid-cols-[6rem_1fr]">
              <div className="relative flex flex-col items-center">
                <span className="font-serif text-3xl font-light italic text-sage">{session.order}</span>
                {!isLast && <span aria-hidden className="mt-2 w-px flex-1 bg-ink/15" />}
              </div>
              <div className={`pb-10 ${isLast ? "" : "border-b border-ink/10"} ${i > 0 ? "pt-2" : ""}`}>
                <p className="text-xs uppercase tracking-[0.14em] text-ink-soft">
                  Semaine {session.week}
                  {(session.phase ?? KIND_LABEL[session.kind]) && <> · {session.phase ?? KIND_LABEL[session.kind]}</>}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl">{session.title}</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-ink-soft">{session.summary}</p>
                <p className="mt-3 text-sm text-ink-soft">
                  <span className="font-medium text-ink">{session.minutes} min</span>
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="mt-2 max-w-2xl bg-mist/60 px-5 py-4 text-[0.95rem] leading-relaxed text-ink-soft">
        <span className="font-medium text-ink">Pendant l’écoute. </span>
        {inductionNote}
      </p>
    </section>
  );
}
