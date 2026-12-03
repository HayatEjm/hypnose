import type { Metadata } from "next";

import { BackHomeLink } from "@/components/ui/BackHomeLink";

export const metadata: Metadata = { title: "Mentions légales" };

/** À compléter avec les informations de l'éditeur avant la mise en ligne. */
export default function LegalPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-16 sm:px-8">
      <p className="eyebrow">Informations</p>
      <h1 className="mt-4 font-serif text-5xl font-light">Mentions légales</h1>

      <div className="mt-10 space-y-8 leading-relaxed text-ink-soft [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-ink">
        <section>
          <h2>Éditeur</h2>
          <p className="mt-2">[Nom ou raison sociale] · [Adresse] · [SIRET] · [Contact]</p>
        </section>
        <section>
          <h2>Hébergement</h2>
          <p className="mt-2">[Nom de l’hébergeur et adresse]</p>
        </section>
        <section>
          <h2>Nature des séances</h2>
          <p className="mt-2">
            Les séances proposées relèvent du bien-être. Elles ne constituent ni un acte médical, ni un traitement, et
            ne remplacent pas l’avis d’un professionnel de santé. Ne les écoutez jamais en conduisant ou en
            utilisant une machine.
          </p>
        </section>
        <section>
          <h2>Données personnelles</h2>
          <p className="mt-2">
            Les réponses au bilan restent dans votre navigateur et ne sont pas envoyées à nos serveurs. Seuls
            l’offre choisie et vos objectifs sont transmis au prestataire de paiement au moment de l’achat.
          </p>
        </section>
      </div>

      <BackHomeLink className="mt-14" />
    </article>
  );
}
