# 🎷 Spec-Driven AI Music: Saxophone Quartet & 80s City Pop

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Audio: MP3](https://img.shields.io/badge/Audio-MP3-blue.svg)](#-reference-audio-mp3)
[![Status: Experimental](https://img.shields.io/badge/Status-Experimental-green.svg)](#-experimental-results-and-verification-status)

[日本語](README.md) | **English**

A specification-driven AI music project using Google Flow Music to explore **saxophone quartet generation and arrangement** and **time-segmented generation of 1980s-style City Pop**. It records not only successful outputs but also unwanted instrumentation, the unfinished MIDI score objective, and verification limitations.

> **Scope of evidence:** Descriptions of the musical content reflect the creator's listening and experiment reports. The published audio has not been independently analyzed to verify instrumentation or musical structure.

## 🎯 Goals and production approach

- Specify instrumentation, tempo, meter, key, structure, and instrument roles over time in natural language.
- Compare generated output with the specification, then revise the arrangement instructions where needed.
- Evaluate **finished audio production** (WAV → published MP3) separately from **editable score production** (MIDI/SMF).
- Record measurable results numerically and clearly distinguish untested claims.

## 🎧 Reference audio (MP3)

These files are intended to be hosted in the repository's `music/` directory. Use the links to play or download them.

| # | Recording | Role in the experiment | MP3 |
|:--:|---|---|---|
| 01 | **City Twilight: Step 1 (With Rhythm)** | Initial generation intended as a sax quartet; piano and percussion reportedly appeared | [Play / Download](music/city-twilight-step1-with-rhythm.mp3) |
| 02 | **City Twilight: Step 2 (Pure Sax Quartet)** | Edited version requesting removal of accompaniment; the creator judged the instrumentation improved | [Play / Download](music/city-twilight-step2-pure-sax-quartet.mp3) |
| 03 | **Coastal Drive (80s City Pop, Male Vocal)** | City Pop example generated with time-segmented arrangement instructions | [Play / Download](music/coastal-drive-80s-citypop-vocal.mp3) |

## 🛠️ Experiment A: Two-stage saxophone quartet production

The original plan was to generate **four independent WAV recordings**, one each for soprano, alto, tenor, and baritone saxophone, convert each to MIDI, and merge the parts into a single SMF. **The first actual experiment, however, generated the full quartet at once**. Synchronized generation of four independent solo recordings was not demonstrated.

### Step 1: Generate the overall arrangement

Although a saxophone quartet was requested, the creator reported unwanted piano and percussion in the initial result. This was a case of **noncompliance with the requested instrumentation**.

### Step 2: Edit out unwanted instruments

The following instruction was applied to the generated track:

```text
Remove all drums, percussion, piano, keyboards, and bass. Keep only the four saxophones (soprano, alto, tenor, and baritone saxophones) as a pure acoustic chamber saxophone quartet.
```

Based on the creator's listening assessment, the revised output achieved the intended saxophone quartet sound as a WAV recording, which was then converted to MP3. **The two-stage process describes an approach that worked in this reported experiment**, not a guaranteed result across prompts or generations.

> If the editing interface offers multiple candidates, retain them for A/B comparison of unwanted instrument leakage, separation, warmth, and audible artifacts. Credit usage and the number of candidates depend on the service's actual interface and terms.

### MIDI score status

The original **four independent WAVs → individual MIDI files → merged SMF** workflow remains **unfinished**. Success in generating a quartet-like WAV must not be interpreted as successful production of an accurate four-part MIDI score.

## 🌊 Experiment B: 1980s City Pop, “Coastal Drive”

Piano and percussion, unwanted in the quartet experiment, were intentionally incorporated into the City Pop arrangement. A saxophone quartet performance of “Take Five” viewed on YouTube inspired the idea of **arranging by time segment**; this does not imply an attempt to reproduce that composition's melody or structure.

### Musical specification

| Parameter | Requested setting |
|---|---|
| Style | 1980s Japanese City Pop; bright coastal drive |
| Vocal | Clear, refreshing male vocal |
| Instruments | Electric piano, clean guitar, slap bass, drums, light percussion, tenor saxophone |
| Tempo and meter | **116 BPM / 4/4** |
| Key | E Major / C# Minor |
| Target duration | **3:15 (195 seconds)** |

### Original generation prompt (verbatim)

```text
Style: 1980s Japanese City Pop, bright coastal seaside drive vibe, breezy summer mood, crisp studio production with warm analog sheen.
Vocal: Clear, refreshing, and smooth Japanese-style male vocal, upbeat and melodic, sitting cleanly in the center of the mix.
Instrumentation: Electric piano (Fender Rhodes style) with sparkling chords, tight funky clean guitar cutting, bouncy slap bass, crisp 80s drums and light percussion (shaker/conga), and a bright, lyrical tenor saxophone playing fills and an expressive solo.
Timing: Strict 116 BPM, 4/4 time signature, full length about 3 minutes 15 seconds.
Key: E Major / C# Minor sunny nostalgic progression (classic 80s Odo/Marunouchi-style jazz-pop harmony).

Section-by-section Arrangement Spec:
[0:00-0:18] Intro (8 bars): Sparkling electric piano and light percussion enter with a breezy coastal chord progression. Clean rhythm guitar and bouncy bass join at bar 5, while the tenor sax plays a short, catchy hook.
[0:18-0:52] Verse 1 (16 bars): Refreshing male vocal enters with a light, rhythmic melody. Sparse electric piano, tight bass groove, and crisp rim-shot drums keep the verse airy and bright.
[0:52-1:08] Pre-Chorus (8 bars): Chords lift upward with building anticipation, drums open up to the hi-hat, and subtle tenor sax counter-melodies weave behind the vocal.
[1:08-1:42] Chorus (16 bars): Full bright 80s city pop energy. Soaring, catchy male vocal hook backed by lush electric piano, driving funky guitar cutting, and upbeat full drums.
[1:42-2:16] Instrumental Break - Tenor Sax Solo (16 bars): Male vocal steps back. The tenor saxophone steps right to the front for a warm, soaring, expressive melodic solo over the tight rhythm section and sparkling keys.
[2:16-2:50] Final Chorus (16 bars): Male vocal returns with extra brightness and energy, layered with gentle harmony backing. Tenor sax plays short joyful fills between vocal phrases.
[2:50-3:15] Outro (Fade out): Returns to the breezy intro groove with the tenor sax playing the main hook one last time, gradually fading out like a car driving down a sunlit coastal highway.
```

> **Specification caveat:** The time ranges and bar counts are not fully consistent. At 116 BPM in 4/4, a bar lasts approximately 2.069 seconds, and 80 bars last approximately 165.517 seconds; the first six specified sections end at 170 seconds. The original prompt is preserved for reproducibility, not presented as a mathematically synchronized score.

## 📏 Coastal Drive: Quantitative WAV duration check

On December 27, 2026, the creator used Windows 11 PowerShell to read the local `Coastal Drive.wav` and calculate duration from the WAV header's byte rate and the `data` chunk size.

| Measurement | Result |
|---|---:|
| WAV file size | 38,611,576 bytes |
| Target duration | 195.000000 seconds |
| **Calculated duration** | **194.293333 seconds** |
| Difference from target | **−0.706667 seconds** |
| Relative difference | **approximately 0.3624%** |
| Google Flow Music display | 3:14 |

Calculation: `|194.293333 − 195| / 195 × 100 ≈ 0.3624%`

This shows that **the overall duration of this one generated recording was close to its target**. The calculation assumes a conventional uncompressed PCM WAV structure; the format details and sample count have not yet been independently checked. **It does not verify the actual BPM, section boundaries, chord progression, or instruments present in the recording.**

## 🔬 Technical discussion: Converting mixed WAV audio to MIDI

In a saxophone quartet mix, **each instrument has its own fundamental frequency and harmonic series**. If the fundamentals are `f₁, f₂, f₃, f₄`, components near `n × fᵢ` (`n = 1, 2, 3, ...`) may be present. Harmonics from one instrument can overlap the fundamental of another, making it difficult to assign notes and instruments using simple FFT peak detection alone.

This can be compared **as an explanatory analogy** to distinguishing harmonics and frequency components in radio engineering. However, ordinary musical harmonics are not the same phenomenon as regulatory *spurious emissions*. Likewise, the limitations of basic FFT peak detection **do not establish that source separation or multi-pitch estimation is fundamentally impossible** with more advanced methods.

| Goal | Recommended approach | Rationale |
|---|---|---|
| Finished audio (WAV/MP3) | Generate and arrange with Google Flow Music | Produce audio with timbre and performance expression |
| Editable four-part MIDI (SMF) | Compose and validate note events directly in a DAW/DTM workflow | Explicit control over pitches, onset times, durations, and tracks |
| Transcribe an existing mixed recording | Source separation + multi-pitch estimation + manual correction | Estimated notes require verification |

Direct MIDI composition avoids transcription-induced false notes, but **does not automatically guarantee good orchestration or musical quality**.

## ✅ Experimental results and verification status

| Item | Status | Evidence / limitation |
|---|---|---|
| Full-mix WAV intended as a sax quartet | Attempted | Initial output reportedly included accompaniment |
| Removal of unwanted instruments via editing prompt | Successful in creator's listening assessment | No independent audio analysis performed |
| WAV → MP3 conversion | Completed | MP3 versions prepared for publication |
| Four independently synchronized solo WAVs | Not demonstrated | Original plan only |
| Finished four-part MIDI score | **Not achieved** | No validated four-part SMF completed |
| Time-segmented City Pop prompt | Used | Original text reproduced above |
| Coastal Drive total duration | Calculated | 194.293333 s; relative difference about 0.3624% |
| Actual BPM, section boundaries, instrumentation | Not verified | Requires direct audio analysis |
| Audio analysis by Edge Copilot | Unavailable in the tested setup | Page/player information was visible, but the audio waveform was not accessible |

### Next verification steps

1. Independently check WAV sample rate, channel count, and sample count to confirm the duration.
2. Measure actual beat positions and compare them with **116 BPM**.
3. Check section transitions, especially the requested **tenor sax solo at about 1:42**, by listening and waveform analysis.
4. Repeat generation with the same prompt to study specification compliance and repeatability.
5. If an accurate MIDI score is required, separately evaluate direct note-based composition and audio transcription workflows.

## 📁 Directory structure (principal files referenced here)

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

## 🎵 Audio assets, copyright, and usage conditions

- The creator reports that the MP3 recordings in `music/` were produced using Google's music-generation service.
- **The MIT License for documentation and source code is separate from the terms governing audio files.** Before redistributing or commercially using the audio, check the service terms applicable at generation time and any relevant third-party rights.
- The creator does not intend to assert exclusive copyright in the AI-generated recordings; this does **not** waive third-party rights or override the service's conditions.
- Audio may contain technologies such as SynthID watermarking; its presence has not been tested in this experiment.
- Recordings are provided **AS IS**. Users should verify applicable conditions before reuse.

**Recordings:** [Step 1](music/city-twilight-step1-with-rhythm.mp3) · [Step 2](music/city-twilight-step2-pure-sax-quartet.mp3) · [Coastal Drive](music/coastal-drive-80s-citypop-vocal.mp3)

## 📝 Documentation license

Documentation and source code in this repository, to the extent the rights holder can license them, are distributed under the [MIT License](LICENSE). See the preceding section for the separate status of audio assets.

Copyright (c) 2026 Yoshiaki Koizumi (JA142397)
