import type { Metadata } from "next";
import { Suspense } from "react";

import { AnamnesisWizard } from "@/components/AnamnesisWizard";
import { THEME_IDS, type ThemeId } from "@/lib/types";

export const metadata: Metadata = {
  title: "Votre bilan",
  description: "Huit questions pour trouver le parcours d’auto-hypnose qui vous correspond.",
};

function parseGoal(value: string | string[] | undefined): ThemeId | undefined {
  return typeof value === "string" && (THEME_IDS as readonly string[]).includes(value) ? (value as ThemeId) : undefined;
}

/** Lit `?objectif=…` (lien depuis la liste des objectifs) pour pré-remplir Q1. */
async function Wizard({ searchParams }: { searchParams: PageProps<"/bilan">["searchParams"] }) {
  const { objectif } = await searchParams;
  return <AnamnesisWizard initialGoal={parseGoal(objectif)} />;
}

export default function BilanPage({ searchParams }: PageProps<"/bilan">) {
  return (
    <div className="px-5 py-12 sm:px-8 sm:py-16">
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <Wizard searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
