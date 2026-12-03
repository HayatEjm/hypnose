"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type PlayerState = "idle" | "loading" | "playing" | "paused" | "ended";

/**
 * Petit lecteur autour d'un élément <audio> : lecture/pause, position, saut.
 * Le fichier n'est téléchargé qu'au premier clic (preload="none").
 */
export function useAudioPlayer(src: string, fallbackDuration: number) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<PlayerState>("idle");
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(fallbackDuration);

  useEffect(() => {
    const el = new Audio();
    el.preload = "none";
    el.src = src;
    audio.current = el;

    const onTime = () => setElapsed(el.currentTime);
    const onMeta = () => Number.isFinite(el.duration) && setDuration(el.duration);
    const onPlaying = () => setState("playing");
    const onPause = () => setState((s) => (s === "ended" ? s : "paused"));
    const onEnded = () => setState("ended");
    const onWaiting = () => setState("loading");

    el.addEventListener("timeupdate", onTime);
    el.addEventListener("loadedmetadata", onMeta);
    el.addEventListener("playing", onPlaying);
    el.addEventListener("pause", onPause);
    el.addEventListener("ended", onEnded);
    el.addEventListener("waiting", onWaiting);
    return () => {
      el.pause();
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("loadedmetadata", onMeta);
      el.removeEventListener("playing", onPlaying);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("ended", onEnded);
      el.removeEventListener("waiting", onWaiting);
      audio.current = null;
    };
  }, [src]);

  const toggle = useCallback(() => {
    const el = audio.current;
    if (!el) return;
    if (state === "playing" || state === "loading") {
      el.pause();
      return;
    }
    if (state === "ended") el.currentTime = 0;
    setState("loading");
    el.play().catch(() => setState("paused"));
  }, [state]);

  /** Saut à une position (0 → 1). */
  const seek = useCallback(
    (ratio: number) => {
      const el = audio.current;
      if (!el) return;
      const target = Math.min(Math.max(ratio, 0), 0.999) * duration;
      el.currentTime = target;
      setElapsed(target);
      if (state === "ended") setState("paused");
    },
    [duration, state],
  );

  return { state, elapsed, duration, toggle, seek };
}

export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
