Markdown
# Saxophone Quartet Prompts (Spec v3.1 — Basic Pitch Optimization)

Spotify Basic Pitch（ブラウザ版）での **MIDI変換精度を最大化** するために、奏法・音色・タイミング・音域の制約を強化した Google Flow Music 用プロンプト仕様です。

## 変更履歴（v3.0 → v3.1）
- **奏法・音色制約の追加:** `no vibrato`, `straight tone`, `no reverb`, `no breath noise`, `no slides`, `no pitch bends`, `clean articulation` を指定し、ピッチベンド過多・極短ゴミ音（ゴーストノート）を抑制
- **タイミング制約の追加:** `strict tempo 100 BPM`, `metronomic timing`, `quantized feel`, `no rubato` を指定し、4パート統合時の後半の拍ズレを抑制
- **音域の明記:** 実音（Concert Pitch）での推奨音域をパートごとに分離し、和音の濁りを防止

## 共通仕様
| 項目 | 設定値 |
| :--- | :--- |
| ジャンル / 編成 | Smooth Jazz / Solo Saxophone（伴奏なし・完全モノフォニック） |
| テンポ | 100 BPM（`strict tempo`, `metronomic timing`） |
| 拍子 | 4/4 |
| 小節数 | 8小節 |
| キー（実音 / Concert Pitch） | C Major |
| コード進行（2小節ずつ） | `\| Cmaj7 \| Cmaj7 \| Am7 \| Am7 \| Dm7 \| Dm7 \| G7 \| G7 \|` |
| ローカル変換用音源 | WAV（`.gitignore` 対象） |
| GitHub公開・試聴用音源 | MP3（`audio/` に配置） |

---

## 1. Soprano Saxophone（主旋律）
- **GM Program Number:** `64`（Track 1）
- **想定音域:** `C5` 〜 `G6`
- **ファイル名:** `soprano.wav`（変換用） / `soprano.mp3`（公開用） / `soprano.mid`（変換後MIDI）

```text
Solo soprano saxophone melody, strictly monophonic, NO backing track, NO drums, NO piano, NO bass.
Audio & Playing constraints: dry studio recording, no reverb, no echo, no vibrato, straight tone, no breath noise, no slides, no pitch bends, clean articulation with clear attack and well-separated notes.
Timing: strict tempo 100 BPM, metronomic timing, quantized feel, no rubato, time signature 4/4, length 8 bars.
Key: C Major (concert pitch).
Chord progression (2 bars each): | Cmaj7 | Cmaj7 | Am7 | Am7 | Dm7 | Dm7 | G7 | G7 |.
Register & Role: High register (around C5 to G6), lyrical yet crisp lead melody with clear rests between phrases.
2. Alto Saxophone（上ハモリ・対旋律）
GM Program Number: 65（Track 2）

想定音域: G4 〜 C6

ファイル名: alto.wav（変換用） / alto.mp3（公開用） / alto.mid（変換後MIDI）

Plaintext
Solo alto saxophone harmony part, strictly monophonic, NO backing track, NO drums, NO piano, NO bass.
Audio & Playing constraints: dry studio recording, no reverb, no echo, no vibrato, straight tone, no breath noise, no slides, no pitch bends, clean articulation with clear attack and well-separated notes.
Timing: strict tempo 100 BPM, metronomic timing, quantized feel, no rubato, time signature 4/4, length 8 bars.
Key: C Major (concert pitch).
Chord progression (2 bars each): | Cmaj7 | Cmaj7 | Am7 | Am7 | Dm7 | Dm7 | G7 | G7 |.
Register & Role: Mid-high register (around G4 to C6), steady harmony and simple counter-melody using sustained chord tones (thirds and fifths).
3. Tenor Saxophone（中低域・ガイドトーン）
GM Program Number: 66（Track 3）

想定音域: C4 〜 G5

ファイル名: tenor.wav（変換用） / tenor.mp3（公開用） / tenor.mid（変換後MIDI）

Plaintext
Solo tenor saxophone harmony part, strictly monophonic, NO backing track, NO drums, NO piano, NO bass.
Audio & Playing constraints: dry studio recording, no reverb, no echo, no vibrato, straight tone, no breath noise, no slides, no pitch bends, clean articulation with clear attack and well-separated notes.
Timing: strict tempo 100 BPM, metronomic timing, quantized feel, no rubato, time signature 4/4, length 8 bars.
Key: C Major (concert pitch).
Chord progression (2 bars each): | Cmaj7 | Cmaj7 | Am7 | Am7 | Dm7 | Dm7 | G7 | G7 |.
Register & Role: Mid-low register (around C4 to G5), simple inner voice playing long guide tones (chord thirds and sevenths) with clean note boundaries.
4. Baritone Saxophone（ベースライン）
GM Program Number: 67（Track 4）

想定音域: C2 〜 G3

ファイル名: baritone.wav（変換用） / baritone.mp3（公開用） / baritone.mid（変換後MIDI）

Plaintext
Solo baritone saxophone bassline, strictly monophonic, NO backing track, NO drums, NO piano, NO bass.
Audio & Playing constraints: dry studio recording, no reverb, no echo, no vibrato, straight tone, no breath noise, no slides, no pitch bends, clean articulation with clear attack and well-separated notes.
Timing: strict tempo 100 BPM, metronomic timing, quantized feel, no rubato, time signature 4/4, length 8 bars.
Key: C Major (concert pitch).
Chord progression (2 bars each): | Cmaj7 | Cmaj7 | Am7 | Am7 | Dm7 | Dm7 | G7 | G7 |.
Register & Role: Low register (around C2 to G3), steady walking bassline strictly on chord roots and fifths, crisp quarter notes.