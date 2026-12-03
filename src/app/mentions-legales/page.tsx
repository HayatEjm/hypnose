import type { Metadata } from "next";
import Link from "next/link";

import { Clause, Fill, LegalLayout } from "@/components/legal/LegalLayout";
import { HOST, MEDIATOR, PUBLISHER, TERMS_DATE_LABEL } from "@/data/legal";

export const metadata: Metadata = { title: "Mentions légales" };

export default function LegalNoticePage() {
  return (
    <LegalLayout title="Mentions légales" updated={TERMS_DATE_LABEL}>
      <Clause id="editrice" title="Éditrice du site">
        <p>
          Le site HypHyp est édité par <Fill value={PUBLISHER.name} label="nom et prénom" />,{" "}
          <Fill value={PUBLISHER.status} label="statut juridique" />, nom commercial {PUBLISHER.brand}.
        </p>
        <ul className="mt-3">
          <li>
            SIRET : <Fill value={PUBLISHER.siret} label="SIRET" />
          </li>
          <li>
            Immatriculation : <Fill value={PUBLISHER.registry} label="immatriculation" />
          </li>
          <li>
            Adresse : <Fill value={PUBLISHER.address} label="adresse postale" />
          </li>
          <li>
            E-mail : <Fill value={PUBLISHER.email} label="e-mail" />
          </li>
          <li>
            Téléphone : <Fill value={PUBLISHER.phone} label="téléphone" />
          </li>
          <li>
            TVA : <Fill value={PUBLISHER.vat} label="mention TVA" />
          </li>
          <li>
            Directrice de la publication : <Fill value={PUBLISHER.publicationDirector} label="nom" />
          </li>
        </ul>
      </Clause>

      <Clause id="hebergeur" title="Hébergeur">
        <p>
          {HOST.name}, {HOST.address}, <a href={HOST.website}>{HOST.website.replace("https://", "")}</a>.
        </p>
      </Clause>

      <Clause id="mediation" title="Médiation de la consommation">
        <p>
          Médiateur de la consommation : <Fill value={MEDIATOR.name} label="nom du médiateur" />,{" "}
          <Fill value={MEDIATOR.website} label="site du médiateur" />. Les conditions de recours sont décrites à
          l’article 16 des <Link href="/cgv#reclamations">conditions générales de vente</Link>.
        </p>
      </Clause>

      <Clause id="nature" title="Nature des séances">
        <p>
          Les séances proposées relèvent du bien-être. Elles ne constituent ni un acte médical, ni un traitement, et ne
          remplacent pas l’avis d’un professionnel de santé. Ne les écoutez jamais en conduisant ou en utilisant une
          machine. Voir les <Link href="/informations-importantes">informations importantes</Link>.
        </p>
      </Clause>

      <Clause id="propriete" title="Propriété intellectuelle">
        <p>
          Les textes, séances audio, illustrations et éléments graphiques du site sont protégés par le droit d’auteur.
          Toute reproduction, même partielle, sans autorisation écrite préalable est interdite. Sauf mention contraire,
          ils appartiennent à l’éditrice. La photographie de la page « Qui suis-je » est de Zack Minor, publiée sous
          licence Unsplash.
        </p>
      </Clause>

      <Clause id="donnees" title="Données personnelles et cookies">
        <p>
          Le site ne dépose aucun cookie publicitaire ni de mesure d’audience. Le traitement de vos données est décrit
          dans la <Link href="/confidentialite">politique de confidentialité</Link>.
        </p>
      </Clause>
    </LegalLayout>
  );
}
