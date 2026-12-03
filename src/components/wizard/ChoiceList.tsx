"use client";

import type { ReactNode } from "react";

export interface ChoiceOption<V extends string> {
  value: V;
  label: string;
  hint?: string;
  /** Petit texte aligné à droite (ex. « 5 à 7 / 10 »). */
  aside?: string;
}

interface RowProps {
  type: "radio" | "checkbox";
  name: string;
  checked: boolean;
  onChange: () => void;
  option: ChoiceOption<string>;
}

function Indicator({ type, checked }: { type: RowProps["type"]; checked: boolean }) {
  const shape = type === "radio" ? "rounded-full" : "rounded-[4px]";
  return (
    <span
      aria-hidden
      className={`mt-1 grid size-[1.1rem] shrink-0 place-items-center border transition-colors ${shape} ${
        checked ? "border-sage bg-sage" : "border-ink/30 bg-white group-hover:border-ink/60"
      }`}
    >
      {checked &&
        (type === "radio" ? (
          <span className="size-1.5 rounded-full bg-paper" />
        ) : (
          <svg viewBox="0 0 12 12" className="size-2.5 text-paper">
            <path d="M2 6.5 4.8 9 10 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ))}
    </span>
  );
}

function Row({ type, name, checked, onChange, option }: RowProps) {
  return (
    <label
      className={`group relative flex cursor-pointer gap-4 border-l-2 px-4 py-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sage ${
        checked ? "border-sage bg-white" : "border-transparent hover:bg-white/60"
      }`}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} className="sr-only" />
      <Indicator type={type} checked={checked} />
      <span className="flex-1">
        <span className="block text-[1.02rem] text-ink">{option.label}</span>
        {option.hint && <span className="mt-0.5 block text-sm leading-relaxed text-ink-soft">{option.hint}</span>}
      </span>
      {option.aside && <span className="font-serif text-sm italic text-ink-soft">{option.aside}</span>}
    </label>
  );
}

function ListFrame({ columns, children }: { columns: 1 | 2; children: ReactNode }) {
  return (
    <div
      className={`grid border-y border-ink/10 ${
        columns === 2 ? "sm:grid-cols-2 sm:gap-x-6 [&>*]:border-b [&>*]:border-ink/10" : "divide-y divide-ink/10"
      }`}
    >
      {children}
    </div>
  );
}

export function SingleChoice<V extends string>({
  name,
  options,
  value,
  onChange,
  columns = 1,
}: {
  name: string;
  options: readonly ChoiceOption<V>[];
  value: V | undefined;
  onChange: (value: V) => void;
  columns?: 1 | 2;
}) {
  return (
    <ListFrame columns={columns}>
      {options.map((option) => (
        <Row
          key={option.value}
          type="radio"
          name={name}
          option={option}
          checked={value === option.value}
          onChange={() => onChange(option.value)}
        />
      ))}
    </ListFrame>
  );
}

export function MultiChoice<V extends string>({
  name,
  options,
  values,
  onToggle,
}: {
  name: string;
  options: readonly ChoiceOption<V>[];
  values: readonly V[];
  onToggle: (value: V) => void;
}) {
  return (
    <ListFrame columns={1}>
      {options.map((option) => (
        <Row
          key={option.value}
          type="checkbox"
          name={name}
          option={option}
          checked={values.includes(option.value)}
          onChange={() => onToggle(option.value)}
        />
      ))}
    </ListFrame>
  );
}
