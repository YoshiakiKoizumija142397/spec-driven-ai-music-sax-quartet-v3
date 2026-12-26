/**
 * ============================================================================
 * merge-sax-quartet.js
 * ----------------------------------------------------------------------------
 * [日本語]
 * 4つの単音MIDIファイル（soprano.mid, alto.mid, tenor.mid, baritone.mid）を
 * 読み込み、ノイズ除去・ピッチベンド削除・頭揃え（1小節目1拍目）・
 * 8小節カットを行ったうえで、GMシステムオン・トラック名・チャンネル・
 * GM音色・音量・パンを先頭に自動付与し、1つの SMF Format 1（480 TPQN）
 * ファイルに統合出力するスタンドアロン Node.js スクリプトです。
 *
 * 準拠仕様: Spec v3.1 / Merge Spec v1.0
 * 依存関係: なし（Node.js 標準モジュール fs, path のみ使用）
 * 使い方  : node ./scripts/merge-sax-quartet.js
 * 出力先  : midi/sax-quartet-v3.1-merged.mid
 *
 * [English]
 * Standalone Node.js script that merges four monophonic MIDI files
 * (soprano.mid, alto.mid, tenor.mid, baritone.mid) into a single
 * SMF Format 1 (480 TPQN) multi-track MIDI file.
 * It automatically cleans up noise notes, strips pitch bends, aligns the
 * start position to bar 1 beat 1, trims to 8 bars, and injects GM System On,
 * track names, channels, GM program numbers, volume, and pan events so that
 * DAWs and MIDI sequencers (e.g., Sekaiju) assign all four parts automatically.
 *
 * Spec        : Spec v3.1 / Merge Spec v1.0
 * Dependencies: None (Node.js built-in modules: fs, path only)
 * Usage       : node ./scripts/merge-sax-quartet.js
 * Output      : midi/sax-quartet-v3.1-merged.mid
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');

// ================= 統合仕様（Merge Spec v1.0） =================
const TARGET_TPQN = 480;
const TEMPO_BPM = 100;
const TIME_SIG_NUM = 4;
const TIME_SIG_DEN = 4; // 4/4
const MAX_BARS = 8;
const MAX_TICKS = TARGET_TPQN * TIME_SIG_NUM * MAX_BARS; // 15360 ticks

const MIN_NOTE_DURATION = 60; // 1/32音符未満（480/8 = 60 ticks）を削除
const MIN_VELOCITY = 30;      // ベロシティ30未満を削除

const MIDI_DIR = path.join(__dirname, '..', 'midi');
const OUTPUT_FILE = path.join(MIDI_DIR, 'sax-quartet-v3.1-merged.mid');

const PARTS = [
  { file: 'soprano.mid',  name: 'Soprano Sax',  ch: 0, program: 64, volume: 105, pan: 54 }, // Ch 1
  { file: 'alto.mid',     name: 'Alto Sax',     ch: 1, program: 65, volume: 98,  pan: 74 }, // Ch 2
  { file: 'tenor.mid',    name: 'Tenor Sax',    ch: 2, program: 66, volume: 95,  pan: 40 }, // Ch 3
  { file: 'baritone.mid', name: 'Baritone Sax', ch: 3, program: 67, volume: 100, pan: 88 }, // Ch 4
];

// ================= バイナリ読み書きヘルパー =================
function readVarLen(buf, pos) {
  let value = 0;
  let byte;
  do {
    byte = buf[pos++];
    value = (value << 7) | (byte & 0x7f);
  } while (byte & 0x80);
  return { value, pos };
}

function writeVarLen(value) {
  const bytes = [value & 0x7f];
  value >>= 7;
  while (value > 0) {
    bytes.unshift((value & 0x7f) | 0x80);
    value >>= 7;
  }
  return bytes;
}

function u16BE(val) {
  return [(val >> 8) & 0xff, val & 0xff];
}

function u32BE(val) {
  return [(val >> 24) & 0xff, (val >> 16) & 0xff, (val >> 8) & 0xff, val & 0xff];
}

function strBytes(str) {
  return Array.from(Buffer.from(str, 'ascii'));
}

// ================= MIDIファイル読み込み・ノート抽出 =================
function parseMidiNotes(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.toString('ascii', 0, 4) !== 'MThd') {
    throw new Error(`Invalid MIDI header: ${filePath}`);
  }
  const headerLen = buf.readUInt32BE(4);
  const numTracks = buf.readUInt16BE(10);
  const division = buf.readUInt16BE(12);
  const scale = TARGET_TPQN / division;

  let offset = 8 + headerLen;
  const activeNotes = new Map(); // key: noteNumber, value: { start, vel }
  const notes = [];

  for (let t = 0; t < numTracks; t++) {
    if (offset >= buf.length) break;
    const chunkId = buf.toString('ascii', offset, offset + 4);
    const chunkLen = buf.readUInt32BE(offset + 4);
    offset += 8;
    const trackEnd = offset + chunkLen;
    if (chunkId !== 'MTrk') {
      offset = trackEnd;
      continue;
    }

    let pos = offset;
    let tick = 0;
    let runningStatus = 0;

    while (pos < trackEnd) {
      const vl = readVarLen(buf, pos);
      tick += vl.value;
      pos = vl.pos;

      let status = buf[pos];
      if (status < 0x80) {
        status = runningStatus;
      } else {
        pos++;
        if (status < 0xf0) runningStatus = status;
      }

      if (status === 0xff) {
        // Meta Event
        pos++; // meta type
        const lenInfo = readVarLen(buf, pos);
        pos = lenInfo.pos + lenInfo.value;
      } else if (status === 0xf0 || status === 0xf7) {
        // SysEx Event
        const lenInfo = readVarLen(buf, pos);
        pos = lenInfo.pos + lenInfo.value;
      } else {
        const type = status & 0xf0;
        if (type === 0x90) {
          const note = buf[pos++];
          const vel = buf[pos++];
          if (vel > 0) {
            activeNotes.set(note, { start: Math.round(tick * scale), vel });
          } else {
            const on = activeNotes.get(note);
            if (on) {
              notes.push({ note, start: on.start, end: Math.round(tick * scale), vel: on.vel });
              activeNotes.delete(note);
            }
          }
        } else if (type === 0x80) {
          const note = buf[pos++];
          pos++; // release vel
          const on = activeNotes.get(note);
          if (on) {
            notes.push({ note, start: on.start, end: Math.round(tick * scale), vel: on.vel });
            activeNotes.delete(note);
          }
        } else if (type === 0xa0 || type === 0xb0 || type === 0xe0) {
          // Poly Pressure / Control Change / Pitch Bend (0xE0はここで読み飛ばして削除)
          pos += 2;
        } else if (type === 0xc0 || type === 0xd0) {
          pos += 1;
        }
      }
    }
    offset = trackEnd;
  }

  return notes;
}

// ================= トラックチャンク構築 =================
function buildTrackChunk(events) {
  // tick順（同一tickなら設定系を先に、NoteOffをNoteOnより先に）
  events.sort((a, b) => a.tick - b.tick || a.order - b.order);

  const data = [];
  let prevTick = 0;
  for (const ev of events) {
    const delta = Math.max(0, ev.tick - prevTick);
    data.push(...writeVarLen(delta), ...ev.bytes);
    prevTick = ev.tick;
  }
  // End of Track
  data.push(0x00, 0xff, 0x2f, 0x00);

  return Buffer.from([...strBytes('MTrk'), ...u32BE(data.length), ...data]);
}

// ================= メイン処理 =================
function main() {
  if (!fs.existsSync(MIDI_DIR)) {
    fs.mkdirSync(MIDI_DIR, { recursive: true });
  }

  const tracks = [];

  // --- Track 0: Conductor（GMシステムオン / テンポ / 拍子 / 調号） ---
  const mpqn = Math.round(60000000 / TEMPO_BPM); // 100 BPM -> 600000
  const track0Events = [
    { tick: 0, order: 0, bytes: [0xff, 0x03, ...writeVarLen(9), ...strBytes('Conductor')] },
    // GM System On: F0 05 7E 7F 09 01 F7
    { tick: 0, order: 1, bytes: [0xf0, 0x05, 0x7e, 0x7f, 0x09, 0x01, 0xf7] },
    // Tempo: 100 BPM
    { tick: 0, order: 2, bytes: [0xff, 0x51, 0x03, (mpqn >> 16) & 0xff, (mpqn >> 8) & 0xff, mpqn & 0xff] },
    // Time Signature: 4/4
    { tick: 0, order: 3, bytes: [0xff, 0x58, 0x04, TIME_SIG_NUM, 2, 24, 8] },
    // Key Signature: C Major (0, 0)
    { tick: 0, order: 4, bytes: [0xff, 0x59, 0x02, 0x00, 0x00] },
  ];
  tracks.push(buildTrackChunk(track0Events));

  // --- Track 1〜4: 各サックスパート ---
  for (const part of PARTS) {
    const filePath = path.join(MIDI_DIR, part.file);
    if (!fs.existsSync(filePath)) {
      console.warn(`[WARN] ファイルが見つかりません（スキップ）: ${part.file}`);
      continue;
    }

    let notes = parseMidiNotes(filePath);
    const rawCount = notes.length;

    // 1. ゴミ音除去（長さ < MIN_NOTE_DURATION または ベロシティ < MIN_VELOCITY）
    notes = notes.filter(n => (n.end - n.start) >= MIN_NOTE_DURATION && n.vel >= MIN_VELOCITY);

    // 2. 頭揃え（最初のノートの開始位置が0より後ろなら先頭へシフト）
    if (notes.length > 0) {
      const firstTick = Math.min(...notes.map(n => n.start));
      notes = notes.map(n => ({
        note: n.note,
        vel: n.vel,
        start: n.start - firstTick,
        end: n.end - firstTick,
      }));
    }

    // 3. 8小節カット
    notes = notes
      .filter(n => n.start < MAX_TICKS)
      .map(n => ({ ...n, end: Math.min(n.end, MAX_TICKS) }));

    // 4. イベント構築（先頭にトラック名・GM音色・音量・パンを自動付与）
    const events = [
      { tick: 0, order: 0, bytes: [0xff, 0x03, ...writeVarLen(part.name.length), ...strBytes(part.name)] },
      { tick: 0, order: 1, bytes: [0xc0 | part.ch, part.program] },       // Program Change
      { tick: 0, order: 2, bytes: [0xb0 | part.ch, 0x07, part.volume] },  // CC#7 Volume
      { tick: 0, order: 3, bytes: [0xb0 | part.ch, 0x0a, part.pan] },     // CC#10 Pan
    ];

    for (const n of notes) {
      events.push({ tick: n.start, order: 10, bytes: [0x90 | part.ch, n.note, n.vel] }); // Note On
      events.push({ tick: n.end,   order: 9,  bytes: [0x80 | part.ch, n.note, 0x00] });  // Note Off
    }

    tracks.push(buildTrackChunk(events));
    console.log(`[OK] ${part.name} (Ch ${part.ch + 1}, GM ${part.program}): ${rawCount} -> ${notes.length} notes`);
  }

  // --- SMF Format 1 ヘッダ結合・書き出し ---
  const header = Buffer.from([
    ...strBytes('MThd'),
    ...u32BE(6),
    ...u16BE(1),             // Format 1
    ...u16BE(tracks.length), // Track count
    ...u16BE(TARGET_TPQN),   // 480 TPQN
  ]);

  const outBuf = Buffer.concat([header, ...tracks]);
  fs.writeFileSync(OUTPUT_FILE, outBuf);
  console.log(`\n[DONE] 統合MIDIを出力しました: ${OUTPUT_FILE} (${outBuf.length} bytes)`);
}

main();