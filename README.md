# spec-driven-ai-music-sax-quartet-v3

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Audio: MP3](https://img.shields.io/badge/Audio-MP3-blue.svg)](#-検証音源フリー音源-mp3-ダウンロード)
[![Engine: Google Flow Music](https://img.shields.io/badge/Engine-Google%20Flow%20Music%20(Lyria%204)-green.svg)](#-黄金の2段階パイプライン純粋なサックス四重奏の作り方)

[日本語](./README.md) | [English](./README.en.md)

Google Flow Music（Lyria 4）を用いた **「純粋なサックス四重奏の効率的な生成手法」** および **「AI音楽生成（完成音源）とDTM（MIDI楽譜）の最適な役割分担」** を実証・記録した仕様駆動型AI音楽制作プロジェクトです。

---

## 🎯 プロジェクトの目的

生成AIで「純粋なアコースティック・サックス四重奏」を作ろうとすると、デフォルトでドラム・ベース・ピアノが混入しやすいという課題があります。一方で、完成したサックス四重奏のWAV音源をクリーンな4パートのMIDI楽譜に逆変換することは、倍音（高調波）の干渉により技術的に極めて困難な逆問題となります。

本リポジトリでは以下を実証・記録しています。

1. **黄金の2段階パイプライン**：作曲（一発生成）と編曲（不要楽器の除去）を分離したサックス四重奏生成手法
2. **タイムスタンプ（秒数指定）プロンプト仕様**：80年代シティポップを一発生成する構成制御
3. **音響学的・無線工学的な考察**：WAV → MIDI 逆変換の限界と、DTMとの現実的な役割分担

---

## 🎧 検証音源（フリー音源 MP3 ダウンロード）

「一発生成」と「2段階編曲パイプライン」の比較検証音源、および得意分野（ボーカル入り80年代シティポップ）の実証音源です。Windows 11 環境などでも直感的に扱いやすいよう、`music/` フォルダにMP3形式で格納しています。

| # | 曲名 / 内容 | 生成手法・特徴 | ダウンロード |
| :--- | :--- | :--- | :--- |
| 01 | **City Twilight (Step 1: Default Jazz Band Mix)** | タイムスタンプ指定による一発生成（ドラム・ピアノ・ベース入り） | [Download MP3](https://github.com/YoshiakiKoizumija142397/spec-driven-ai-music-sax-quartet-v3/blob/main/music/city-twilight-step1-with-rhythm.mp3) |
| 02 | **City Twilight (Step 2: Pure Saxophone Quartet Arr.)** | 編集コマンド（`Remove ... Keep only ...`）で伴奏を除去した純粋なサックス四重奏 | [Download MP3](https://github.com/YoshiakiKoizumija142397/spec-driven-ai-music-sax-quartet-v3/blob/main/music/city-twilight-step2-pure-sax-quartet.mp3) |
| 03 | **Coastal Drive (80s City Pop - Male Vocal)** | 得意分野の実証：一発生成による80年代シティポップ（爽やかな男性ボーカル＋バンド編成） | [Download MP3](https://github.com/YoshiakiKoizumija142397/spec-driven-ai-music-sax-quartet-v3/blob/main/music/coastal-drive-80s-citypop-vocal.mp3) |

---

## 📁 ディレクトリ構成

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

## 🛠️ 黄金の2段階パイプライン（純粋なサックス四重奏の作り方）

最初から「サックス4本のみ」を要求するとリズム隊が混入しやすいため、**「作曲（全体構成）」と「編曲（楽器の抽出）」** を2段階に分けます。

1. **Step 1：全体構成の作曲（一発生成）**
* タイムスタンプ（秒数指定）プロンプトで、イントロ・テーマ・ソロ・アウトロの骨格を先に生成します。


2. **Step 2：編曲（不要楽器の除去と抽出）**
* 生成されたトラックに対し、以下の編集コマンドを実行します。



```text
Remove all drums, percussion, piano, keyboards, and bass. Keep only the four saxophones (soprano, alto, tenor, and baritone saxophones) as a pure acoustic chamber saxophone quartet.

```

> **Tip:** クレジット消費なし（`No credits used`）でA/Bの2パターンが提示された場合は、両方ダウンロードして「音の分離の良さ（タイトさ）」と「響きの温かみ（チェンバー感）」を用途に応じて使い分けるのが効果的です。

---

## 🌊 得意分野の実証：80年代シティポップ（一発生成）

Google Flow Music は、**ピアノ／エレピ＋パーカッション（ドラム）＋ベース＋ギター＋サックス＋ボーカル** のように、各パートの周波数帯と役割が自然に棲み分けできる王道のバンド編成で圧倒的な完成度を発揮します。

**Coastal Drive** で使用した仕様プロンプト（抜粋）：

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

## 🔬 技術的考察：WAV → MIDI 逆変換の限界（新スプリアス問題とのアナロジー）

サックス四重奏の完成音源（WAV）から MIDI 楽譜へ変換する「逆問題」は、**無線工学における新スプリアス問題（高調波・不要発射）** と全く同じ物理構造を持っています。

* **バリトン** ＝ ベースクロック／キャリア（リズムと低域の土台）
* **テナー** ＝ 基本波（$f_0$：中域の芯）
* **アルト／ソプラノ** ＝ 高調波（$2f_0$ や 3度・5度の上声部）

実際のサックス（リード楽器）は純粋な正弦波ではなく強力な第2・第3高調波を発生させるため、4本の帯域が完全にオーバーラップします。FFTベースの音声解析ツールでは「上声部の基音」と「下声部の倍音（スプリアス）」を分離することが原理的に困難です。

### 本プロジェクトの最終方針

| 目的 | 使用するアプローチ・ツール | 理由 |
| --- | --- | --- |
| **完成音源（MP3/WAV）の制作** | **Google Flow Music（Lyria 4）** | 豊かな倍音の混ざり合い（音響）を1発生成／2段階編曲でそのまま作品化できるため |
| **正確な MIDI 楽譜（SMF）の制作** | **DTM（順問題：打ち込み / Node.js 等）** | 仕様書（キー・コード・音域）から直接基本波のノートデータを生成することで、スプリアス（ゴミ音）ゼロを実現するため |

---

## 🎵 BGM / Audio Assets（音源・著作権・利用条件について）

本リポジトリに含まれる音声ファイル（`.mp3`）は、Googleの音楽生成AI（Lyria）を使用して生成したオリジナル音源です。

* **ライセンス / 利用条件**: フリー音源として公開しています。個人・商用を問わず、ダウンロード、再生、動画やソフトウェアへの組み込みなど自由にご利用いただけます（クレジット表記は任意です）。
* **AI生成物に関する注記**: 本音源はAIによって生成されたものであり、公開者は著作権を主張しません。また、Googleの電子透かし技術（SynthID）が含まれている場合があります。
* **免責事項**: 本音源は現状のまま（AS-IS）提供されます。既存の楽曲との偶発的な類似や、本音源の利用によって生じたいかなる損害・トラブルについても、公開者は一切の責任を負いません。利用者ご自身の責任においてご使用ください。
* [city-twilight-step1-with-rhythm.mp3](https://github.com/YoshiakiKoizumija142397/spec-driven-ai-music-sax-quartet-v3/blob/main/music/city-twilight-step1-with-rhythm.mp3)
* [city-twilight-step2-pure-sax-quartet.mp3](https://github.com/YoshiakiKoizumija142397/spec-driven-ai-music-sax-quartet-v3/blob/main/music/city-twilight-step2-pure-sax-quartet.mp3)
* [coastal-drive-80s-citypop-vocal.mp3](https://github.com/YoshiakiKoizumija142397/spec-driven-ai-music-sax-quartet-v3/blob/main/music/coastal-drive-80s-citypop-vocal.mp3)

---

## 📝 ドキュメントライセンス / Documentation License

本リポジトリ内のドキュメント・仕様書は [MIT License](https://www.google.com/search?q=./LICENSE) のもとで公開しています。

Copyright (c) 2026 Yoshiaki Koizumi (JA142397)