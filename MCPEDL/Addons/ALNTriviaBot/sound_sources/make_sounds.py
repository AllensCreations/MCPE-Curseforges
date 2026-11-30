#!/usr/bin/env python3
import math
import os
import random
import shutil
import struct
import subprocess
import sys
import wave

SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))
OUT_DIR = os.path.join(os.path.dirname(HERE), "resource_pack", "sounds", "aln", "triviabot")
TOTAL_SECONDS = 3.6


def blank():
    return [0.0] * int(SR * TOTAL_SECONDS)


def add(buf, start, samples, gain=1.0):
    i0 = int(start * SR)
    for i, v in enumerate(samples):
        j = i0 + i
        if j >= len(buf):
            break
        buf[j] += v * gain


def brass(freq, dur, vol, attack=0.03, release=0.25, vibrato=0.004):
    n = int((dur + release) * SR)
    out = []
    for i in range(n):
        t = i / SR
        if t < attack:
            env = t / attack
        elif t < dur:
            env = 1.0 - 0.15 * ((t - attack) / max(dur - attack, 0.001))
        else:
            env = max(0.0, 0.85 * (1.0 - (t - dur) / release))
        f = freq * (1.0 + vibrato * math.sin(2 * math.pi * 5.5 * t) * min(1.0, t / 0.3))
        bright = min(1.0, 0.35 + t / 0.12)
        s = 0.0
        for k in range(1, 9):
            w = 1.0 / (k ** 0.9)
            if k > 3:
                w *= bright
            s += w * math.sin(2 * math.pi * f * k * t)
        out.append(s * env * vol)
    return out


def snare(vol):
    n = int(0.09 * SR)
    out = []
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 55.0)
        out.append((random.uniform(-1, 1) * 0.8 + math.sin(2 * math.pi * 190 * t) * 0.3) * env * vol)
    return out


def thump(freq, dur, vol):
    n = int(dur * SR)
    out = []
    for i in range(n):
        t = i / SR
        f = freq * (1.0 + 1.6 * math.exp(-t * 28.0))
        out.append(math.sin(2 * math.pi * f * t) * math.exp(-t * 9.0) * vol)
    return out


def cymbal(dur, vol):
    n = int(dur * SR)
    out = []
    prev = 0.0
    for i in range(n):
        t = i / SR
        raw = random.uniform(-1, 1)
        high = raw - prev
        prev = raw
        out.append(high * math.exp(-t * 3.2) * vol)
    return out


def bell(freq, dur, vol):
    n = int(dur * SR)
    out = []
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 6.0) * min(1.0, t / 0.004)
        s = math.sin(2 * math.pi * freq * t) + 0.35 * math.sin(2 * math.pi * freq * 2.76 * t) + 0.2 * math.sin(2 * math.pi * freq * 5.4 * t)
        out.append(s * env * vol)
    return out


def build():
    random.seed(7)
    buf = blank()
    add(buf, 0.0, thump(70, 0.5, 0.5))
    t = 0.0
    gap = 0.13
    hit = 0
    while t < 0.95:
        add(buf, t, snare(0.28 + 0.5 * (t / 0.95)))
        t += gap
        gap = max(0.035, gap * 0.9)
        hit += 1
    pickups = [(0.98, 392.00), (1.13, 523.25), (1.28, 659.25)]
    for start, freq in pickups:
        add(buf, start, brass(freq, 0.12, 0.34, attack=0.015, release=0.06))
    start = 1.45
    for freq in (261.63, 329.63, 392.00, 523.25, 1046.50):
        add(buf, start, brass(freq, 0.95, 0.2, release=0.45))
    add(buf, start, brass(130.81, 0.95, 0.3, release=0.45))
    add(buf, start, thump(55, 0.6, 0.7))
    add(buf, start, cymbal(1.6, 0.45))
    sparkle = [1318.51, 1567.98, 2093.00, 2637.02, 3135.96]
    for i, freq in enumerate(sparkle):
        add(buf, 2.0 + i * 0.11, bell(freq, 0.9, 0.26))
    peak = max(abs(v) for v in buf) or 1.0
    scale = 0.85 / peak
    fade = int(0.15 * SR)
    total = len(buf)
    for i in range(total):
        buf[i] *= scale
        if i > total - fade:
            buf[i] *= (total - i) / fade
    return buf


def write_wav(path, buf):
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        frames = b"".join(struct.pack("<h", int(max(-1.0, min(1.0, v)) * 32767)) for v in buf)
        w.writeframes(frames)


def main():
    if not shutil.which("ffmpeg"):
        print("ffmpeg not found. Termux: pkg install ffmpeg")
        sys.exit(1)
    os.makedirs(OUT_DIR, exist_ok=True)
    wav = os.path.join(OUT_DIR, "entrance.wav")
    ogg = os.path.join(OUT_DIR, "entrance.ogg")
    write_wav(wav, build())
    result = subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-c:a", "libvorbis", "-q:a", "5", ogg],
        stdin=subprocess.DEVNULL,
    )
    os.remove(wav)
    if result.returncode != 0:
        print("ffmpeg failed")
        sys.exit(1)
    print("wrote", ogg)


if __name__ == "__main__":
    main()
