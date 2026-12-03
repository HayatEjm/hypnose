import { BackHomeLink } from "@/components/ui/BackHomeLink";
import { Button } from "@/components/ui/Button";

export function PreventionNotice({ onBack }: { onBack: () => void }) {
  return (
    <section aria-labelledby="prevention-title" className="mx-auto max-w-2xl">
      <p className="eyebrow">Avant d’aller plus loin</p>
      <h1 id="prevention-title" tabIndex={-1} className="mt-4 font-serif text-4xl font-light leading-tight outline-none sm:text-5xl">
        Merci de l’avoir dit. Ici, on préfère s’arrêter.
      </h1>

      <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
        <p>
          L’hypnose modifie l’état de conscience, même légèrement. Avec la situation que vous décrivez,
          l’écouter seul·e, sans personne pour vous accompagner, n’est pas une bonne idée. Ce n’est
          pas un jugement : c’est une limite de ce que des séances audio peuvent faire.
        </p>
        <p>
          Votre médecin traitant, votre psychiatre ou un centre spécialisé dans les troubles alimentaires sont les
          mieux placés pour vous dire si une forme d’hypnose encadrée, en cabinet, pourrait vous convenir. Beaucoup
          de praticiens travaillent en lien avec les équipes de soin.
        </p>
      </div>

      <aside className="mt-10 border-l-2 border-sage bg-white px-6 py-5">
        <p className="font-medium text-ink">Si ça ne va pas en ce moment</p>
        <ul className="mt-2 space-y-1 text-ink-soft">
          <li>
            <strong className="font-semibold text-ink">3114</strong>, numéro national de prévention du suicide, gratuit, 24 h/24.
          </li>
          <li>
            Troubles alimentaires : la <strong className="font-semibold text-ink">Fédération Française Anorexie
            Boulimie (FFAB)</strong> oriente vers des équipes spécialisées près de chez vous.
          </li>
          <li>
            <strong className="font-semibold text-ink">15</strong> (SAMU) ou <strong className="font-semibold text-ink">112</strong> en cas d’urgence.
          </li>
        </ul>
      </aside>

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <Button variant="outline" onClick={onBack}>
          Je me suis trompé·e de réponse
        </Button>
        <BackHomeLink />
      </div>
    </section>
  );
}
