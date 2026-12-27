# 🎷 Spec-Driven AI Music: Saxophone Quartet & 80s City Pop

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Audio: MP3](https://img.shields.io/badge/Audio-MP3-blue.svg)](#-検証音源mp3)
[![Status: Experimental](https://img.shields.io/badge/Status-Experimental-green.svg)](#-実験結果と検証状況)

**日本語** | [English](README.en.md)

Google Flow Musicを利用し、**サックス四重奏の生成・編曲**と**時間帯別の編曲指定による1980年代風City Pop制作**を試みた仕様駆動AI音楽制作プロジェクトです。成功例に加え、不要楽器の混入、MIDI楽譜生成の未達成、実測値と未検証事項も記録します。

> **評価範囲**：音楽的な生成結果は制作者の試聴・実験報告に基づきます。公開音源の独立した音響解析はまだ行っていません。

## 🎯 目的と制作方針

- 自然言語で楽器編成、テンポ、拍子、調性、構成、時間帯ごとの役割を指定する。
- 生成結果と仕様の不一致を確認し、編曲プロンプトを修正する。
- **完成音源の制作**（WAV → 公開用MP3）と**編集可能な楽譜の制作**（MIDI/SMF）を区別する。
- 測定できた値は数値で記録し、推測・未検証事項は断定しない。

## 🎧 検証音源（MP3）

公開用MP3はリポジトリの `music/` に配置します。以下は同じリポジトリ内の相対リンクです。

| # | 音源 | 制作上の位置付け | MP3 |
|:--:|---|---|---|
| 01 | **City Twilight: Step 1 (With Rhythm)** | 四重奏を意図した初期生成。ピアノ・パーカッション等が混入したとの報告 | [再生・ダウンロード](music/city-twilight-step1-with-rhythm.mp3) |
| 02 | **City Twilight: Step 2 (Pure Sax Quartet)** | 不要な伴奏楽器を除外する編集を実施。制作者の試聴では四重奏の響きに改善 | [再生・ダウンロード](music/city-twilight-step2-pure-sax-quartet.mp3) |
| 03 | **Coastal Drive (80s City Pop, Male Vocal)** | 時間帯別の編曲指定を用いたCity Pop生成例 | [再生・ダウンロード](music/coastal-drive-80s-citypop-vocal.mp3) |

## 🛠️ 実験A：サックス四重奏の生成と編集（単一事例）

当初の構想は、ソプラノ・アルト・テナー・バリトンサックスの**独立した4つのWAV**を生成し、個別にMIDIへ変換して1つのSMFに統合することでした。ただし、実際の最初の試行は**四重奏全体の一括生成**でした。独立ソロ4本の同期生成を実証したわけではありません。

### Step 1：四重奏を意図した一括生成

初期生成では、制作者の確認によるとピアノやパーカッションが混入しました。要求した楽器編成に適合しなかった事例です。

> **追試資料の不足**：Step 1の元の生成プロンプト原文は未収録です。混入の原因がプロンプトの曖昧さかモデルの傾向かは、この記録だけでは判定できません。

### Step 2：不要楽器の除外編集

生成した楽曲に、次の編集指示を与えました。

```text
Remove all drums, percussion, piano, keyboards, and bass. Keep only the four saxophones (soprano, alto, tenor, and baritone saxophones) as a pure acoustic chamber saxophone quartet.
```

制作者の試聴では、目的とするサックス四重奏の響きを持つWAVが生成され、その後MP3へ変換されました。**この2段階の手順は今回の報告事例で有効だったものであり、他の入力や生成回での再現性は未検証**です。

> 編集画面で複数候補が提示された場合、両方保存し、不要楽器の残存、音の分離、響き、アーティファクトを比較する方法が考えられます。候補数やクレジット消費はサービスの表示・利用条件に従います。

### MIDI楽譜化の状況

当初構想の「独立4パートWAV → 個別MIDI → 統合SMF」は**未完成**です。四重奏WAVの生成成功は、正確な4声部MIDI楽譜の生成成功を意味しません。

## 🌊 実験B：1980年代City Pop「Coastal Drive」

サックス四重奏では不要だったピアノとパーカッションを、City Popでは積極的に取り入れました。YouTubeで視聴した「Take Five」のサックス四重奏から、**時間経過に沿って編曲を指定する**着想を得ました。既存曲の旋律や構造をそのまま再現する意図ではありません。

### 音楽仕様

| 項目 | 指定内容 |
|---|---|
| ジャンル・情景 | 1980s Japanese City Pop、明るい海岸沿いのドライブ |
| ボーカル | 爽やかな男性ボーカル |
| 楽器 | エレクトリックピアノ、クリーンギター、スラップベース、ドラム、軽いパーカッション、テナーサックス |
| テンポ・拍子 | **116 BPM / 4/4** |
| 調性 | E Major / C# Minor |
| 目標時間 | **3分15秒（195秒）** |

### 実際に使用した生成プロンプト（原文）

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

> **仕様上の不整合**：116 BPM・4/4では1小節が約2.06897秒、最初の6区間の合計80小節は約165.517秒ですが、指定終了時刻は170秒です。原文は実験再現のため保存しています。今後は小節数を基準に時刻を計算する改善が必要です。例えば94小節は約194.483秒となりますが、実際の音源が94小節であることを示すものではありません。

## 📏 Coastal Drive：WAVヘッダーと再生時間の定量的検証

**検証日：2026年12月27日**。Windows 11のPowerShellでローカルの `Coastal Drive.wav` を読み取り、RIFF/WAVEヘッダーと各チャンクを解析しました。

### 音声形式と測定値

| 項目 | 実測・算出結果 |
|---|---:|
| WAVファイル全体 | **38,611,576 bytes** |
| RIFFサイズ | 38,611,568 bytes |
| Format Tag | **1（PCM）** |
| チャンネル数 | **2（ステレオ）** |
| サンプリング周波数 | **48,000 Hz** |
| ビット深度 | **16 bit** |
| Byte Rate | **192,000 bytes/sec** |
| Block Align | **4 bytes/フレーム** |
| `data` チャンク | **37,304,320 bytes** |
| 総サンプルフレーム数 | **9,326,080** |
| **算出再生時間** | **194.293333333…秒** |
| 目標時間 | 195秒 |
| 目標との差 | **−0.706666667…秒** |
| 相対差 | **約0.3624％** |
| Google Flow Musicの表示 | 3分14秒 |

```text
Byte Rate = 48,000 × 2 × (16 / 8) = 192,000 bytes/sec
Sample Frames = 37,304,320 / 4 = 9,326,080
Duration = 9,326,080 / 48,000 = 194.293333333... seconds
Relative difference = |194.293333333... - 195| / 195 × 100 ≈ 0.3624%
```

### RIFFチャンク構成

| チャンクID | データ長（bytes） | 内容・留保 |
|---|---:|---|
| `fmt ` | 16 | PCMフォーマット情報 |
| `LIST` | 94 | メタデータ領域 |
| `data` | 37,304,320 | 音声データ |
| `id3 ` | 1,294,133 | メタデータ領域 |
| `C2PA` | 12,959 | 来歴情報に関係する可能性がある領域 |

全ファイルサイズと `data` サイズの差は **1,307,256 bytes** で、非音声チャンク、RIFF・チャンクヘッダー、パディングにより説明できます。`C2PA` チャンクの存在は確認しましたが、内容や署名の有効性は検証していません。**C2PAとSynthIDは別の技術**であり、SynthIDの有無はこの解析からは分かりません。

**確認できたこと**：WAV形式、音声データサイズ、サンプルフレーム数、再生時間の算術的整合性。**未確認**：実際の116 BPM、各セクションの開始時刻、コード進行、楽器編成、音楽的な完成度。全体時間が近いだけで、個々の編曲指示の実現を証明するものではありません。

## 🔬 技術的考察：混合WAVからMIDIへの変換

サックス四重奏の混合音声では、各楽器が**独立した基音と倍音系列**を持ちます。各声部の基音を `f₁, f₂, f₃, f₄` とすると、`n × fᵢ`（`n = 1, 2, 3, ...`）に相当する成分が現れ得ます。ある楽器の倍音が別の楽器の基音付近に重なるため、単純なFFTピーク検出では音符や楽器の帰属を誤ることがあります。さらに同じサックス属ではスペクトル包絡やアタック特性が似ており、同時発音時の時間・周波数マスキングも分離を難しくします。

無線工学の高調波解析とは**周波数成分の重畳という説明上の類似性**があります。ただし楽器の正常な倍音は、無線工学の「不要発射・スプリアス」と同一ではありません。単純なFFTで分離が難しいことは、機械学習による音源分離・多重音高推定が原理的に不可能であることを意味しません。また、線形に重なった音を直ちに「相互変調歪み」と呼ぶのも不適切です。

| 目的 | 推奨アプローチ | 理由 |
|---|---|---|
| 完成音源（WAV/MP3） | Google Flow Musicで生成・編曲 | 音色と演奏表現を含む作品を制作 |
| 編集可能な4声部MIDI（SMF） | DTM・音符データの直接作成と検証 | 音高、発音時刻、長さ、トラックを明示的に制御 |
| 混合音源からの採譜 | 音源分離＋多重音高推定＋手動修正 | 推定誤差の検証が必要 |

直接MIDIを作る方式は音声認識由来の誤検出を避けられますが、正しい編曲や音楽的完成度を自動的に保証するものではありません。

## ✅ 実験結果と検証状況

| 項目 | 状況 | 根拠・留保 |
|---|---|---|
| SAX4重奏を意図した一括WAV生成 | 実施 | 初期版に伴奏楽器が混入したとの報告 |
| 編集指示による不要楽器の除外 | 制作者の試聴では成功 | 独立した音響解析は未実施 |
| WAV → MP3 | 成功 | 公開用MP3を作成 |
| 独立した4つのソロWAVの同期生成 | 未実証 | 当初構想段階 |
| 正確な4パートMIDI楽譜 | **未達成** | 検証済みSMFは未完成 |
| City Popの時間帯別プロンプト | 実施 | 原文を掲載 |
| Coastal Driveの再生時間 | **算出・検算済み** | 194.293333333…秒、相対差約0.3624％ |
| WAVの形式とチャンク | **確認済み** | PCM 48kHz/16bit/2ch、LIST・ID3・C2PAを確認 |
| 実測BPM・区間開始時刻・楽器構成 | 未検証 | 直接の音声解析が必要 |
| Edge版Copilotによる再生音声解析 | 今回の環境では不可 | プレーヤーの画面情報は取得、波形にはアクセスできず |

### 今後の検証項目

1. Step 1の元生成プロンプトを復元し、追試条件を補完する。
2. 必要に応じて別ツールでWAV形式・再生時間を独立検算する。
3. 116 BPMと実際の拍位置を測定する。
4. **1:42付近のテナーサックス・ソロ開始**など、区間境界を聴取・波形解析で確認する。
5. 同一プロンプトで複数回生成し、再現性を比較する。
6. MIDI楽譜が必要な場合、音符から作るDTM方式と音声から推定する方式を別々に検討する。

## 📁 ディレクトリ構成（主要ファイル）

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

- `music/` のMP3は、制作者がGoogleの音楽生成サービスを利用して制作したものとして公開しています。
- **ドキュメント・ソースコードに適用するMIT Licenseと音源の利用条件は別です。** 音源の再配布や商用利用は、生成時に適用されるサービス利用規約および関係する権利を確認した上で判断してください。適用規約の版・確認日時は未記録です。
- 制作者はAI生成音源について独占的な著作権を主張しない方針ですが、第三者の権利やサービス利用条件が消滅するわけではありません。
- SynthID等の電子透かしが含まれる可能性がありますが、含有の有無は未検証です。
- 音源は現状有姿（AS-IS）で提供します。利用者は適用条件をご確認ください。

**公開音源：** [Step 1](music/city-twilight-step1-with-rhythm.mp3) · [Step 2](music/city-twilight-step2-pure-sax-quartet.mp3) · [Coastal Drive](music/coastal-drive-80s-citypop-vocal.mp3)

## 📝 ドキュメントライセンス

本リポジトリのドキュメント・ソースコードのうち権利者が許諾できる部分は、[MIT License](LICENSE) に従います。音源の権利・利用条件は前節をご確認ください。

Copyright (c) 2026 Yoshiaki Koizumi (JA142397)
