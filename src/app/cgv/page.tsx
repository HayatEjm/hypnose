import type { Metadata } from "next";
import Link from "next/link";

import { Clause, Fill, LegalLayout } from "@/components/legal/LegalLayout";
import {
  MEDIATOR,
  ONLINE_ACCESS_MONTHS,
  PUBLISHER,
  REORIENTATION_DAYS,
  TERMS_DATE_LABEL,
  TERMS_VERSION,
} from "@/data/legal";
import { OFFERS, formatPrice } from "@/data/offers";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: "Les conditions de vente des séances audio HypHyp : commande, accès, rétractation, garanties.",
};

const TOC = [
  { id: "objet", label: "Objet et acceptation" },
  { id: "vendeuse", label: "Qui vend" },
  { id: "nature", label: "Nature des séances" },
  { id: "offres", label: "Les offres" },
  { id: "prix", label: "Prix" },
  { id: "commande", label: "Passer commande" },
  { id: "paiement", label: "Paiement" },
  { id: "acces", label: "Livraison et accès" },
  { id: "retractation", label: "Droit de rétractation" },
  { id: "reorientation", label: "Satisfait ou réorienté" },
  { id: "conformite", label: "Garantie légale de conformité" },
  { id: "licence", label: "Propriété intellectuelle et licence" },
  { id: "responsabilite", label: "Responsabilité" },
  { id: "donnees", label: "Données personnelles" },
  { id: "force-majeure", label: "Force majeure" },
  { id: "reclamations", label: "Réclamations et médiation" },
  { id: "droit", label: "Droit applicable et tribunaux" },
  { id: "modification", label: "Modification des CGV" },
  { id: "formulaire", label: "Annexe : formulaire de rétractation" },
];

const OFFER_LINES = [
  { id: "seance-unique", content: "1 séance audio, la séance clé de l’objectif choisi" },
  { id: "essentiel", content: "2 séances audio sur un objectif, rythme conseillé sur 2 semaines" },
  { id: "approfondi", content: "4 séances audio progressives sur un objectif, rythme conseillé sur 4 semaines" },
  {
    id: "combine",
    content: "2 séances par objectif sur deux objectifs, puis 1 séance d’intégration, rythme conseillé sur 6 semaines",
  },
] as const;

export default function TermsPage() {
  const email = <Fill value={PUBLISHER.email} label="e-mail de contact" />;

  return (
    <LegalLayout title="Conditions générales de vente" updated={TERMS_DATE_LABEL} toc={TOC}>
      <Clause id="objet" n={1} title="Objet et acceptation">
        <p>
          Les présentes conditions générales de vente (les « CGV ») régissent la vente, sur le site HypHyp (le « Site
          »), de séances audio d’auto-hypnose ericksonienne sous forme de fichiers numériques (les « Séances »), entre
          la vendeuse désignée à l’article 2 et toute personne physique qui achète à des fins personnelles, en dehors de
          toute activité professionnelle (la « Cliente » ou le « Client », ci-après « vous »).
        </p>
        <p>
          Les Séances sont réservées aux personnes majeures et capables de contracter. Elles ne sont pas conçues pour
          des mineurs.
        </p>
        <p>
          Avant de payer, vous cochez une case par laquelle vous déclarez avoir lu et accepté les présentes CGV. Les CGV
          applicables sont celles en vigueur au jour de votre commande (version {TERMS_VERSION}). Elles restent
          consultables à tout moment sur cette page et peuvent être enregistrées ou imprimées. Elles vous sont également
          adressées dans l’e-mail de confirmation de commande.
        </p>
      </Clause>

      <Clause id="vendeuse" n={2} title="Qui vend">
        <p>
          Les Séances sont vendues par <Fill value={PUBLISHER.name} label="nom et prénom" />,{" "}
          <Fill value={PUBLISHER.status} label="statut juridique" />, exerçant sous le nom commercial {PUBLISHER.brand},
          SIRET <Fill value={PUBLISHER.siret} label="SIRET" />,{" "}
          <Fill value={PUBLISHER.registry} label="immatriculation" />, dont l’adresse est{" "}
          <Fill value={PUBLISHER.address} label="adresse postale" /> (la « Vendeuse »).
        </p>
        <p>
          Vous pouvez la joindre par e-mail à {email} ou par téléphone au{" "}
          <Fill value={PUBLISHER.phone} label="numéro de téléphone" />. Les e-mails reçoivent une réponse dans un délai
          de 3 jours ouvrés.
        </p>
      </Clause>

      <Clause id="nature" n={3} title="Nature des séances : une pratique de bien-être">
        <p>
          Les Séances sont des exercices d’auto-hypnose et de relaxation guidée. Elles relèvent du{" "}
          <strong>bien-être</strong> et n’ont <strong>aucune visée médicale</strong>. Elles ne constituent ni un acte
          médical ou paramédical, ni un diagnostic, ni un traitement, ni une psychothérapie. Elles ne remplacent pas
          l’avis, le suivi ou le traitement d’un médecin ou d’un professionnel de santé. Ne modifiez ni n’arrêtez jamais
          un traitement sans l’avis de votre médecin.
        </p>
        <p>
          Les Séances sont <strong>déconseillées sans l’avis préalable d’un professionnel de santé</strong> aux
          personnes qui vivent : un trouble psychiatrique sévère non stabilisé (schizophrénie, psychose, trouble
          bipolaire en phase aiguë) ; un trouble du comportement alimentaire ; une épilepsie non équilibrée ; une
          période de crise (idées suicidaires, deuil très récent, choc traumatique en cours). Le bilan proposé sur le
          Site pose ces questions avant toute recommandation, et les{" "}
          <Link href="/informations-importantes">informations importantes</Link> les détaillent. Si l’une de ces
          situations vous concerne, ou en cas de doute, parlez-en à un professionnel de santé avant toute écoute. En cas
          de détresse, appelez le 3114 (prévention du suicide, 24 h/24) ou le 15.
        </p>
        <p>
          Les Séances induisent un état de détente profonde. Ne les écoutez{" "}
          <strong>jamais en conduisant, en utilisant une machine</strong> ou dans toute situation qui exige votre
          vigilance. Si une Séance fait remonter un malaise, arrêtez l’écoute : vous pouvez ouvrir les yeux et revenir à
          vous à tout moment.
        </p>
        <p>
          Les effets de l’auto-hypnose varient d’une personne à l’autre et dépendent notamment de votre implication et
          de la régularité de l’écoute. La Vendeuse s’engage à fournir des Séances conformes à leur description ; elle
          ne promet aucun résultat déterminé (par exemple un arrêt du tabac, une perte de poids ou la disparition d’une
          peur). Les témoignages éventuellement publiés reflètent des expériences individuelles.
        </p>
      </Clause>

      <Clause id="offres" n={4} title="Les offres">
        <p>
          Les caractéristiques essentielles de chaque offre (objectif, nombre de Séances, durée indicative, rythme
          d’écoute conseillé, prix) sont présentées sur le Site avant la commande. À la date des présentes, les offres
          sont les suivantes :
        </p>
        <div className="table-scroll mt-4">
          <table>
            <thead>
              <tr>
                <th scope="col">Offre</th>
                <th scope="col">Contenu</th>
                <th scope="col">Prix</th>
              </tr>
            </thead>
            <tbody>
              {OFFER_LINES.map((line) => (
                <tr key={line.id}>
                  <td>{OFFERS[line.id].name}</td>
                  <td>{line.content}</td>
                  <td className="whitespace-nowrap">{formatPrice(OFFERS[line.id].priceCents)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Chaque Séance dure de 20 à 30 minutes environ. Pour les personnes qui n’ont jamais pratiqué l’hypnose, une
          courte séance d’initiation peut être ajoutée sans supplément.
        </p>
        <p>
          Le bilan proposé sur le Site est un questionnaire d’orientation. La formule qu’il suggère est une simple
          recommandation : vous restez libre de choisir une autre offre. Le bilan n’est pas un examen et ne remplace pas
          un avis professionnel.
        </p>
        <p>
          <strong>Configuration nécessaire :</strong> un appareil capable de lire des fichiers audio MP3 (téléphone,
          ordinateur, tablette), une connexion à Internet pour le téléchargement et l’écoute en ligne, et de préférence
          un casque ou des écouteurs.
        </p>
      </Clause>

      <Clause id="prix" n={5} title="Prix">
        <p>
          Les prix sont indiqués en euros, toutes taxes comprises. <Fill value={PUBLISHER.vat} label="mention TVA" />.
          Aucuns frais de livraison ne s’appliquent. Le prix applicable est celui affiché au moment de la validation de
          la commande. La Vendeuse peut modifier ses prix à tout moment, sans effet sur les commandes déjà passées.
        </p>
      </Clause>

      <Clause id="commande" n={6} title="Passer commande">
        <p>Le contrat se conclut en ligne, en français, selon les étapes suivantes :</p>
        <ol className="mt-3">
          <li>vous choisissez une offre sur le Site, après le bilan ;</li>
          <li>
            vous cochez les cases qui recueillent votre acceptation des CGV, votre demande d’accès immédiat aux Séances
            avec renonciation au droit de rétractation (article 9) et votre accord pour l’enregistrement de l’objectif
            choisi (voir la <Link href="/confidentialite">politique de confidentialité</Link>) ;
          </li>
          <li>
            vous êtes dirigé·e vers la page de paiement sécurisée de notre prestataire Stripe, qui récapitule l’offre et
            son prix. Vous pouvez à ce stade vérifier votre commande, revenir en arrière pour corriger vos choix ou
            abandonner ;
          </li>
          <li>
            vous saisissez votre adresse e-mail et vos moyens de paiement, puis cliquez sur le bouton « Payer ».{" "}
            <strong>Ce clic vaut commande avec obligation de paiement</strong> et conclut le contrat.
          </li>
        </ol>
        <p>
          Dès le paiement accepté, vous recevez un e-mail de confirmation qui récapitule la commande, reprend votre
          demande d’accès immédiat et votre reconnaissance de la perte du droit de rétractation, et contient les CGV
          applicables (ou un lien vers leur version datée) ainsi que vos liens d’accès. Conservez-le : il fait foi de
          votre achat.
        </p>
        <p>
          Les données enregistrées par la Vendeuse et par Stripe constituent la preuve de la commande, de son contenu,
          de la date et des acceptations données. La Vendeuse conserve une trace de chaque commande pendant dix ans et
          vous pouvez en obtenir copie sur simple demande à {email}.
        </p>
        <p>
          La Vendeuse peut refuser une commande en cas de litige antérieur de paiement avec le même client ou de
          suspicion de fraude.
        </p>
      </Clause>

      <Clause id="paiement" n={7} title="Paiement">
        <p>
          Le paiement est exigible immédiatement, en une seule fois, par carte bancaire ou par les autres moyens
          proposés sur la page de paiement. Il est traité par Stripe, prestataire de services de paiement agréé. Les
          données de votre carte sont transmises directement à Stripe sous forme chiffrée ; la Vendeuse n’y a jamais
          accès et ne les conserve pas.
        </p>
      </Clause>

      <Clause id="acces" n={8} title="Livraison et accès aux séances">
        <p>
          Les Séances sont fournies sous forme numérique, sans support matériel. Dès la confirmation du paiement, et au
          plus tard dans les 24 heures, vous recevez à l’adresse e-mail indiquée lors du paiement un lien qui vous
          permet :
        </p>
        <ul className="mt-3">
          <li>de télécharger les fichiers MP3, que vous pouvez conserver sans limite de durée ;</li>
          <li>
            de les écouter en ligne, autant de fois que vous le souhaitez, pendant au moins {ONLINE_ACCESS_MONTHS} mois
            à compter de l’achat.
          </li>
        </ul>
        <p>
          Si vous ne recevez pas cet e-mail dans les 24 heures (pensez à vérifier vos courriers indésirables), écrivez à{" "}
          {email} : la Vendeuse vous renvoie vos accès. Si les Séances ne vous sont toujours pas fournies après que vous
          l’avez demandé, vous pouvez mettre fin au contrat et obtenir le remboursement intégral, dans les conditions
          prévues par le Code de la consommation.
        </p>
        <p>
          Il vous appartient de télécharger et de sauvegarder vos fichiers. Les liens sont personnels : ne les partagez
          pas.
        </p>
      </Clause>

      <Clause id="retractation" n={9} title="Droit de rétractation">
        <h3>Le principe</h3>
        <p>
          Pour un achat à distance, la loi vous accorde en principe un délai de 14 jours pour vous rétracter, sans avoir
          à vous justifier (article L221-18 du Code de la consommation).
        </p>
        <h3>L’exception pour un contenu numérique fourni immédiatement</h3>
        <p>
          Les Séances sont un contenu numérique fourni sans support matériel. Conformément à l’article L221-28, 13° du
          Code de la consommation, <strong>le droit de rétractation ne peut plus être exercé</strong> lorsque la
          fourniture des Séances a commencé, avant la fin du délai de 14 jours, après que vous avez :
        </p>
        <ul className="mt-3">
          <li>
            donné votre <strong>accord préalable et exprès</strong> pour que l’accès aux Séances vous soit fourni
            immédiatement après le paiement ;
          </li>
          <li>
            et <strong>reconnu que vous perdez ainsi votre droit de rétractation</strong>.
          </li>
        </ul>
        <p>
          Cet accord et cette reconnaissance sont recueillis par une case à cocher, non cochée par défaut, avant le
          paiement. Ils sont confirmés dans l’e-mail de confirmation de commande. Sans cette case cochée, la commande ne
          peut pas être passée.
        </p>
        <h3>Si votre droit de rétractation est maintenu</h3>
        <p>
          Si, pour une raison quelconque, ces conditions n’étaient pas réunies (par exemple si l’accès ne vous a pas
          encore été fourni, ou si la confirmation ne vous a pas été adressée), vous conservez votre droit de
          rétractation pendant 14 jours à compter de la conclusion du contrat. Pour l’exercer, adressez à {email}, avant
          l’expiration du délai, une déclaration dénuée d’ambiguïté exprimant votre volonté de vous rétracter, par
          exemple au moyen du formulaire figurant en annexe. La Vendeuse en accuse réception sans délai par e-mail. Elle
          vous rembourse la totalité des sommes versées au plus tard 14 jours après réception de votre décision, par le
          même moyen de paiement, sans frais.
        </p>
      </Clause>

      <Clause id="reorientation" n={10} title="Engagement « Satisfait ou réorienté »">
        <p>En plus de vos droits légaux, et sans les remplacer, la Vendeuse vous offre la possibilité suivante :</p>
        <div className="box">
          <p>
            Si, après avoir écouté la première Séance de votre achat, vous estimez que le protocole ne vous convient
            pas, vous pouvez, <strong>dans les {REORIENTATION_DAYS} jours suivant l’achat</strong>, demander par e-mail
            à {email} à l’<strong>échanger, sans frais, contre un autre protocole HypHyp</strong> de prix égal ou
            inférieur, de votre choix ou sur proposition de la praticienne après un court échange écrit.
          </p>
          <p>
            L’échange est possible <strong>une fois par commande</strong>. Vous pouvez aussi choisir un protocole de
            prix supérieur en réglant la différence. Les accès au nouveau protocole vous sont envoyés dans un délai de 3
            jours ouvrés à compter de votre demande.
          </p>
          <p>
            Cet engagement <strong>ne donne pas lieu à un remboursement en argent</strong>, ni total ni partiel (y
            compris lorsque le protocole choisi en échange coûte moins cher). Il ne s’applique pas en cas d’usage
            contraire à l’article 12 (partage, diffusion).
          </p>
        </div>
        <p>
          Cet engagement s’ajoute à la garantie légale de conformité (article 11) et ne la limite en rien : si une
          Séance est défectueuse ou ne correspond pas à sa description, vous bénéficiez des droits prévus par la loi, y
          compris, le cas échéant, d’un remboursement.
        </p>
      </Clause>

      <Clause id="conformite" n={11} title="Garantie légale de conformité">
        <p>
          La Vendeuse est tenue de fournir des Séances conformes au contrat et répond des défauts de conformité qui
          existent au moment de la fourniture et qui apparaissent dans un délai de deux ans à compter de celle-ci,
          conformément aux articles L224-25-12 et suivants du Code de la consommation. Il s’agit par exemple d’un
          fichier illisible, incomplet, ou d’une Séance qui ne correspond pas à sa description.
        </p>
        <p>
          En cas de défaut, signalez-le à {email}. Vous avez droit à la mise en conformité de la Séance (par exemple
          l’envoi d’un fichier correct), sans frais et dans un délai raisonnable. Si la mise en conformité est
          impossible, n’est pas faite dans un délai raisonnable, ou si le défaut est grave, vous pouvez obtenir une
          réduction du prix ou mettre fin au contrat et être remboursé·e. Pendant le délai de deux ans, vous n’avez pas
          à prouver que le défaut existait au moment de la fourniture.
        </p>
        <p>
          La garantie ne couvre pas un défaut causé par votre matériel ou votre connexion, lorsque la configuration
          nécessaire indiquée à l’article 4 vous a été communiquée.
        </p>
      </Clause>

      <Clause id="licence" n={12} title="Propriété intellectuelle et licence d’écoute">
        <p>
          Les Séances (textes, voix, musiques, montage), ainsi que les textes, visuels et éléments du Site, sont des
          œuvres protégées par le Code de la propriété intellectuelle et appartiennent à la Vendeuse ou à ses ayants
          droit.
        </p>
        <p>
          L’achat vous confère une <strong>licence d’utilisation personnelle</strong>, non exclusive, non cessible et
          pour toute la durée des droits d’auteur : vous pouvez écouter les Séances autant de fois que vous le
          souhaitez, sur vos propres appareils, pour votre usage privé et dans le cercle de votre famille.
        </p>
        <p>Sauf accord écrit préalable de la Vendeuse, il est interdit notamment :</p>
        <ul className="mt-3">
          <li>de partager, revendre, louer, prêter ou transmettre les fichiers ou les liens d’accès à des tiers ;</li>
          <li>de diffuser les Séances en public, en ligne (réseaux sociaux, plateformes, sites) ou en groupe ;</li>
          <li>
            d’utiliser les Séances dans un cadre professionnel, par exemple avec vos propres clients ou patients ;
          </li>
          <li>de les modifier, de les découper ou d’en retranscrire le texte pour le réutiliser ;</li>
          <li>de les utiliser pour entraîner ou alimenter un système d’intelligence artificielle.</li>
        </ul>
        <p>
          Toute reproduction ou diffusion non autorisée constitue une contrefaçon (articles L122-4 et L335-2 du Code de
          la propriété intellectuelle).
        </p>
      </Clause>

      <Clause id="responsabilite" n={13} title="Responsabilité">
        <p>
          La Vendeuse est responsable de la bonne exécution du contrat, conformément à la loi. Elle est tenue d’une
          obligation de moyens quant aux effets des Séances, qui dépendent de chaque personne (article 3).
        </p>
        <p>
          Sa responsabilité ne peut pas être engagée lorsque l’inexécution ou le dommage est imputable à votre fait,
          notamment une écoute en conduisant ou en utilisant une machine, une écoute malgré une situation de
          contre-indication décrite à l’article 3, l’arrêt d’un traitement médical sans avis de votre médecin, ou un
          usage contraire aux présentes CGV ; au fait imprévisible et insurmontable d’un tiers ; ou à un cas de force
          majeure.
        </p>
        <p>
          Aucune stipulation des présentes CGV n’a pour effet d’exclure ou de limiter la responsabilité de la Vendeuse
          dans les cas où la loi l’interdit, en particulier en cas de dommage corporel, de faute lourde ou
          intentionnelle, ou de manquement à ses obligations légales, ni de réduire vos droits à réparation.
        </p>
      </Clause>

      <Clause id="donnees" n={14} title="Données personnelles">
        <p>
          Les réponses au bilan restent dans votre navigateur et ne sont pas transmises à la Vendeuse. Les données
          nécessaires à la commande sont traitées selon la{" "}
          <Link href="/confidentialite">politique de confidentialité</Link>, qui décrit vos droits et la manière de les
          exercer.
        </p>
      </Clause>

      <Clause id="force-majeure" n={15} title="Force majeure">
        <p>
          Aucune des parties n’est responsable d’un retard ou d’une inexécution dû à un cas de force majeure au sens de
          l’article 1218 du Code civil (par exemple une panne générale des réseaux ou de l’hébergeur). Si l’empêchement
          est définitif ou dure plus de 30 jours, chaque partie peut mettre fin au contrat ; les sommes versées pour des
          Séances non fournies vous sont alors remboursées.
        </p>
      </Clause>

      <Clause id="reclamations" n={16} title="Réclamations et médiation de la consommation">
        <p>
          Pour toute question ou réclamation, écrivez d’abord à {email}. La Vendeuse s’efforce d’y répondre dans les 3
          jours ouvrés.
        </p>
        <p>
          Si le désaccord persiste, vous pouvez recourir gratuitement au médiateur de la consommation dont relève la
          Vendeuse, conformément aux articles L611-1 et suivants du Code de la consommation :{" "}
          <Fill value={MEDIATOR.name} label="nom du médiateur" />,{" "}
          <Fill value={MEDIATOR.address} label="adresse du médiateur" />,{" "}
          <Fill value={MEDIATOR.website} label="site internet du médiateur" />. Vous devez au préalable avoir adressé
          une réclamation écrite à la Vendeuse, et saisir le médiateur dans le délai d’un an à compter de cette
          réclamation. Le recours à la médiation est facultatif : vous pouvez aussi saisir directement les tribunaux.
        </p>
      </Clause>

      <Clause id="droit" n={17} title="Droit applicable et tribunaux compétents">
        <p>
          Les présentes CGV sont soumises au droit français. Si vous résidez dans un autre pays de l’Union européenne,
          ce choix ne vous prive pas de la protection que vous assurent les dispositions impératives de la loi de votre
          pays de résidence.
        </p>
        <p>
          En cas de litige, et à défaut de solution amiable, vous pouvez saisir à votre choix, outre l’une des
          juridictions territorialement compétentes en vertu du Code de procédure civile, la juridiction du lieu où vous
          demeuriez au moment de la conclusion du contrat ou de la survenance du fait dommageable (article R631-3 du
          Code de la consommation).
        </p>
      </Clause>

      <Clause id="modification" n={18} title="Modification des CGV">
        <p>
          La Vendeuse peut modifier les présentes CGV. Chaque version est datée. La version applicable à votre achat est
          celle que vous avez acceptée au moment de la commande, dont la date est enregistrée avec celle-ci.
        </p>
      </Clause>

      <Clause id="formulaire" title="Annexe : modèle de formulaire de rétractation">
        <p>
          À utiliser uniquement si votre droit de rétractation est maintenu (article 9). Complétez et renvoyez ce
          formulaire à {email}.
        </p>
        <div className="box">
          <p>
            À l’attention de <Fill value={PUBLISHER.name} label="nom et prénom" /> ({PUBLISHER.brand}),{" "}
            <Fill value={PUBLISHER.address} label="adresse postale" />, {email} :
          </p>
          <p>
            Je vous notifie par la présente ma rétractation du contrat portant sur la fourniture du contenu numérique
            ci-dessous :
          </p>
          <ul className="mt-3">
            <li>Offre commandée : ……………………</li>
            <li>Commandée le : ……………………</li>
            <li>Nom : ……………………</li>
            <li>Adresse e-mail utilisée pour la commande : ……………………</li>
            <li>Date : ……………………</li>
          </ul>
        </div>
      </Clause>
    </LegalLayout>
  );
}
