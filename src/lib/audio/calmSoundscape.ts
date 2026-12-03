/**
 * Paysage sonore apaisant généré avec la Web Audio API (aucun fichier à charger).
 *
 * - Un accord grave et doux (la, mi, la) filtré pour enlever toute brillance.
 * - Un souffle de « vagues » à partir de bruit brun.
 * - Les deux respirent au même rythme que l'onde de l'accueil : 10 s par cycle.
 */

export const PREVIEW_SECONDS = 120;
const BREATH_HZ = 1 / 10;
const FADE_IN = 4;
const FADE_OUT = 6;

export interface Soundscape {
  context: AudioContext;
  stop: () => Promise<void>;
}

function brownNoiseBuffer(context: AudioContext, seconds = 4): AudioBuffer {
  const buffer = context.createBuffer(1, context.sampleRate * seconds, context.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.5;
  }
  return buffer;
}

/** Démarre le paysage sonore. À appeler depuis un geste de l'utilisateur. */
export function startSoundscape(offsetSeconds = 0): Soundscape {
  const AudioCtx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const context = new AudioCtx();
  const now = context.currentTime;
  const remaining = Math.max(PREVIEW_SECONDS - offsetSeconds, 0);

  // Volume général, avec fondu d'entrée et de sortie.
  const master = context.createGain();
  master.gain.setValueAtTime(0, now);
  master.gain.linearRampToValueAtTime(0.5, now + Math.min(FADE_IN, remaining / 2));
  master.gain.setValueAtTime(0.5, now + Math.max(remaining - FADE_OUT, FADE_IN));
  master.gain.linearRampToValueAtTime(0, now + remaining);
  master.connect(context.destination);

  // Le « souffle » : un LFO très lent qui module les deux couches.
  const breath = context.createOscillator();
  breath.frequency.value = BREATH_HZ;
  const breathDepth = context.createGain();
  breathDepth.gain.value = 0.18;
  breath.connect(breathDepth);

  // Couche 1 : accord grave.
  const padFilter = context.createBiquadFilter();
  padFilter.type = "lowpass";
  padFilter.frequency.value = 700;
  const padGain = context.createGain();
  padGain.gain.value = 0.22;
  breathDepth.connect(padGain.gain);
  padFilter.connect(padGain).connect(master);

  const tones = [110, 164.81, 220.6].map((frequency, i) => {
    const osc = context.createOscillator();
    osc.type = i === 1 ? "triangle" : "sine";
    osc.frequency.value = frequency;
    osc.connect(padFilter);
    return osc;
  });

  // Couche 2 : vagues de bruit brun.
  const noise = context.createBufferSource();
  noise.buffer = brownNoiseBuffer(context);
  noise.loop = true;
  const surf = context.createBiquadFilter();
  surf.type = "bandpass";
  surf.frequency.value = 420;
  surf.Q.value = 0.6;
  const surfGain = context.createGain();
  surfGain.gain.value = 0.2;
  breathDepth.connect(surfGain.gain);
  noise.connect(surf).connect(surfGain).connect(master);

  const sources: AudioScheduledSourceNode[] = [breath, noise, ...tones];
  sources.forEach((s) => {
    s.start(now);
    s.stop(now + remaining + 0.1);
  });

  return {
    context,
    stop: async () => {
      if (context.state !== "closed") await context.close();
    },
  };
}
