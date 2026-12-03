import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";

export function ClosingCta() {
  return (
    <section aria-label="Faire le bilan" className="shell section-y">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <p className="max-w-lg font-serif text-2xl leading-snug">
          Prêt·e à voir ce qui vous conviendrait&nbsp;? Le bilan ne vous engage à rien.
        </p>
        <ButtonLink href="/bilan" className="shrink-0">
          Faire mon bilan <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
        </ButtonLink>
      </div>
    </section>
  );
}
