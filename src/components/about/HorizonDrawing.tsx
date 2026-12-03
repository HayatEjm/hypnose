/**
 * Une femme de dos, face à l'horizon, au trait. Sert d'image tant qu'aucune
 * photo n'est fournie (voir `data/about.ts`). Hérite de `currentColor`.
 */
const LINE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};

export function HorizonDrawing({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 500" role="img" aria-label="Dessin : une femme de dos regarde l’horizon, au lever du soleil" className={className}>
      {/* Soleil qui affleure l'horizon */}
      <path d="M212 330a62 62 0 0 1 124 0Z" className="fill-sand" />
      {/* Horizon, interrompu par la silhouette */}
      <path {...LINE} d="M28 330c38-.6 76-.4 118 .3" />
      <path {...LINE} d="M252 330.2c40-.7 80-.5 120 .1" />
      <path {...LINE} d="M60 346c26-.4 52-.2 76 .4M268 347c28-.6 56-.4 82 .2" opacity=".45" />
      <path {...LINE} d="M96 360c16-.2 30 0 42 .4M278 361c18-.4 34-.2 48 .3" opacity=".3" />

      {/* Tête et cheveux qui tombent sur les épaules */}
      <path {...LINE} d="M199.6 166.5c11.6-.4 19.6 9 19.4 22.2-.2 9.6-3 18.4-1.6 28.6 1 7.4 4.6 13.4 3.4 20.2" />
      <path {...LINE} d="M199.6 166.5c-11.4.4-19.2 9.4-18.8 22.6.3 9.4 3.2 17.6 1.8 27.8-1 7.6-5 13.8-3.6 20.8" />
      <path {...LINE} d="M192 182c2.4 12 1.6 26-1.4 40M206 181c-1.6 13-.6 27 2.4 41" opacity=".5" />

      {/* Épaules, robe légère que le vent pousse un peu */}
      <path {...LINE} d="M179.2 238c-8.6 3-14.4 7.6-16 15.4-2.4 11.6-1.8 25.4 1 38.2" />
      <path {...LINE} d="M220.8 238c8.8 3 14.8 7.8 16.6 15.6 2.6 11.4 2 25 .4 37.8" />
      <path {...LINE} d="M186 300c4.6 1.6 9.6 2.2 14.4 2 5-.2 9.6-1 13.6-2.6" />
      <path {...LINE} d="M186.4 300.6c-8 26-17.4 58.6-24.4 91.4 18.6 4.4 39.4 5.6 60 3.4 13.8-1.6 27-4.6 38.4-9.2-11.6-28.4-29.6-58.4-46.8-86.4" />
      <path {...LINE} d="M199 318c-2 22-4.4 46-5.8 72M214 316c6.4 20.4 14.4 42.8 22.6 64" opacity=".45" />

      {/* Bras le long du corps */}
      <path {...LINE} d="M164.4 256c-3.8 18.8-5.6 39.6-4.2 58.6.4 5.2 2.4 8 5.4 8.6" />
      <path {...LINE} d="M235.8 256c4.2 18.4 6.4 39 5.4 58.4-.2 5.4-2 8.2-5 9" />

      {/* Jambes et appui */}
      <path {...LINE} d="M191.6 396.6c-.6 8.4-.8 16.6-.2 24.4M210.4 397.2c.8 8 1.2 16 .8 23.8" />
      <path {...LINE} d="M186 422.4c4.4.8 8.4.8 12.4 0M206.4 422.6c4.4.8 8.8.6 12.8-.4" />

      {/* Herbes au premier plan */}
      <path {...LINE} d="M40 438c60-3.4 132-4.4 204-3.2 40 .6 80 1.8 118 3.6" />
      <path {...LINE} d="M70 437c-2-9 0-17 5-24M78 436.6c2-7.4 6-13.4 11.6-17.6M300 437.4c1-8.6 4-15.6 9.4-21M314 438c-1.2-6.4.2-12.4 4-17" opacity=".6" />
    </svg>
  );
}
