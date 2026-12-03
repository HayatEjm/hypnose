"use client";

import {
  CHANNEL_CHOICES,
  EXPERIENCE_CHOICES,
  IMPACT_CHOICES,
  PAST_APPROACH_CHOICES,
  SENIORITY_CHOICES,
} from "@/data/questions";
import {
  ATTEMPT_CHOICES,
  HEAVY_SMOKER_NOTE,
  MOMENT_CHOICES,
  MOTIVE_CHOICES,
  PER_DAY_CHOICES,
  READINESS_CHOICES,
  WORRY_CHOICES,
} from "@/data/tabac";
import { THEME_LIST, THEMES } from "@/data/themes";
import { completeTabac, needsTabacBilan } from "@/lib/recommendationEngine";
import type {
  AnamnesisAnswers,
  DraftAnswers,
  PastApproach,
  SecondaryGoal,
  SensoryChannel,
  TabacAnswers,
  TabacMoment,
} from "@/lib/types";

import { MultiChoice, SingleChoice, type ChoiceOption } from "./ChoiceList";
import { Question } from "./Question";

export type UpdateAnswer = <K extends keyof AnamnesisAnswers>(key: K, value: AnamnesisAnswers[K]) => void;

export type UpdateTabac = <K extends keyof TabacAnswers>(key: K, value: TabacAnswers[K]) => void;

export interface StepProps {
  draft: DraftAnswers;
  update: UpdateAnswer;
  updateTabac: UpdateTabac;
}

export interface StepDefinition {
  id: string;
  /** Nom court affiché dans la barre de progression. */
  label: string;
  title: string;
  intro: string;
  isComplete: (draft: DraftAnswers) => boolean;
  /** Étape conditionnelle : absente du parcours si la fonction renvoie false. */
  isActive?: (draft: DraftAnswers) => boolean;
  Component: (props: StepProps) => React.ReactNode;
}

/* ------------------------------------------------------------------ */
/*  Étape 1 — Sécurité (Q8)                                            */
/* ------------------------------------------------------------------ */

function SafetyStep({ draft, update }: StepProps) {
  const value = draft.contraindication === undefined ? undefined : draft.contraindication ? "yes" : "no";
  return (
    <Question
      title="Êtes-vous concerné·e par l’une de ces situations ?"
      hint="Un trouble psychiatrique sévère (schizophrénie, psychose, trouble bipolaire non stabilisé), un trouble du comportement alimentaire (anorexie, boulimie, crises d’hyperphagie) ou une épilepsie non équilibrée. Si vous hésitez, posez d’abord la question à votre médecin."
    >
      <SingleChoice
        name="q8"
        value={value}
        onChange={(v) => update("contraindication", v === "yes")}
        options={[
          { value: "no", label: "Non, rien de tout cela" },
          { value: "yes", label: "Oui, je suis concerné·e", hint: "On vous explique pourquoi, et vers qui vous tourner." },
        ]}
      />
    </Question>
  );
}

/* ------------------------------------------------------------------ */
/*  Étape 2 — Le quoi (Q1, Q2)                                         */
/* ------------------------------------------------------------------ */

const THEME_OPTIONS: ChoiceOption<AnamnesisAnswers["primaryGoal"]>[] = THEME_LIST.map((t) => ({
  value: t.id,
  label: t.label,
}));

function GoalsStep({ draft, update }: StepProps) {
  const secondaryOptions: ChoiceOption<SecondaryGoal>[] = [
    ...THEME_OPTIONS.filter((o) => o.value !== draft.primaryGoal),
    { value: "none", label: "Non, je préfère me concentrer sur un seul objectif" },
  ];

  return (
    <>
      <Question title="Qu’est-ce qui vous amène, d’abord ?">
        <SingleChoice
          name="q1"
          columns={2}
          options={THEME_OPTIONS}
          value={draft.primaryGoal}
          onChange={(v) => {
            update("primaryGoal", v);
            // Un objectif ne peut pas être à la fois principal et secondaire.
            if (draft.secondaryGoal === v) update("secondaryGoal", "none");
          }}
        />
      </Question>

      {draft.primaryGoal && (
        <Question
          title="Y a-t-il autre chose que vous aimeriez travailler en même temps ?"
          hint={`Choisir un second objectif vous oriente vers un parcours plus long, qui traite ${THEMES[draft.primaryGoal].inSentence} d’abord, puis le reste.`}
        >
          <SingleChoice
            name="q2"
            columns={2}
            options={secondaryOptions}
            value={draft.secondaryGoal}
            onChange={(v) => update("secondaryGoal", v)}
          />
        </Question>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Étape conditionnelle — Le bilan tabac                              */
/* ------------------------------------------------------------------ */

function toggleMoment(current: readonly TabacMoment[], value: TabacMoment): TabacMoment[] {
  return current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
}

function TabacStep({ draft, updateTabac }: StepProps) {
  const t = draft.tabac ?? {};
  return (
    <>
      <Question title="Combien de cigarettes par jour, en moyenne ?">
        <SingleChoice name="t1" options={PER_DAY_CHOICES} value={t.perDay} onChange={(v) => updateTabac("perDay", v)} />
        {t.perDay === "gt20" && (
          <p className="mt-4 border-l-2 border-sage pl-4 text-[0.95rem] leading-relaxed text-ink-soft">{HEAVY_SMOKER_NOTE}</p>
        )}
      </Question>

      <Question title="À quels moments fumez-vous le plus ?" hint="Plusieurs réponses possibles.">
        <MultiChoice
          name="t2"
          options={MOMENT_CHOICES}
          values={t.moments ?? []}
          onToggle={(v) => updateTabac("moments", toggleMoment(t.moments ?? [], v))}
        />
      </Question>

      <Question title="Quand vous imaginez arrêter, qu’est-ce qui vous inquiète le plus ?">
        <SingleChoice name="t3" options={WORRY_CHOICES} value={t.worry} onChange={(v) => updateTabac("worry", v)} />
      </Question>

      <Question title="Avez-vous déjà arrêté ?">
        <SingleChoice name="t4" options={ATTEMPT_CHOICES} value={t.attempts} onChange={(v) => updateTabac("attempts", v)} />
      </Question>

      <Question title="Pour qui arrêtez-vous, d’abord ?">
        <SingleChoice name="t5" columns={2} options={MOTIVE_CHOICES} value={t.motive} onChange={(v) => updateTabac("motive", v)} />
      </Question>

      <Question title="Où en êtes-vous ?">
        <SingleChoice name="t6" options={READINESS_CHOICES} value={t.readiness} onChange={(v) => updateTabac("readiness", v)} />
      </Question>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Étape 3 — Le combien (Q3, Q4, Q5)                                  */
/* ------------------------------------------------------------------ */

function toggleApproach(current: readonly PastApproach[], value: PastApproach): PastApproach[] {
  // « Rien pour l'instant » exclut les autres réponses, et inversement.
  if (value === "none") return current.includes("none") ? [] : ["none"];
  const withoutNone = current.filter((v) => v !== "none");
  return withoutNone.includes(value) ? withoutNone.filter((v) => v !== value) : [...withoutNone, value];
}

function IntensityStep({ draft, update }: StepProps) {
  const theme = draft.primaryGoal ? THEMES[draft.primaryGoal].label : null;
  return (
    <>
      <Question
        title="Depuis combien de temps est-ce que ça dure ?"
        hint={theme ? `Pour votre objectif principal : ${theme.toLowerCase()}.` : undefined}
      >
        <SingleChoice name="q3" options={SENIORITY_CHOICES} value={draft.seniority} onChange={(v) => update("seniority", v)} />
      </Question>

      <Question title="Quelle place ça prend dans vos journées ?" hint="Si vous deviez mettre une note sur 10.">
        <SingleChoice
          name="q4"
          options={IMPACT_CHOICES.map((c) => ({ ...c, aside: `${c.range} / 10` }))}
          value={draft.impact}
          onChange={(v) => update("impact", v)}
        />
      </Question>

      <Question
        title="Avez-vous déjà essayé quelque chose ?"
        hint="Plusieurs réponses possibles. Ça ne change pas le parcours proposé, mais ça nous aide à vous en parler juste."
        optional
      >
        <MultiChoice
          name="q5"
          options={PAST_APPROACH_CHOICES}
          values={draft.pastApproaches ?? []}
          onToggle={(v) => update("pastApproaches", toggleApproach(draft.pastApproaches ?? [], v))}
        />
      </Question>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Étape 4 — Le comment (Q6, Q7)                                      */
/* ------------------------------------------------------------------ */

type ChannelChoice = SensoryChannel | "unsure";

function ProfileStep({ draft, update }: StepProps) {
  const channelValue: ChannelChoice | undefined =
    draft.sensoryChannel === undefined ? undefined : (draft.sensoryChannel ?? "unsure");

  return (
    <>
      <Question title="L’hypnose, vous connaissez ?">
        <SingleChoice name="q6" options={EXPERIENCE_CHOICES} value={draft.experience} onChange={(v) => update("experience", v)} />
      </Question>

      <Question
        title="Quand vous repensez à un bon souvenir, qu’est-ce qui revient en premier ?"
        hint="On vous dira sur quoi poser votre attention pendant l’écoute. Pas de mauvaise réponse."
        optional
      >
        <SingleChoice<ChannelChoice>
          name="q7"
          options={[...CHANNEL_CHOICES, { value: "unsure", label: "Je ne sais pas trop", hint: "On mélangera un peu de tout." }]}
          value={channelValue}
          onChange={(v) => update("sensoryChannel", v === "unsure" ? null : v)}
        />
      </Question>
    </>
  );
}

/* ------------------------------------------------------------------ */

export const STEPS: readonly StepDefinition[] = [
  {
    id: "securite",
    label: "Avant de commencer",
    title: "Une question de sécurité, d’abord.",
    intro: "Elle est posée en premier pour ne pas vous faire remplir tout le bilan pour rien.",
    isComplete: (d) => d.contraindication === false,
    Component: SafetyStep,
  },
  {
    id: "quoi",
    label: "Le quoi",
    title: "Ce que vous aimeriez voir changer.",
    intro: "Prenez ce qui vient en premier. Vous pourrez toujours refaire le bilan.",
    isComplete: (d) => Boolean(d.primaryGoal && d.secondaryGoal),
    Component: GoalsStep,
  },
  {
    id: "tabac",
    label: "Le tabac",
    title: "Votre cigarette, à vous.",
    intro: "Six questions pour choisir l’ordre de vos séances. Tout le monde n’arrête pas de la même façon.",
    isComplete: (d) => completeTabac(d.tabac) !== null,
    isActive: needsTabacBilan,
    Component: TabacStep,
  },
  {
    id: "combien",
    label: "Le combien",
    title: "Depuis quand, et à quel point.",
    intro: "C’est ce qui décide de la longueur du parcours : plus c’est installé, plus on prend le temps.",
    isComplete: (d) => Boolean(d.seniority && d.impact),
    Component: IntensityStep,
  },
  {
    id: "comment",
    label: "Le comment",
    title: "Comment vous aimez être guidé·e.",
    intro: "Pour que la voix vous parle avec des mots qui vous ressemblent.",
    isComplete: (d) => Boolean(d.experience),
    Component: ProfileStep,
  },
];
