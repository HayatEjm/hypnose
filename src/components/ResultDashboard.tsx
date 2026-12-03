"use client";

import { TriangleAlert } from "lucide-react";

import { AudioPreview } from "@/components/result/AudioPreview";
import { Pricing } from "@/components/result/Pricing";
import { Roadmap } from "@/components/result/Roadmap";
import { Summary } from "@/components/result/Summary";
import { Testimonials } from "@/components/result/Testimonials";
import type { Recommendation } from "@/lib/types";

type Recommended = Extract<Recommendation, { status: "recommended" }>;

export function ResultDashboard({ recommendation, onRestart }: { recommendation: Recommended; onRestart: () => void }) {
  const { answers, offer, sessions, inductionNote, tabacProfile } = recommendation;

  return (
    <div className="mx-auto max-w-5xl space-y-24 md:space-y-32">
      <Summary answers={answers} offer={offer} sessionCount={sessions.length} />

      <Roadmap sessions={sessions} inductionNote={inductionNote} tabacProfile={tabacProfile} />

      <section aria-label="Écouter et se rassurer" className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <div className="space-y-6">
          <AudioPreview />
          <aside className="flex gap-4 border border-ink/15 px-5 py-4 text-[0.92rem] leading-relaxed text-ink-soft">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-ink" aria-hidden />
            <p>
              <strong className="font-semibold text-ink">Ne pas écouter en conduisant</strong> ni en utilisant une
              machine. Ces séances relèvent du bien-être et ne remplacent pas un avis ou un traitement médical.
            </p>
          </aside>
        </div>
        <Testimonials theme={answers.primaryGoal} />
      </section>

      <Pricing offer={offer} sessionCount={sessions.length} answers={answers} onRestart={onRestart} />
    </div>
  );
}
