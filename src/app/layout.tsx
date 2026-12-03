import type { Metadata, Viewport } from "next";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "HypHyp · Auto-hypnose ericksonienne",
    template: "%s · HypHyp",
  },
  description:
    "Des séances audio d’auto-hypnose ericksonienne, choisies à partir d’un court bilan. Stress, sommeil, tabac, confiance, bien-être dans son corps, phobies.",
};

export const viewport: Viewport = {
  themeColor: "#f7faf9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body className="flex min-h-svh flex-col">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:px-3 focus:py-2"
        >
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <div aria-hidden className="paper-grain pointer-events-none fixed inset-0 z-[70] opacity-[0.18] mix-blend-multiply" />
      </body>
    </html>
  );
}
