# HypHyp · Auto-hypnose ericksonienne

Site Next.js (App Router, TypeScript, Tailwind CSS 4) qui recommande et vend des parcours audio d'auto-hypnose à partir d'un court bilan.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de production + vérification TypeScript
```

## Variables d'environnement

| Variable | Rôle |
| --- | --- |
| `STRIPE_SECRET_KEY` | Active le paiement. Sans elle, `/api/checkout` répond 503 et l'interface affiche un message doux. |
| `NEXT_PUBLIC_SITE_URL` | URL publique, pour les redirections Stripe (sinon déduite de la requête). |

## Organisation

```
src/
├─ app/                       Routes (serveur par défaut)
│  ├─ page.tsx                Accueil
│  ├─ bilan/page.tsx          Questionnaire + résultats (lit ?objectif= pour pré-remplir Q1)
│  ├─ merci/, mentions-legales/
│  └─ api/checkout/route.ts   POST typé → session Stripe Checkout
├─ components/
│  ├─ AnamnesisWizard.tsx     Machine à états du bilan (étapes → prévention | résultats)
│  ├─ ResultDashboard.tsx     Assemble les blocs de la page de résultats
│  ├─ wizard/                 Étapes, choix, barre de progression, écran de prévention
│  ├─ result/                 Bilan, feuille de route, lecteur audio, avis, tarifs
│  ├─ home/                   Hero + onde respiratoire, sections de l'accueil
│  ├─ layout/                 En-tête collant, pied de page
│  └─ ui/                     Boutons, lien de retour
├─ data/                      Contenu éditable : thèmes, questions, offres (prix), avis,
│                             programs.ts = les vraies séances de chaque objectif
└─ lib/
   ├─ types.ts                Types du domaine, partagés front/back
   ├─ recommendationEngine.ts Règles de recommandation, fonctions pures
   ├─ checkout.ts             Contrat client ↔ API + validation de la requête
   ├─ server/payments.ts      Stripe (server-only)
   └─ audio/                  Paysage sonore Web Audio + hook de lecture
```

## Choix notables

- **Le filtre de sécurité (Q8) est posé en premier.** Répondre « oui » arrête le parcours immédiatement.
- **Aucune réponse de santé ne quitte le navigateur.** L'API de paiement ne reçoit que l'offre et les thèmes ; le prix est relu côté serveur dans `data/offers.ts`.
- **Q2 exclut l'objectif choisi en Q1**, et « Rien pour l'instant » (Q5) est exclusif des autres réponses.
- **Une seule version audio par séance**, qui mêle images, sons et sensations. Q7 (avec « Je ne sais pas ») sert à conseiller sur quoi poser son attention.
- **Autres formules** : sous l’offre recommandée, la personne peut acheter un autre protocole (`alternativeOffers` dans le moteur). Le Pack Combiné n’y apparaît que si un second objectif a été choisi.
- **Séances réelles** : `data/programs.ts` associe à chaque objectif ses 4 séances (Préparation, Libération, Ancrage, Renforcement), les 2 reprises dans l’Essentiel et le Combiné, et celle vendue seule. Les textes des protocoles ne sont pas dans le dépôt.
- **Bilan tabac** : si le tabac fait partie des objectifs, une étape de 6 questions (`data/tabac.ts`) classe la personne dans un profil (habitude, émotion, ambivalence, rechute). Les 4 audios tabac sont les mêmes pour tous, seul l’ordre change.
- **Objectif « Bien dans son corps »** (id `poids`) : pas de promesse de kilos, le but est de se sentir bien dans son corps quelle que soit sa corpulence. Les troubles alimentaires font partie du filtre de sécurité.
- **Pack Combiné** : 5 séances (2 par objectif + intégration en semaine 6), 6 avec la séance d'introduction pour les débutants.
- **Ambiance** : grain de papier global, disque sable qui respire dans le hero, dessins au trait par objectif (`components/decor`), cercle de respiration interactif et apparitions douces au défilement.
- **Animations** : l’onde, le disque, le cercle et les apparitions sont coupés si `prefers-reduced-motion` est actif.
- **Avis clients** : textes d'exemple, signalés à l'écran tant que `TESTIMONIALS_ARE_PLACEHOLDERS` vaut `true` dans `data/testimonials.ts`.

## Extrait audio

`public/audio/extrait-seance.mp3` (≈ 2 min 30) est généré par `audio-src/build_extrait.py` à partir de `audio-src/script-extrait.txt` :
voix de synthèse [Piper](https://github.com/rhasspy/piper), voix française « siwis » (licence CC-BY 4.0, à créditer), adoucie avec ffmpeg, mixée avec un fond sonore qui respire sur 10 s.
Pour passer à une voix humaine ou à une autre synthèse, enregistrez `voix.wav` puis lancez le script avec `--voice-wav voix.wav`.
