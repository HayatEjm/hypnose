import { TESTIMONIALS_ARE_PLACEHOLDERS, testimonialsFor } from "@/data/testimonials";
import type { ThemeId } from "@/lib/types";

export function Testimonials({ theme }: { theme: ThemeId }) {
  const items = testimonialsFor(theme);
  return (
    <div>
      <h3 className="font-serif text-2xl">Ils ont écouté avant vous</h3>
      {TESTIMONIALS_ARE_PLACEHOLDERS && (
        <p className="mt-1 text-xs text-ink-soft/80">Témoignages d’exemple, en attendant les vôtres.</p>
      )}
      <ul className="mt-6 space-y-7">
        {items.map((t) => (
          <li key={t.author}>
            <blockquote className="font-serif text-lg leading-snug text-ink">
              <span aria-hidden className="mr-1 text-sage">«</span>
              {t.quote}
              <span aria-hidden className="ml-1 text-sage">»</span>
            </blockquote>
            <p className="mt-2 text-sm text-ink-soft">
              {t.author}, {t.context}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
