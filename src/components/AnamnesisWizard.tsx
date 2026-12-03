"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ResultDashboard } from "@/components/ResultDashboard";
import { WellbeingNotice } from "@/components/ui/WellbeingNotice";
import { BackHomeLink } from "@/components/ui/BackHomeLink";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/wizard/ProgressBar";
import { PreventionNotice } from "@/components/wizard/PreventionNotice";
import { STEPS, type UpdateAnswer, type UpdateTabac } from "@/components/wizard/steps";
import { finalizeAnswers, recommend } from "@/lib/recommendationEngine";
import type { DraftAnswers, Recommendation, ThemeId } from "@/lib/types";

type Recommended = Extract<Recommendation, { status: "recommended" }>;

type View = { kind: "steps"; index: number } | { kind: "prevention" } | { kind: "result"; recommendation: Recommended };

export function AnamnesisWizard({ initialGoal }: { initialGoal?: ThemeId }) {
  const [draft, setDraft] = useState<DraftAnswers>(() => (initialGoal ? { primaryGoal: initialGoal } : {}));
  const [view, setView] = useState<View>({ kind: "steps", index: 0 });
  const headingRef = useRef<HTMLHeadingElement>(null);

  // À chaque changement d'écran : on remonte et on place le focus sur le titre,
  // pour que la navigation au clavier et les lecteurs d'écran suivent.
  const viewKey = view.kind === "steps" ? `step-${view.index}` : view.kind;
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    const target = headingRef.current ?? document.querySelector<HTMLElement>("main h1");
    target?.focus({ preventScroll: true });
  }, [viewKey]);

  const update: UpdateAnswer = (key, value) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    // Le filtre de sécurité coupe le parcours tout de suite, sans attendre « Suivant ».
    if (key === "contraindication" && value === true) setView({ kind: "prevention" });
  };

  const updateTabac: UpdateTabac = (key, value) => {
    setDraft((prev) => ({ ...prev, tabac: { ...prev.tabac, [key]: value } }));
  };

  function restart() {
    setDraft({});
    setView({ kind: "steps", index: 0 });
  }

  if (view.kind === "prevention") {
    return (
      <PreventionNotice
        onBack={() => {
          setDraft((prev) => ({ ...prev, contraindication: undefined }));
          setView({ kind: "steps", index: 0 });
        }}
      />
    );
  }

  if (view.kind === "result") {
    return <ResultDashboard recommendation={view.recommendation} onRestart={restart} />;
  }

  // Le bilan tabac n'apparaît que si le tabac fait partie des objectifs.
  const steps = STEPS.filter((s) => s.isActive?.(draft) ?? true);
  const index = Math.min(view.index, steps.length - 1);
  const step = steps[index];
  const isLast = index === steps.length - 1;
  const canContinue = step.isComplete(draft);

  function next() {
    if (!canContinue) return;
    if (!isLast) {
      setView({ kind: "steps", index: index + 1 });
      return;
    }
    const answers = finalizeAnswers(draft);
    if (!answers) return;
    const recommendation = recommend(answers);
    setView(recommendation.status === "blocked" ? { kind: "prevention" } : { kind: "result", recommendation });
  }

  function previous() {
    if (index > 0) setView({ kind: "steps", index: index - 1 });
  }

  const StepComponent = step.Component;

  return (
    <div className="mx-auto max-w-2xl">
      <ProgressBar steps={steps.map((s) => s.label)} current={index} />

      <form
        className="mt-12"
        onSubmit={(event) => {
          event.preventDefault();
          next();
        }}
      >
        <header className="mb-12">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="text-balance font-serif text-4xl font-light leading-tight outline-none sm:text-5xl"
          >
            {step.title}
          </h1>
          <p className="mt-3 text-ink-soft">{step.intro}</p>
        </header>

        <StepComponent draft={draft} update={update} updateTabac={updateTabac} />

        <div className="mt-14 flex items-center justify-between gap-4 border-t border-ink/10 pt-6">
          {index > 0 ? (
            <Button variant="ghost" onClick={previous} className="-ml-5">
              <ArrowLeft aria-hidden className="size-4" strokeWidth={1.75} /> Précédent
            </Button>
          ) : (
            <span />
          )}
          <Button type="submit" disabled={!canContinue}>
            {isLast ? "Voir mon parcours" : "Suivant"} <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
          </Button>
        </div>
      </form>

      <BackHomeLink className="mt-10" />
      <WellbeingNotice className="mt-10 border-t border-ink/10 pt-6" />
    </div>
  );
}
