# spec-driven-ai-music-sax-quartet-v3

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Audio: MP3](https://img.shields.io/badge/Audio-MP3-blue.svg)](#-demo-tracks)
[![Engine: Google Flow Music](https://img.shields.io/badge/Engine-Google%20Flow%20Music%20(Lyria%204)-green.svg)](#-the-two-stage-pipeline-pure-saxophone-quartet)

[日本語](./README.md) | [English](./README.en.md)

A spec-driven AI music research repository documenting **reliable saxophone quartet generation** via Google Flow Music (Lyria 4) and establishing a clear engineering boundary between **AI audio generation** and **DTM/MIDI notation**.

---

## 🎯 Overview

Generating a pure acoustic saxophone quartet with generative audio AI is notoriously difficult—models tend to inject drums, bass, or piano by default. Conversely, converting a polyphonic saxophone quartet WAV back into a clean 4-part MIDI score is an ill-posed inverse problem due to harmonic interference.

This repository documents:

1. **The Golden Two-Stage Pipeline**: Separating composition (one-shot generation) from arrangement (instrument isolation).
2. **Timestamp-driven prompt specifications**: Structural control for one-shot 1980s City Pop generation.
3. **Acoustic & RF-engineering analysis**: Why WAV-to-MIDI conversion fails for woodwind quartets, defining a practical hybrid workflow with DTM.

---

## 🎧 Demo Tracks

Free MP3 demonstration tracks are stored in the `music/` directory for easy playback and download on all platforms (including Windows 11).

| # | Track Title | Method / Description | Download |
| :--- | :--- | :--- | :--- |
| 01 | **City Twilight (Step 1: Default Jazz Band Mix)** | One-shot timestamp generation (includes drums, piano, and bass) | [Download MP3](https://github.com/YoshiakiKoizumija142397/spec-driven-ai-music-sax-quartet-v3/blob/main/music/city-twilight-step1-with-rhythm.mp3) |
| 02 | **City Twilight (Step 2: Pure Saxophone Quartet Arr.)** | Two-stage arrangement removing rhythm instruments (`Remove ... Keep only ...`) | [Download MP3](https://github.com/YoshiakiKoizumija142397/spec-driven-ai-music-sax-quartet-v3/blob/main/music/city-twilight-step2-pure-sax-quartet.mp3) |
| 03 | **Coastal Drive (80s City Pop - Male Vocal)** | One-shot showcase: 80s Japanese City Pop (male vocal + full band + tenor sax solo) | [Download MP3](https://github.com/YoshiakiKoizumija142397/spec-driven-ai-music-sax-quartet-v3/blob/main/music/coastal-drive-80s-citypop-vocal.mp3) |

---

## 📁 Repository Structure

```text
spec-driven-ai-music-sax-quartet-v3/
├── LICENSE
├── README.md
├── README.en.md
├── lyrics/
│   └── lyrics.md
└── music/
    ├── city-twilight-step1-with-rhythm.mp3
    ├── city-twilight-step2-pure-sax-quartet.mp3
    └── coastal-drive-80s-citypop-vocal.mp3

```

---

## 🛠️ The Two-Stage Pipeline (Pure Saxophone Quartet)

Rather than fighting the model to exclude rhythm instruments on the first pass, separate **composition** from **arrangement**:

1. **Step 1 — Composition (One-Shot Structure):** Generate the full song structure (intro, theme, solo, outro) using strict timestamp markers.
2. **Step 2 — Arrangement (Instrument Isolation):** Apply the following edit command to the generated track:

```text
Remove all drums, percussion, piano, keyboards, and bass. Keep only the four saxophones (soprano, alto, tenor, and baritone saxophones) as a pure acoustic chamber saxophone quartet.

```

> **Tip:** When A/B comparison candidates are offered at no credit cost (`No credits used`), download both. Tighter separation works best for analytical listening, while warmer blended mixes excel as standalone chamber recordings.

---

## 🌊 Best-Fit Genre Showcase: 80s Japanese City Pop

Google Flow Music excels at **one-shot generation** when instruments occupy naturally separated frequency bands and roles (vocals, electric piano, guitar cutting, bass, drums, and tenor sax).

Excerpt of the specification prompt used for **Coastal Drive**:

```text
Style: 1980s Japanese City Pop, bright coastal seaside drive vibe, breezy summer mood, crisp studio production with warm analog sheen.
Vocal: Clear, refreshing, and smooth Japanese-style male vocal, upbeat and melodic, sitting cleanly in the center of the mix.
Instrumentation: Electric piano (Fender Rhodes style) with sparkling chords, tight funky clean guitar cutting, bouncy slap bass, crisp 80s drums and light percussion (shaker/conga), and a bright, lyrical tenor saxophone playing fills and an expressive solo.
Timing: Strict 116 BPM, 4/4 time signature, full length about 3 minutes 15 seconds.
Key: E Major / C# Minor sunny nostalgic progression (classic 80s Odo/Marunouchi-style jazz-pop harmony).

Section-by-section Arrangement Spec:
 Intro (8 bars): Sparkling electric piano, light percussion, clean guitar, bouncy bass, and tenor sax hook.
 Verse 1 (16 bars): Refreshing male vocal enters.
 Pre-Chorus (8 bars): Building chords with subtle tenor sax counter-melodies.
 Chorus (16 bars): Full bright 80s city pop energy with soaring male vocal hook.
 Instrumental Break - Tenor Sax Solo (16 bars): Tenor saxophone takes center stage for an expressive melodic solo.
 Final Chorus (16 bars): Male vocal returns with joyful sax fills.
 Outro (Fade out): Gradually fades out on the coastal highway groove.

```

---

## 🔬 Technical Note: Why WAV-to-MIDI Fails (The RF Spurious Analogy)

Attempting to reverse-engineer a 4-part MIDI score from a mixed saxophone quartet WAV is analogous to the **new spurious emissions problem (harmonics/interference) in RF engineering**:

* **Baritone Sax** ≈ Base clock / carrier (low-end rhythm and root foundation)
* **Tenor Sax** ≈ Fundamental frequency ($f_0$)
* **Alto / Soprano Sax** ≈ Harmonics ($2f_0$, upper chord tones)

Because reed instruments generate strong 2nd and 3rd harmonics rather than pure sine waves, the frequency spectra of all four saxophones overlap heavily. FFT-based transcription tools cannot reliably distinguish whether upper spectral energy belongs to a soprano/alto fundamental or a tenor/baritone harmonic (spurious signal).

### Final Workflow Decision

| Goal | Recommended Tool / Approach | Reason |
| --- | --- | --- |
| **Finished Audio (MP3 / WAV)** | **Google Flow Music (Lyria 4)** | Rich harmonic blending is desirable; excels at one-shot band mixes and two-stage quartet arrangements. |
| **Accurate MIDI Score (SMF Format 1)** | **DTM / Forward Code Generation** | Synthesizing fundamental note events directly from specs (key, chord, range) guarantees zero spurious artifacts. |

---

## 🎵 Audio Assets

The audio files (`.mp3`) included in this repository were generated using Google's music generation AI (Lyria).

* **Terms of Use**: Released as royalty-free audio. You are free to download, play, and use these files in personal or commercial projects (attribution is optional).
* **AI Generation Notice**: These tracks are AI-generated, and the publisher claims no copyright over them. They may contain Google's SynthID audio watermark.
* **Disclaimer**: These audio files are provided "AS IS", without warranty of any kind. The publisher assumes no responsibility or liability for any accidental similarity to existing copyrighted works or any damages arising from the use of these files. Use at your own risk.
* [city-twilight-step1-with-rhythm.mp3](https://github.com/YoshiakiKoizumija142397/spec-driven-ai-music-sax-quartet-v3/blob/main/music/city-twilight-step1-with-rhythm.mp3)
* [city-twilight-step2-pure-sax-quartet.mp3](https://github.com/YoshiakiKoizumija142397/spec-driven-ai-music-sax-quartet-v3/blob/main/music/city-twilight-step2-pure-sax-quartet.mp3)
* [coastal-drive-80s-citypop-vocal.mp3](https://github.com/YoshiakiKoizumija142397/spec-driven-ai-music-sax-quartet-v3/blob/main/music/coastal-drive-80s-citypop-vocal.mp3)

---

## 📝 Documentation License

The documentation and specifications in this repository are licensed under the [MIT License](https://www.google.com/search?q=./LICENSE).

Copyright (c) 2026 Yoshiaki Koizumi (JA142397)