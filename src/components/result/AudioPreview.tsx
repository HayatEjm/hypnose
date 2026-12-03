"use client";

import { LoaderCircle, Pause, Play, RotateCcw } from "lucide-react";
import type { KeyboardEvent, PointerEvent } from "react";

import { formatClock, useAudioPlayer } from "@/lib/audio/useAudioPlayer";

/** Généré par audio-src/build_extrait.py. */
const EXCERPT_SRC = "/audio/extrait-seance.mp3";
const EXCERPT_SECONDS = 154;

export function AudioPreview() {
  const { state, elapsed, duration, toggle, seek } = useAudioPlayer(EXCERPT_SRC, EXCERPT_SECONDS);
  const progress = elapsed / duration;
  const playing = state === "playing" || state === "loading";

  function seekFromPointer(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    seek((event.clientX - rect.left) / rect.width);
  }

  function seekFromKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    const step = 5 / duration;
    if (event.key === "ArrowRight") seek(progress + step);
    else if (event.key === "ArrowLeft") seek(progress - step);
    else if (event.key === "Home") seek(0);
    else return;
    event.preventDefault();
  }

  const Icon = state === "loading" ? LoaderCircle : state === "ended" ? RotateCcw : playing ? Pause : Play;
  const label = state === "ended" ? "Réécouter l’extrait" : playing ? "Mettre en pause" : "Écouter l’extrait";

  return (
    <figure className="bg-ink px-6 py-7 text-paper sm:px-8">
      <figcaption className="flex items-baseline justify-between gap-4">
        <span className="font-serif text-xl">Les premières minutes d’une séance</span>
        <span className="text-xs uppercase tracking-[0.16em] text-paper/60">Casque conseillé</span>
      </figcaption>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-paper/70">
        Installez-vous, fermez les yeux si vous en avez envie, et laissez la voix vous guider. Le fond sonore
        respire lentement, au même rythme que l’onde du site.
      </p>

      <div className="mt-7 flex items-center gap-5">
        <button
          type="button"
          onClick={toggle}
          aria-label={label}
          className="grid size-14 shrink-0 place-items-center rounded-full bg-paper text-ink transition-transform hover:scale-105 active:scale-95"
        >
          <Icon
            className={`size-5 ${state === "loading" ? "animate-spin" : ""} ${!playing && state !== "ended" ? "translate-x-px" : ""}`}
            strokeWidth={2.2}
          />
        </button>

        <div className="flex-1">
          <div
            role="slider"
            tabIndex={0}
            aria-label="Position dans l’extrait"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(elapsed)}
            aria-valuetext={`${formatClock(elapsed)} sur ${formatClock(duration)}`}
            onPointerDown={seekFromPointer}
            onKeyDown={seekFromKeyboard}
            className="group relative h-6 cursor-pointer touch-none"
          >
            <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-paper/20" />
            <span
              className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-sage-pale"
              style={{ width: `${progress * 100}%` }}
            />
            <span
              className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              style={{ left: `${progress * 100}%` }}
            />
          </div>
          <p className="mt-1 flex justify-between font-mono text-xs tabular-nums text-paper/60">
            <span>{formatClock(elapsed)}</span>
            <span>−{formatClock(duration - elapsed)}</span>
          </p>
        </div>
      </div>
      <p className="mt-5 text-xs text-paper/45">Voix de synthèse, en attendant l’enregistrement définitif.</p>
    </figure>
  );
}
