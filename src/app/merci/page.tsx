import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Merci", robots: { index: false } };

export default function ThanksPage() {
  return (
    <section className="mx-auto flex min-h-[70svh] max-w-xl flex-col justify-center px-5 py-16 sm:px-8">
      <p className="eyebrow">Paiement confirmé</p>
      <h1 className="mt-4 font-serif text-5xl font-light leading-tight">C’est noté. Prenez votre temps.</h1>
      <p className="mt-6 text-lg leading-relaxed text-ink-soft">
        Vous allez recevoir un e-mail avec l’accès à vos séances. Choisissez un moment où personne ne vous
        attend, installez-vous, et commencez par la première.
      </p>
      <ButtonLink href="/" variant="outline" className="mt-10 self-start">
        <ArrowLeft aria-hidden className="size-4" strokeWidth={1.75} /> Retour à l’accueil
      </ButtonLink>
    </section>
  );
}
