# 🎷 Spec-Driven AI Music: Saxophone Quartet & 80s City Pop

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Audio: MP3](https://img.shields.io/badge/Audio-MP3-blue.svg)](#-検証音源mp3)
[![Status: Experimental](https://img.shields.io/badge/Status-Experimental-green.svg)](#-実験結果と検証状況)

**日本語** | [English](README.en.md)

Google Flow Musicを用い、**サックス四重奏の生成・編曲**と、**時間区間を指定した1980年代風City Popの生成**を試みた仕様駆動AI音楽制作プロジェクトです。成功例だけでなく、不要楽器の混入、MIDI楽譜化の未達成、検証上の限界も記録します。

> **評価範囲**：音楽的な生成結果の記述は制作者の試聴・実験報告に基づきます。ここに記載した音源を独立した音響解析で検証したものではありません。

## 🎯 目的と制作方針

- 自然言語で楽器編成、テンポ、拍子、調性、構成、時間帯ごとの役割を指定する。
- 生成結果を確認し、仕様と異なる部分を編曲指示で修正する。
- **完成音源の制作**（WAV → 公開用MP3）と、**編集可能な楽譜制作**（MIDI/SMF）を分けて評価する。
- 再生時間など測定可能な項目は数値で記録し、未測定の内容は断定しない。

## 🎧 検証音源（MP3）

以下はリポジトリの `music/` に置く公開用MP3です。リンク先で再生・ダウンロードできます。

| # | 音源 | 制作上の位置付け | MP3 |
|:--:|---|---|---|
| 01 | **City Twilight: Step 1 (With Rhythm)** | サックス四重奏を意図した初期生成。ピアノ・パーカッション等が混入したと報告 | [再生・ダウンロード](music/city-twilight-step1-with-rhythm.mp3) |
| 02 | **City Twilight: Step 2 (Pure Sax Quartet)** | 編曲指示で伴奏楽器を除外した版。制作者の試聴では目的の編成に改善 | [再生・ダウンロード](music/city-twilight-step2-pure-sax-quartet.mp3) |
| 03 | **Coastal Drive (80s City Pop, Male Vocal)** | 時間帯別の編曲指定によるCity Pop生成例 | [再生・ダウンロード](music/coastal-drive-80s-citypop-vocal.mp3) |

## 🛠️ 実験A：サックス四重奏の2段階制作

当初の構想は、ソプラノ・アルト・テナー・バリトンの**独立した4つのWAV**を生成し、各音源をMIDI化して1つのSMFに統合することでした。ただし、実際の最初の試行は**四重奏全体の一括生成**であり、独立ソロ4本の同期生成を実証したわけではありません。

### Step 1：全体構成を生成

サックス四重奏を指定したものの、制作者の確認ではピアノやパーカッションが混入しました。これは**初期生成が編成仕様に適合しなかった事例**です。

### Step 2：不要楽器を除外する編曲

生成した楽曲に対し、次の編集指示を与えました。

```text
Remove all drums, percussion, piano, keyboards, and bass. Keep only the four saxophones (soprano, alto, tenor, and baritone saxophones) as a pure acoustic chamber saxophone quartet.
```

制作者の試聴では、目的とするサックス四重奏のWAVを生成でき、その後MP3へ変換しました。**「2段階」は今回有効だった制作手順**を意味し、他の入力や生成回でも必ず成功することを保証するものではありません。

> 編集画面で複数候補が提示された場合は、各候補を保存し、不要楽器の残存・音の分離・響き・アーティファクトを比較するのが有用です。クレジット消費や候補数はサービスの表示・利用条件に従います。

### MIDI楽譜化について

当初の「独立4パートWAV → 個別MIDI → 統合SMF」という工程は**未完成**です。したがって、四重奏WAVの生成成功を、4声部の正確なMIDI楽譜生成成功と解釈しないでください。

## 🌊 実験B：80年代City Pop「Coastal Drive」

サックス四重奏では不要だったピアノとパーカッションを、City Popでは積極的に編成へ取り入れました。YouTubeで視聴した「Take Five」のサックス四重奏から**時間経過に沿った編曲**の着想を得たもので、既存曲の旋律や構成の再現を目的としたものではありません。

### 音楽仕様

| 項目 | 指定値 |
|---|---|
| スタイル | 1980s Japanese City Pop、明るい海岸沿いのドライブ |
| ボーカル | 爽やかな男性ボーカル |
| 楽器 | エレクトリックピアノ、クリーンギター、スラップベース、ドラム、軽いパーカッション、テナーサックス |
| テンポ・拍子 | **116 BPM / 4/4** |
| 調性 | E Major / C# Minor |
| 目標の長さ | **3分15秒（195秒）** |

### 使用した生成プロンプト（原文）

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

> **仕様上の注意**：秒数と小節数は完全には整合していません。116 BPM・4/4では1小節は約2.069秒、80小節は約165.517秒ですが、上記6セクションの指定終了時刻は170秒です。これは使用した原文を保存するために残しており、厳密な同期を保証する仕様ではありません。

## 📏 Coastal Drive：WAV再生時間の定量的確認

2026年12月27日、Windows 11のPowerShellでローカルの `Coastal Drive.wav` を読み取り、WAVヘッダーのByte Rateと `data` チャンクサイズから再生時間を算出しました。

| 項目 | 結果 |
|---|---:|
| WAVファイルサイズ | 38,611,576 bytes |
| 目標時間 | 195.000000秒 |
| **算出された時間** | **194.293333秒** |
| 目標との差 | **−0.706667秒** |
| 相対差 | **約0.3624%** |
| Google Flow Musicの表示 | 3分14秒 |

計算：`|194.293333 − 195| / 195 × 100 ≈ 0.3624%`

これは**この1回の生成結果について全体の長さが目標に近い**ことを示します。一般的な非圧縮PCM WAVを前提とするヘッダー解析の結果であり、フォーマット詳細・サンプル数による独立検算は未実施です。**実際のBPM、各区間の切替時刻、コード進行、楽器の識別を検証したものではありません。**

## 🔬 技術的考察：混合WAVからMIDIへの変換

サックス四重奏の混合音声では、各楽器が**それぞれ独立した基音と倍音系列**を持ちます。各声部の基音を `f₁, f₂, f₃, f₄` とすると、音響信号には各 `n × fᵢ`（`n = 1, 2, 3, ...`）に対応する成分が現れ得ます。ある楽器の倍音が別の楽器の基音付近に重なるため、単純なFFTピーク検出だけでは、音符と楽器の帰属を誤ることがあります。

この現象は、無線工学で高調波や周波数成分を区別する考え方との**説明上のアナロジー**として捉えられます。ただし、楽器の正常な倍音を無線の「不要発射・スプリアス」と同一視するのは正確ではありません。また、FFTのみでの分離が難しいことは、機械学習等を用いた音源分離・多重音高推定が原理的に不可能であることを意味しません。

| 目的 | 推奨アプローチ | 理由 |
|---|---|---|
| 完成音源（WAV/MP3） | Google Flow Musicによる生成・編曲 | 音色と演奏表現を含む音響作品を制作する |
| 編集可能な4声部MIDI（SMF） | DTM・音符データの直接作成・検証 | 音高、発音時刻、長さ、トラックを明示的に制御できる |
| 既存の混合音源からの採譜 | 音源分離＋多重音高推定＋手動修正 | 推定誤差があるため結果の検証が必要 |

直接MIDIを作成する方式は、音声認識由来の誤検出を避けられますが、**正しい編曲や音楽的完成度まで自動的に保証するものではありません。**

## ✅ 実験結果と検証状況

| 項目 | 状況 | 根拠・留保 |
|---|---|---|
| サックス四重奏を意図した一括WAV生成 | 実施 | 初期版は伴奏楽器が混入したとの報告 |
| 編曲指示による不要楽器の除外 | 制作者の試聴では成功 | 独立した音響解析は未実施 |
| WAV → MP3 | 成功 | 公開用MP3を作成 |
| 独立した4つのソロWAVの同期生成 | 未実証 | 当初の構想段階 |
| 4パートMIDI楽譜の完成 | **未達成** | 正確な4声部SMFは未完成 |
| City Popの時間帯別プロンプト | 実施 | 上記の原文を記録 |
| Coastal Driveの全体時間 | 算出済み | 194.293333秒、目標との差約0.3624% |
| 実測BPM・区間開始時刻・楽器構成 | 未検証 | 音声データの独立解析が必要 |
| Edge版Copilotによる再生音声解析 | 今回の環境では不可 | 画面上のファイル名・時間は取得できたが、音声波形にはアクセスできなかった |

### 次の検証項目

1. WAVのサンプルレート、チャンネル数、サンプル数を確認して時間を独立検算する。
2. 116 BPMと実際の拍位置を測定する。
3. 特に **1:42付近のテナーサックス・ソロ開始**など、指定した区間境界を聴取・波形解析で検証する。
4. 同一プロンプトで複数回生成し、仕様適合性と再現性を比較する。
5. MIDI楽譜が必要な場合は、音符から作るDTM方式と音声から推定する方式を分けて検討する。

## 📁 ディレクトリ構成（本READMEで参照する主要ファイル）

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

## 🎵 音源・著作権・利用条件

- `music/` のMP3は、制作者がGoogleの音楽生成サービスを使用して制作したものとして公開しています。
- **ドキュメントやソースコードに適用するMIT Licenseと、音源の利用条件は別です。** 音源の再配布・商用利用の可否は、生成時に適用されるサービス利用規約および関係する権利を確認した上で判断してください。
- 制作者はAI生成音源について独占的な著作権を主張しない方針ですが、これにより第三者の権利やサービス利用条件が消滅するわけではありません。
- SynthID等の電子透かしが含まれる可能性があります。含有の有無は本実験では確認していません。
- 音源は現状有姿（AS-IS）で提供されます。利用に当たっては適用条件を確認してください。

**公開音源：** [Step 1](music/city-twilight-step1-with-rhythm.mp3) · [Step 2](music/city-twilight-step2-pure-sax-quartet.mp3) · [Coastal Drive](music/coastal-drive-80s-citypop-vocal.mp3)

## 📝 ドキュメントライセンス

本リポジトリのドキュメントおよびソースコードのうち権利者が許諾できる部分は、[MIT License](LICENSE) に従います。音声ファイルの権利・利用条件は前節を参照してください。

Copyright (c) 2026 Yoshiaki Koizumi (JA142397)
