import type { ReactNode } from "react";

export function Question({
  title,
  hint,
  optional = false,
  children,
}: {
  title: string;
  hint?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <fieldset className="mt-12 first:mt-0">
      <legend className="font-serif text-2xl leading-snug text-ink sm:text-[1.65rem]">
        {title}
        {optional && <span className="ml-2 align-middle font-sans text-xs uppercase tracking-widest text-ink-soft">facultatif</span>}
      </legend>
      {hint && <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">{hint}</p>}
      <div className="mt-5">{children}</div>
    </fieldset>
  );
}
