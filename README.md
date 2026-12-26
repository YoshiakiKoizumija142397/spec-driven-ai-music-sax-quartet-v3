# spec-driven-ai-music-sax-quartet-v3

AI音楽の仕様駆動開発（Spec v3.0 / v3.1）として、**サックス4重奏の各パートを個別に生成 → ローカルでWAVからMIDI変換 → 世界樹（Sekaiju）で1つのSMF Format 1に統合**する実験・制作リポジトリです。

## 目的・アプローチ
従来の1曲丸ごと生成ではなく、**テンポ・拍子・小節数・キー・コード進行を完全に固定した共通仕様**のもとで、ソプラノ／アルト／テナー／バリトンの4パートをそれぞれソロ（伴奏なし・モノフォニック）で生成し、後から1つの楽譜（MIDI）に統合することで、再現性と編集性を高めます。

## 音声ファイルの運用方針
* **ローカル変換用（WAV）**: 無圧縮で変換精度を高めるため、Spotify Basic Pitch での MIDI 変換には **WAV** を使用します（`.gitignore` により GitHub へはアップロードしません）。
* **GitHub 公開・試聴用（MP3）**: リポジトリ容量を軽量に保ち、ブラウザ上で手軽に確認できるよう、公開用音源は **MP3** で配置します。

## 楽曲仕様（Spec v3.1）
| 項目 | 設定値 |
| :--- | :--- |
| ジャンル / 雰囲気 | Smooth Jazz / Warm Saxophone Quartet（伴奏なし・ソロ録音） |
| テンポ | 100 BPM |
| 拍子 | 4/4 |
| 小節数 | 8小節 |
| キー（実音 / Concert Pitch） | C Major |
| コード進行（2小節ずつ） | `\| Cmaj7 \| Cmaj7 \| Am7 \| Am7 \| Dm7 \| Dm7 \| G7 \| G7 \|` |

## 使用ツール・ワークフロー
1. **仕様・プロンプト設計:** Gemini
2. **パート別音源生成:** Google Flow Music（ブラウザ版）
   - 各パート（ソプラノ／アルト／テナー／バリトン）を個別に生成
   - 変換用の **WAV** と公開用の **MP3** を `audio/` に保存（WAVはローカル保管のみ）
3. **MIDI変換:** Spotify Basic Pitch（ブラウザ版）
   - ローカルの **WAV** ファイルを使用して各パートをモノフォニックMIDI（`.mid`）に変換し、`midi/` に保存
4. **4トラック統合・検証:** 自動統合スクリプト ＋ 世界樹（Sekaiju）
   - `scripts/merge-sax-quartet.js` で SMF Format 1 に統合し、世界樹で最終確認・再生

## トラック割り当て（GM音色）
| Track | Ch | パート名 | GM Program | Volume (CC#7) | Pan (CC#10) | 想定音域 (実音) |
| :---: | :---: | :--- | :---: | :---: | :---: | :--- |
| 0 | - | Conductor (Tempo/Time) | - | - | - | - |
| 1 | 1 | Soprano Sax | `64` | `105` | `54`（やや左） | `C5` 〜 `G6` |
| 2 | 2 | Alto Sax | `65` | `98` | `74`（やや右） | `G4` 〜 `C6` |
| 3 | 3 | Tenor Sax | `66` | `95` | `40`（左） | `C4` 〜 `G5` |
| 4 | 4 | Baritone Sax | `67` | `100` | `88`（右） | `C2` 〜 `G3` |

## 自動MIDI統合スクリプト（`scripts/merge-sax-quartet.js`）
外部ライブラリ不要（Node.js 標準モジュール `fs`, `path` のみ）で動作する、4パート統合用のスタンドアロン・スクリプトです。

### 主な処理仕様（Merge Spec v1.0 準拠）
- **入力**: `midi/` 内の `soprano.mid`, `alto.mid`, `tenor.mid`, `baritone.mid`
- **ノイズ除去**: 長さ `60 ticks`（1/32音符）未満・ベロシティ `30` 未満の極短/弱小ノートを削除
- **ピッチベンド削除**: Basic Pitch 由来のピッチベンド（`0xE0`）をすべて除外
- **頭揃え・長さ調整**: 各パートの最初のノートを **1小節目1拍目（`1:1:000`）** に揃え、**8小節（`15360 ticks`）** でカット
- **自動割り当てイベント付与**:
  - Track 0: `Conductor` / **GM System On** / テンポ `100 BPM` / 拍子 `4/4` / 調号 `C Major`
  - Track 1〜4: トラック名・MIDIチャンネル・GM音色（`64`〜`67`）・Volume（`CC#7`）・Pan（`CC#10`）を先頭に挿入
- **出力**: `midi/sax-quartet-v3.1-merged.mid`（**SMF Format 1 / 480 TPQN**）

### 使い方
```powershell
node .\scripts\merge-sax-quartet.js

```

> 出力された `sax-quartet-v3.1-merged.mid` を世界樹（Sekaiju）で開くと、Track 0〜4 のパート名・音色・音量・パンが自動で割り当てられた状態で表示されます。

## 検証チェックリスト（Spec v3.1）

* [ ] Google Flow Music で4パート（ソプラノ／アルト／テナー／バリトン）を生成し、`audio/` に変換用 WAV と公開用 MP3 を保存した
* [ ] 各パートの WAV を Spotify Basic Pitch（ブラウザ版）で変換し、`midi/` に保存した（極短のゴミ音が少ないことを確認）
* [ ] ゴミ音が多い場合は **Minimum Note Length** と **Note Segmentation** を調整して再出力した
* [ ] `node .\scripts\merge-sax-quartet.js` を実行し、`midi/sax-quartet-v3.1-merged.mid` を生成した
* [ ] 世界樹（Sekaiju）で開き、Track 0〜4 の自動割り当て・8小節のハーモニー・テンポ同期を確認した

## ディレクトリ構成

```text
spec-driven-ai-music-sax-quartet-v3/
├── README.md                  # 本ファイル（楽曲仕様・ワークフロー・スクリプト解説・検証リスト）
├── .gitignore                 # WAV等の大容量無圧縮音声のみ除外（MP3は管理対象）
├── prompts/
│   └── sax-quartet-v3.1.md    # 各パート用プロンプト仕様（Spec v3.1）
├── scripts/
│   └── merge-sax-quartet.js   # 自動MIDI統合スクリプト（Node.js標準のみ）
├── audio/                     # 公開用MP3ファイル（ローカルのWAVはGit管理外）
└── midi/                      # 個別変換MIDI ＋ 統合後のSMF Format 1

```

## ライセンス

MIT License

```