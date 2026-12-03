/**
 * Petits dessins au trait, tracés à la main (chemins légèrement irréguliers),
 * un par thématique. Ils héritent de `currentColor`.
 */
import type { ThemeId } from "@/lib/types";

const COMMON = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};

const DRAWINGS: Record<ThemeId, React.ReactNode> = {
  // Ronds dans l'eau
  stress: (
    <>
      <path {...COMMON} d="M32 30.5c2.6-.2 4.3 1.4 4.1 3.4-.2 2.1-2.3 3.2-4.4 3-2.3-.2-3.8-1.8-3.6-3.6.2-1.6 1.7-2.7 3.9-2.8Z" />
      <path {...COMMON} d="M31.6 24.2c6.4-.4 11.3 3.4 11.1 9.3-.2 5.6-5.4 9.4-11.5 9.1-6-.3-10.5-4.3-10.2-9.4.3-5.1 4.6-8.7 10.6-9Z" />
      <path {...COMMON} d="M31 17.4c10.6-.6 19 5.6 18.6 15.8-.4 9.6-9 15.9-19.2 15.4-9.8-.5-17-7.1-16.6-15.8.4-8.9 7.6-14.9 17.2-15.4Z" opacity=".55" />
    </>
  ),
  // Croissant de lune et une étoile
  sommeil: (
    <>
      <path {...COMMON} d="M38.5 14.5c-9.8 1.6-15.6 10.4-13.6 19.6 2 9.4 11.7 14.6 20.6 11.3-3.8 5.3-10.6 8-17.3 6.7C18 50.2 11.9 40.4 14.3 30.4c2.4-10.1 13.4-17.6 24.2-15.9Z" />
      <path {...COMMON} d="M46 19.5v5.2M43.4 22.1h5.2" />
    </>
  ),
  // Une pousse qui sort de terre
  tabac: (
    <>
      <path {...COMMON} d="M14 48.5c6.2-1.2 12.8-1.4 18.2-1.1 6.3.3 11.5 1 17.8 1.3" />
      <path {...COMMON} d="M32.2 47.4c-.4-7.3.2-14.6 1.6-21.5" />
      <path {...COMMON} d="M33.6 30.6c-6.8.4-11.4-3.6-12.6-10.2 6.9-.8 11.6 3.1 12.6 10.2Z" />
      <path {...COMMON} d="M33.4 25.4c3.2-6.4 8.6-9.2 14.7-8.4-1.6 6.6-7.3 9.6-14.7 8.4Z" />
    </>
  ),
  // Une pierre posée, stable
  confiance: (
    <>
      <path {...COMMON} d="M17.5 46.8c-2.6-6.5 2.4-14.9 11.6-17.4 9.8-2.6 18.4 1.9 19.2 9.2.6 5.4-2.8 8.4-8.9 8.7-6.8.3-14.6.4-21.9-.5Z" />
      <path {...COMMON} d="M26.4 28.8c-.9-4.2 2.3-8.3 7.1-8.8 4.6-.5 8.1 2.1 8.1 5.8 0 2.3-1.1 3.6-3.3 4.3" />
      <path {...COMMON} d="M11 49.2c13.6.8 28.6.6 42.4-.3" opacity=".55" />
    </>
  ),
  // Un bol
  poids: (
    <>
      <path {...COMMON} d="M13.5 30.2c12.4 1.2 24.8 1.1 37-.2-.6 9.8-7.5 17.4-18.3 17.6-11 .2-17.9-7.4-18.7-17.4Z" />
      <path {...COMMON} d="M24.6 48.8c5.2.6 10.2.6 15.2-.1" />
      <path {...COMMON} d="M27 24.5c-1.4-2.4.6-4.2-.6-6.6M33 23.8c-1.5-2.6.7-4.6-.6-7.2M38.8 24.6c-1.2-2.2.5-3.8-.5-6" opacity=".55" />
    </>
  ),
  // Un oiseau qui s'envole
  phobie: (
    <>
      <path {...COMMON} d="M12.5 36.4c5.6-6.2 12.8-7.3 19.4-2 2.6-9 10.5-14.6 19.6-13.4-5.8 2.2-9.8 6.6-11.3 12.6" />
      <path {...COMMON} d="M31.9 34.4c1.4 3.6 4.4 6 8.6 6.6" />
      <path {...COMMON} d="M15 48.2c4.8-.7 9.8-.8 14.4-.3M35.5 47.6c3.4-.3 6.8-.2 10.2.4" opacity=".55" />
    </>
  ),
};

export function ThemeDrawing({ theme, className = "" }: { theme: ThemeId; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      {DRAWINGS[theme]}
    </svg>
  );
}

/** Trois galets empilés, posés sur une ligne d'eau. Pour les grandes sections. */
export function Pebbles({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 220" aria-hidden className={className}>
      <path {...COMMON} d="M48 186c-6-16 10-32 44-36 36-4 64 6 66 24 2 13-10 20-38 21-26 1-54 1-72-9Z" />
      <path {...COMMON} d="M66 148c-4-14 10-26 34-28 26-2 44 7 44 20 0 9-8 13-28 14-20 1-40 2-50-6Z" />
      <path {...COMMON} d="M82 118c-2-11 7-19 20-20 15-1 25 5 25 14 0 7-6 10-18 10-11 0-21 1-27-4Z" />
      <path {...COMMON} d="M18 202c30 4 72 5 116 2 18-1 34-3 50-5" opacity=".5" />
      <path {...COMMON} d="M40 212c22 2 52 2 80 0" opacity=".3" />
    </svg>
  );
}
