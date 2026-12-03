import type { Metadata } from "next";
import Link from "next/link";

import { Clause, Fill, LegalLayout } from "@/components/legal/LegalLayout";
import { EMAIL_PROVIDER, HOST, PUBLISHER, TERMS_DATE_LABEL } from "@/data/legal";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Quelles données HypHyp traite, pourquoi, combien de temps, et comment exercer vos droits.",
};

const TOC = [
  { id: "responsable", label: "Qui est responsable" },
  { id: "bilan", label: "Le bilan reste chez vous" },
  { id: "traitements", label: "Données traitées et pourquoi" },
  { id: "objectif", label: "Votre objectif, une donnée sensible" },
  { id: "destinataires", label: "Qui reçoit vos données" },
  { id: "transferts", label: "Transferts hors de l’Union européenne" },
  { id: "cookies", label: "Cookies" },
  { id: "droits", label: "Vos droits" },
  { id: "securite", label: "Sécurité" },
  { id: "modifications", label: "Modifications" },
];

export default function PrivacyPage() {
  const email = <Fill value={PUBLISHER.email} label="e-mail de contact" />;

  return (
    <LegalLayout title="Politique de confidentialité" updated={TERMS_DATE_LABEL} toc={TOC}>
      <p>
        Cette page explique, simplement, ce que deviennent vos données quand vous utilisez HypHyp. Elle applique le
        Règlement général sur la protection des données (RGPD) et la loi Informatique et Libertés.
      </p>

      <Clause id="responsable" n={1} title="Qui est responsable de vos données">
        <p>
          <Fill value={PUBLISHER.name} label="nom et prénom" /> ({PUBLISHER.brand}),{" "}
          <Fill value={PUBLISHER.address} label="adresse postale" />, joignable à {email}. C’est à cette adresse que
          vous pouvez poser toute question et exercer vos droits.
        </p>
      </Clause>

      <Clause id="bilan" n={2} title="Le bilan reste dans votre navigateur">
        <p>
          Les réponses que vous donnez au bilan (votre situation, votre ressenti, d’éventuelles contre-indications) sont{" "}
          <strong>traitées uniquement dans votre navigateur</strong>, pour calculer la proposition affichée. Elles ne
          sont ni envoyées à nos serveurs, ni enregistrées sur votre appareil : elles disparaissent quand vous fermez ou
          rechargez la page. Nous n’y avons donc jamais accès.
        </p>
        <p>
          La proposition calculée par le bilan est une simple suggestion, sans effet juridique pour vous : vous restez
          libre de choisir une autre offre.
        </p>
      </Clause>

      <Clause id="traitements" n={3} title="Les données que nous traitons, et pourquoi">
        <div className="table-scroll mt-2">
          <table>
            <thead>
              <tr>
                <th scope="col">Pourquoi</th>
                <th scope="col">Quelles données</th>
                <th scope="col">Base légale</th>
                <th scope="col">Combien de temps</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Prendre et payer votre commande, vous livrer vos séances</td>
                <td>
                  Adresse e-mail, nom figurant sur le moyen de paiement, pays, offre, objectif choisi, montant, date
                </td>
                <td>Exécution du contrat ; pour l’objectif, votre consentement exprès (voir article 4)</td>
                <td>Pendant la durée d’accès aux séances, puis archivage pour la durée légale ci-dessous</td>
              </tr>
              <tr>
                <td>Tenir la comptabilité</td>
                <td>Factures et pièces de la commande</td>
                <td>Obligation légale</td>
                <td>10 ans (article L123-22 du Code de commerce)</td>
              </tr>
              <tr>
                <td>Prouver les acceptations données lors de la commande</td>
                <td>Version des CGV acceptée, accès immédiat demandé et renonciation au droit de rétractation, date</td>
                <td>Intérêt légitime (se défendre en cas de litige) et obligation légale</td>
                <td>5 ans après la commande (prescription)</td>
              </tr>
              <tr>
                <td>Répondre à vos messages, réclamations et demandes de réorientation</td>
                <td>Adresse e-mail, contenu de vos messages</td>
                <td>Exécution du contrat ; intérêt légitime</td>
                <td>3 ans après notre dernier échange</td>
              </tr>
              <tr>
                <td>Faire fonctionner et sécuriser le site</td>
                <td>Adresse IP, type de navigateur, pages demandées (journaux techniques de l’hébergeur)</td>
                <td>Intérêt légitime (sécurité, prévention des abus)</td>
                <td>Durée courte fixée par l’hébergeur, au plus 12 mois</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Nous n’utilisons pas vos données à des fins publicitaires, nous ne les vendons pas et nous ne vous envoyons
          pas de lettre d’information sans votre accord préalable.
        </p>
      </Clause>

      <Clause id="objectif" n={4} title="Votre objectif : une donnée sensible, traitée avec votre accord">
        <p>
          L’objectif associé à votre commande (par exemple « Sommeil » ou « Arrêt du tabac ») peut révéler une
          information sur votre santé. Nous le traitons donc comme une <strong>donnée de santé</strong>, sur la base de
          votre <strong>consentement exprès</strong> (article 9.2.a du RGPD), que vous donnez en cochant une case dédiée
          avant le paiement. Il sert uniquement à vous livrer les bonnes séances et à traiter une éventuelle demande de
          réorientation.
        </p>
        <p>
          Sans cet accord, nous ne pouvons pas savoir quelles séances vous livrer : la commande ne peut donc pas être
          passée. Vous pouvez retirer votre consentement à tout moment en écrivant à {email} ; nous cessons alors
          d’utiliser cette information, sauf ce que nous devons conserver au titre de nos obligations comptables
          (l’intitulé de la commande). Le retrait ne remet pas en cause ce qui a été fait avant.
        </p>
      </Clause>

      <Clause id="destinataires" n={5} title="Qui reçoit vos données">
        <p>
          Vos données sont accessibles à la praticienne qui édite le site, et à des prestataires qui agissent pour son
          compte, chacun pour ce qui le concerne :
        </p>
        <ul className="mt-3">
          <li>
            <strong>Stripe</strong> (Stripe Payments Europe Ltd, Irlande), pour le paiement. Stripe agit aussi en tant
            que responsable de traitement distinct pour ses propres obligations (lutte contre la fraude et le
            blanchiment) : voir sa politique de confidentialité sur stripe.com.
          </li>
          <li>
            <strong>{HOST.name}</strong> (États-Unis), hébergement du site.
          </li>
          <li>
            <strong>
              <Fill value={EMAIL_PROVIDER} label="prestataire d’envoi des e-mails" />
            </strong>
            , envoi des e-mails de livraison et de confirmation.
          </li>
        </ul>
        <p>
          Ces prestataires sont liés par un contrat qui encadre la protection de vos données. Vos données peuvent aussi
          être communiquées aux autorités, si la loi l’exige.
        </p>
      </Clause>

      <Clause id="transferts" n={6} title="Transferts hors de l’Union européenne">
        <p>
          Certains prestataires, comme {HOST.name} et le groupe Stripe, peuvent traiter des données aux États-Unis. Ces
          transferts sont encadrés par la décision d’adéquation de la Commission européenne relative au cadre de
          protection des données UE–États-Unis, pour les entreprises certifiées, ou à défaut par les clauses
          contractuelles types adoptées par la Commission européenne. Vous pouvez en obtenir une copie en écrivant à{" "}
          {email}.
        </p>
      </Clause>

      <Clause id="cookies" n={7} title="Cookies">
        <p>
          Le site HypHyp ne dépose <strong>aucun cookie publicitaire, de réseau social ni de mesure d’audience</strong>,
          et les polices de caractères sont hébergées sur le site lui-même. C’est pourquoi aucun bandeau de cookies ne
          vous est présenté.
        </p>
        <p>
          Au moment du paiement, la page sécurisée de Stripe utilise des cookies strictement nécessaires au paiement et
          à la prévention de la fraude, qui ne requièrent pas votre consentement. Si nous ajoutions un jour un outil de
          mesure d’audience ou d’autres traceurs non essentiels, nous vous demanderions d’abord votre accord.
        </p>
      </Clause>

      <Clause id="droits" n={8} title="Vos droits">
        <p>
          Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, de portabilité et
          d’opposition sur vos données, du droit de retirer votre consentement à tout moment, et du droit de définir des
          directives sur le sort de vos données après votre décès. Écrivez à {email}. Nous répondons dans un délai d’un
          mois. Nous pouvons vous demander de confirmer votre identité, par exemple en écrivant depuis l’adresse e-mail
          utilisée pour la commande.
        </p>
        <p>
          Si vous estimez, après nous avoir contactés, que vos droits ne sont pas respectés, vous pouvez adresser une
          réclamation à la CNIL (<a href="https://www.cnil.fr/fr/plaintes">cnil.fr/fr/plaintes</a>).
        </p>
      </Clause>

      <Clause id="securite" n={9} title="Sécurité">
        <p>
          Le site est servi exclusivement en HTTPS. Les données de carte bancaire sont saisies sur la page de Stripe et
          ne nous sont jamais transmises. Les accès aux outils de gestion sont protégés par une authentification
          renforcée.
        </p>
      </Clause>

      <Clause id="modifications" n={10} title="Modifications">
        <p>
          Cette politique peut évoluer, notamment si nous changeons de prestataire. La date de mise à jour figure en
          haut de la page. Voir aussi les <Link href="/mentions-legales">mentions légales</Link> et les{" "}
          <Link href="/cgv">conditions générales de vente</Link>.
        </p>
      </Clause>
    </LegalLayout>
  );
}
