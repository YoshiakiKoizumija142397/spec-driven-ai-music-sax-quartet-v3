# 🎷 Spec-Driven AI Music: Saxophone Quartet & 80s City Pop

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Audio: MP3](https://img.shields.io/badge/Audio-MP3-blue.svg)](#-reference-audio-mp3)
[![Status: Experimental](https://img.shields.io/badge/Status-Experimental-green.svg)](#-experimental-results-and-verification-status)

[日本語](README.md) | **English**

A specification-driven AI music project using Google Flow Music to explore **saxophone quartet generation and editing** and **1980s-style City Pop production with time-segmented arrangement instructions**. The record covers successes, unwanted instruments, the unfinished MIDI-score goal, measurements, and unverified claims.

> **Evidence scope:** Descriptions of the musical output are based on the creator's listening and experiment reports. The published recordings have not yet undergone independent acoustic analysis.

## 🎯 Goals and production approach

- Specify instrumentation, tempo, meter, key, structure, and instrument roles over time in natural language.
- Compare outputs with requirements and revise editing prompts where needed.
- Distinguish **finished audio production** (WAV → published MP3) from **editable score production** (MIDI/SMF).
- Report measured values and distinguish inference from verified findings.

## 🎧 Reference audio (MP3)

Public MP3 recordings are placed in the repository's `music/` directory. These are relative links within the same repository.

| # | Recording | Role in the experiment | MP3 |
|:--:|---|---|---|
| 01 | **City Twilight: Step 1 (With Rhythm)** | Initial generation intended as a quartet; piano and percussion reportedly appeared | [Play / Download](music/city-twilight-step1-with-rhythm.mp3) |
| 02 | **City Twilight: Step 2 (Pure Sax Quartet)** | Edited to remove accompaniment; creator reported a more quartet-like sound | [Play / Download](music/city-twilight-step2-pure-sax-quartet.mp3) |
| 03 | **Coastal Drive (80s City Pop, Male Vocal)** | City Pop example using time-segmented arrangement instructions | [Play / Download](music/coastal-drive-80s-citypop-vocal.mp3) |

## 🛠️ Experiment A: Saxophone quartet generation and editing (single case)

The original concept was to generate **four independent WAV recordings** for soprano, alto, tenor, and baritone saxophones, convert each into MIDI, and merge the parts into one SMF. **The first actual attempt instead generated the entire quartet in one pass.** Synchronized generation of four independent solos was not demonstrated.

### Step 1: Generate a full quartet arrangement

According to the creator, the initial output contained unwanted piano and percussion. It did not comply with the requested instrumentation.

> **Missing reproducibility input:** The original Step 1 generation prompt has not been preserved in this README. The record cannot establish whether the unwanted instruments resulted from ambiguous instructions or model behavior.

### Step 2: Edit out unwanted instruments

The following editing instruction was applied to the generated track:

```text
Remove all drums, percussion, piano, keyboards, and bass. Keep only the four saxophones (soprano, alto, tenor, and baritone saxophones) as a pure acoustic chamber saxophone quartet.
```

Based on the creator's listening assessment, the revised WAV had the intended saxophone quartet sound and was subsequently converted to MP3. **This two-stage procedure was useful in the reported case; repeatability across prompts and generations has not been established.**

> When the editing interface offers multiple candidates, retaining both for comparison of instrument leakage, separation, warmth, and artifacts may be useful. Candidate count and credit usage depend on the service's actual interface and terms.

### MIDI score status

The original **four independent WAVs → individual MIDI files → merged SMF** workflow remains **unfinished**. Successful generation of quartet-like audio does not establish successful creation of an accurate four-part MIDI score.

## 🌊 Experiment B: 1980s City Pop, “Coastal Drive”

Piano and percussion, unwanted in the quartet experiment, were intentionally incorporated into the City Pop arrangement. A saxophone quartet performance of “Take Five” viewed on YouTube inspired the idea of **arranging by time segment**, not reproducing the existing composition's melody or structure.

### Musical specification

| Parameter | Requested setting |
|---|---|
| Style and setting | 1980s Japanese City Pop; bright coastal drive |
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

> **Specification inconsistency:** At 116 BPM in 4/4, one bar lasts approximately 2.06897 seconds. The first six sections total 80 bars (approximately 165.517 seconds), but their specified end time is 170 seconds. The original prompt is preserved for reproducibility. Future versions should derive timestamps from bar counts. For example, 94 bars would last about 194.483 seconds; this does **not** establish that the actual recording contains 94 bars.

## 📏 Coastal Drive: Quantitative WAV header and duration verification

**Verification date: December 27, 2026.** The creator used Windows 11 PowerShell to read the local `Coastal Drive.wav` and inspect its RIFF/WAVE header and chunks.

### Audio format and measured values

| Parameter | Measured or calculated result |
|---|---:|
| Total WAV file size | **38,611,576 bytes** |
| RIFF size | 38,611,568 bytes |
| Format Tag | **1 (PCM)** |
| Channels | **2 (stereo)** |
| Sample rate | **48,000 Hz** |
| Bit depth | **16 bit** |
| Byte Rate | **192,000 bytes/sec** |
| Block Align | **4 bytes/frame** |
| `data` chunk | **37,304,320 bytes** |
| Total sample frames | **9,326,080** |
| **Calculated duration** | **194.293333333… seconds** |
| Target duration | 195 seconds |
| Difference from target | **−0.706666667… seconds** |
| Relative difference | **approximately 0.3624%** |
| Google Flow Music display | 3:14 |

```text
Byte Rate = 48,000 × 2 × (16 / 8) = 192,000 bytes/sec
Sample Frames = 37,304,320 / 4 = 9,326,080
Duration = 9,326,080 / 48,000 = 194.293333333... seconds
Relative difference = |194.293333333... - 195| / 195 × 100 ≈ 0.3624%
```

### RIFF chunk structure

| Chunk ID | Data size (bytes) | Description / limitation |
|---|---:|---|
| `fmt ` | 16 | PCM format information |
| `LIST` | 94 | Metadata area |
| `data` | 37,304,320 | Audio samples |
| `id3 ` | 1,294,133 | Metadata area |
| `C2PA` | 12,959 | Potential provenance-related data |

The difference between total file size and `data` size is **1,307,256 bytes**, accounted for by non-audio chunks, RIFF/chunk headers, and padding. A `C2PA` chunk was observed, but its content and signature validity have **not** been verified. **C2PA and SynthID are different technologies**; this inspection does not determine whether SynthID is present.

**Verified:** WAV format fields, audio data size, sample frame count, and arithmetic consistency of the calculated duration. **Not verified:** actual 116 BPM, section onset times, chord progression, instrumentation, or musical quality. A close total duration alone does not demonstrate compliance with individual arrangement instructions.

## 🔬 Technical discussion: Converting mixed WAV audio to MIDI

In a saxophone quartet mix, **each instrument has its own fundamental and harmonic series**. If the fundamentals are `f₁, f₂, f₃, f₄`, components near `n × fᵢ` (`n = 1, 2, 3, ...`) may be present. Harmonics from one instrument can overlap another instrument's fundamental, so simple FFT peak detection can misattribute notes and instruments. Saxophones also share similar spectral envelopes and attack characteristics, while simultaneous notes cause temporal and spectral masking.

Radio engineering offers **an explanatory analogy involving overlapping frequency components**. However, normal musical harmonics are not equivalent to regulatory *spurious emissions*. Difficulty with basic FFT separation does not mean that machine-learning source separation or multi-pitch estimation is fundamentally impossible. Nor should a linear mixture automatically be described as *intermodulation distortion*.

| Goal | Recommended approach | Rationale |
|---|---|---|
| Finished audio (WAV/MP3) | Generate and arrange with Google Flow Music | Produce recordings with timbre and performance expression |
| Editable four-part MIDI (SMF) | Direct note-event composition and validation in DAW/DTM | Explicit control over pitches, onsets, durations, and tracks |
| Transcription of a mixed recording | Source separation + multi-pitch estimation + manual correction | Estimated notes require verification |

Direct MIDI composition avoids audio-transcription false notes but does not automatically guarantee correct orchestration or musical quality.

## ✅ Experimental results and verification status

| Item | Status | Evidence / limitation |
|---|---|---|
| Full-mix WAV intended as sax quartet | Attempted | Initial output reportedly contained accompaniment |
| Editing out unwanted instruments | Successful by creator's listening assessment | No independent acoustic analysis |
| WAV → MP3 | Completed | MP3 recordings prepared for publication |
| Four independently synchronized solo WAVs | Not demonstrated | Original concept only |
| Accurate four-part MIDI score | **Not achieved** | No validated four-part SMF completed |
| Time-segmented City Pop prompt | Used | Verbatim prompt reproduced above |
| Coastal Drive duration | **Calculated and cross-checked** | 194.293333333… s, relative difference about 0.3624% |
| WAV format and chunks | **Inspected** | PCM 48 kHz/16 bit/2 ch; LIST, ID3, and C2PA observed |
| Actual BPM, section boundaries, instruments | Not verified | Requires direct audio analysis |
| Audio analysis by Edge Copilot | Unavailable in tested setup | Player display was accessible; audio waveform was not |

### Next verification steps

1. Recover the original Step 1 prompt to document reproducible input conditions.
2. Independently check the WAV format and duration with another tool if needed.
3. Measure actual beat positions against **116 BPM**.
4. Check section transitions, especially the requested **tenor sax solo around 1:42**, by listening and waveform analysis.
5. Repeat generation with the same prompt to study repeatability.
6. If an accurate MIDI score is needed, evaluate direct note-based DTM composition separately from audio transcription.

## 📁 Directory structure (principal files)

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

- The creator reports that MP3 recordings in `music/` were produced using Google's music-generation service.
- **The MIT License for documentation/source code is separate from audio usage conditions.** Before redistributing or commercially using recordings, check the terms applicable at generation time and relevant rights. The applicable terms version and review date have not been recorded.
- The creator does not intend to assert exclusive copyright in the AI-generated recordings; this does not waive third-party rights or override service terms.
- Audio may contain watermarking technologies such as SynthID, but their presence has not been verified.
- Recordings are provided **AS IS**. Users should verify applicable conditions.

**Recordings:** [Step 1](music/city-twilight-step1-with-rhythm.mp3) · [Step 2](music/city-twilight-step2-pure-sax-quartet.mp3) · [Coastal Drive](music/coastal-drive-80s-citypop-vocal.mp3)

## 📝 Documentation license

Documentation and source code in this repository, insofar as the rights holder can license them, are distributed under the [MIT License](LICENSE). See the preceding section for the separate status of audio assets.

Copyright (c) 2026 Yoshiaki Koizumi (JA142397)
