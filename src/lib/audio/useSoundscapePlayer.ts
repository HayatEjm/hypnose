"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { PREVIEW_SECONDS, startSoundscape, type Soundscape } from "./calmSoundscape";

export type PlayerState = "idle" | "playing" | "paused" | "ended";

/**
 * Lecteur pour l'extrait généré : play/pause, position, saut dans la piste.
 * Le temps écoulé suit l'horloge audio (`currentTime`) et pas un setInterval,
 * pour rester juste même si l'onglet ralentit.
 */
export function useSoundscapePlayer(duration = PREVIEW_SECONDS) {
  const [state, setState] = useState<PlayerState>("idle");
  const [elapsed, setElapsed] = useState(0);

  const sound = useRef<Soundscape | null>(null);
  const startedAt = useRef(0); // currentTime de l'AudioContext au démarrage
  const offset = useRef(0); // position dans la piste au démarrage

  const release = useCallback(() => {
    void sound.current?.stop();
    sound.current = null;
  }, []);

  // Boucle d'affichage : tourne seulement pendant la lecture.
  useEffect(() => {
    if (state !== "playing") return;
    let frame = 0;
    const loop = () => {
      const current = sound.current;
      if (!current) return;
      const position = offset.current + (current.context.currentTime - startedAt.current);
      if (position >= duration) {
        release();
        setElapsed(duration);
        setState("ended");
        return;
      }
      setElapsed(position);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [state, duration, release]);

  // Libère l'AudioContext quand le composant disparaît.
  useEffect(() => release, [release]);

  const launch = useCallback(
    (from: number) => {
      release();
      const next = startSoundscape(from);
      sound.current = next;
      startedAt.current = next.context.currentTime;
      offset.current = from;
      setElapsed(from);
      setState("playing");
    },
    [release],
  );

  const toggle = useCallback(() => {
    const current = sound.current;
    if (state === "playing" && current) {
      void current.context.suspend();
      setState("paused");
    } else if (state === "paused" && current) {
      void current.context.resume();
      setState("playing");
    } else {
      launch(state === "ended" ? 0 : elapsed);
    }
  }, [state, elapsed, launch]);

  /** Saut à une position (0 → 1). Le paysage est régénéré à partir de là. */
  const seek = useCallback(
    (ratio: number) => {
      const target = Math.min(Math.max(ratio, 0), 0.999) * duration;
      if (state === "playing") {
        launch(target);
        return;
      }
      release();
      setElapsed(target);
      setState(target > 0 ? "paused" : "idle");
    },
    [duration, launch, release, state],
  );

  return { state, elapsed, duration, toggle, seek };
}

export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
