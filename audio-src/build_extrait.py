"""
Fabrique l'extrait audio de la page résultats : voix de synthèse + fond sonore.

    python audio-src/build_extrait.py --piper /chemin/vers/piper --model fr-siwis-medium.onnx

Étapes :
1. Chaque ligne de `script-extrait.txt` est lue par Piper (voix lente, posée).
2. Les phrases sont mises bout à bout avec les silences indiqués dans le script.
3. La voix est adoucie (un demi-ton plus grave, aigus atténués, légère réverbération).
4. Un fond sonore est généré : accord grave + souffle de vagues, qui respire sur 10 s
   comme l'onde du site.
5. Le tout est mixé et exporté en MP3 dans `public/audio/extrait-seance.mp3`.

Pour remplacer la voix de synthèse par un vrai enregistrement, il suffit de
déposer un fichier `voix.wav` et de passer `--voice-wav voix.wav`.
"""

from __future__ import annotations

import argparse
import subprocess
import tempfile
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent
SR = 44_100
BREATH_SECONDS = 10.0


def read_script(path: Path) -> list[tuple[str, float]]:
    lines = []
    for raw in path.read_text(encoding="utf-8").splitlines():
        if not raw.strip() or raw.startswith("#"):
            continue
        text, _, pause = raw.partition("|")
        lines.append((text.strip(), float(pause or 1.5)))
    return lines


def load_wav(path: Path) -> np.ndarray:
    """Charge un WAV mono 16 bits et le rééchantillonne à SR."""
    with wave.open(str(path)) as w:
        rate = w.getframerate()
        data = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
        if w.getnchannels() == 2:
            data = data.reshape(-1, 2).mean(axis=1)
    if rate != SR:
        x_old = np.linspace(0, 1, len(data), endpoint=False)
        x_new = np.linspace(0, 1, int(len(data) * SR / rate), endpoint=False)
        data = np.interp(x_new, x_old, data).astype(np.float32)
    return data


def synthesize_voice(piper: str, model: Path, lines: list[tuple[str, float]], workdir: Path) -> np.ndarray:
    parts: list[np.ndarray] = [np.zeros(int(SR * 2.5), dtype=np.float32)]  # entrée du fond sonore seul
    for i, (text, pause) in enumerate(lines):
        out = workdir / f"line-{i:02d}.wav"
        subprocess.run(
            [piper, "-m", str(model), "-f", str(out), "--length-scale", "1.32", "--noise-scale", "0.55",
             "--noise-w-scale", "0.7", "--sentence-silence", "0"],
            input=text.encode("utf-8"), check=True, capture_output=True,
        )
        parts.append(load_wav(out))
        parts.append(np.zeros(int(SR * pause), dtype=np.float32))
    return np.concatenate(parts)


def soften_voice(voice: np.ndarray, workdir: Path) -> np.ndarray:
    """Un demi-ton plus grave, aigus adoucis, petite pièce feutrée (ffmpeg)."""
    src, dst = workdir / "voice-raw.wav", workdir / "voice-soft.wav"
    write_wav(src, voice)
    semitone = 2 ** (-1 / 12)
    chain = ",".join([
        f"asetrate={SR}*{semitone:.5f}", f"aresample={SR}", f"atempo={1 / semitone:.5f}",
        "highpass=f=70", "lowpass=f=6500", "equalizer=f=220:t=q:w=1:g=2.5", "equalizer=f=3200:t=q:w=1.5:g=-3",
        "acompressor=threshold=-24dB:ratio=2.5:attack=20:release=250",
        "aecho=0.8:0.55:45|90:0.18|0.10",
    ])
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(src), "-af", chain, "-ac", "1", str(dst)], check=True)
    return load_wav(dst)


def ambience(seconds: float, seed: int = 7) -> np.ndarray:
    """Accord grave filtré + vagues de bruit brun, modulés par une respiration de 10 s."""
    n = int(SR * seconds)
    t = np.arange(n) / SR
    breath = 0.5 - 0.5 * np.cos(2 * np.pi * t / BREATH_SECONDS)  # 0 → 1 → 0 en 10 s

    pad = (np.sin(2 * np.pi * 110 * t) + 0.6 * np.sin(2 * np.pi * 164.81 * t) + 0.45 * np.sin(2 * np.pi * 220.6 * t)
           + 0.25 * np.sin(2 * np.pi * 329.6 * t + 0.3 * np.sin(2 * np.pi * 0.05 * t)))
    pad *= 0.05 * (0.75 + 0.25 * breath)

    rng = np.random.default_rng(seed)
    brown = np.cumsum(rng.standard_normal(n)).astype(np.float64)
    brown -= np.convolve(brown, np.ones(4410) / 4410, mode="same")  # retire la dérive
    brown /= np.max(np.abs(brown)) + 1e-9
    waves = brown * 0.07 * (0.35 + 0.65 * breath)

    out = (pad + waves).astype(np.float32)
    fade = int(SR * 4)
    out[:fade] *= np.linspace(0, 1, fade)
    out[-fade * 2:] *= np.linspace(1, 0, fade * 2)
    return out


def write_wav(path: Path, data: np.ndarray) -> None:
    pcm = (np.clip(data, -1, 1) * 32767).astype(np.int16)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--piper", default="piper")
    parser.add_argument("--model", type=Path)
    parser.add_argument("--voice-wav", type=Path, help="Enregistrement réel à utiliser à la place de Piper")
    parser.add_argument("--out", type=Path, default=ROOT.parent / "public" / "audio" / "extrait-seance.mp3")
    args = parser.parse_args()

    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp)
        if args.voice_wav:
            voice = load_wav(args.voice_wav)
        else:
            voice = synthesize_voice(args.piper, args.model, read_script(ROOT / "script-extrait.txt"), work)
            voice = soften_voice(voice, work)

        voice = voice / (np.max(np.abs(voice)) + 1e-9) * 0.8
        tail = np.zeros(int(SR * 6), dtype=np.float32)  # le fond sonore se prolonge après la voix
        voice = np.concatenate([voice, tail])
        mix = voice + ambience(len(voice) / SR)
        mix = mix / (np.max(np.abs(mix)) + 1e-9) * 0.89

        wav = work / "mix.wav"
        write_wav(wav, mix)
        args.out.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-af", "loudnorm=I=-19:TP=-2:LRA=11",
             "-ac", "1", "-codec:a", "libmp3lame", "-b:a", "96k", str(args.out)],
            check=True,
        )
    print(f"Extrait écrit dans {args.out} ({len(mix) / SR:.0f} s)")


if __name__ == "__main__":
    main()
