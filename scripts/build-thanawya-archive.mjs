/**
 * Zero-dependency build-time generator for Thanawya compact THN2 binary archive.
 *
 * Reads the git-tracked `public/thanawya/data.json.gz`, emits `archive-2026.gz`
 * into both `public/thanawya/` (for local `vite dev`) and `dist/thanawya/`
 * (for Vercel production), verifies 100% lossless round-trip integrity, and
 * removes `dist/thanawya/data.json.gz` so production only ships the compact archive.
 *
 * THN2 binary format (little-endian):
 *   Header (16B): magic "THN2" (4B) | count (u32) | casesLen (u32) | namesLen (u32)
 *   Body:
 *     casesJson   (casesLen bytes, UTF-8 JSON array)
 *     firstSeat   (u32)
 *     seatDeltas  (u16[count - 1], strictly ascending deltas < 65535)
 *     degHalf     (u16[count], Math.round(degree * 2) or 0xFFFF for empty)
 *     caseIdx     (u8[count])
 *     namesUtf8   (namesLen bytes, "\n"-joined cleaned Arabic names)
 */

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import assert from 'node:assert/strict';

const ROOT = process.cwd();
const SRC_PATH = path.join(ROOT, 'public', 'thanawya', 'data.json.gz');
const PUBLIC_OUT = path.join(ROOT, 'public', 'thanawya', 'archive-2026.gz');
const DIST_DIR = path.join(ROOT, 'dist', 'thanawya');
const DIST_OUT = path.join(DIST_DIR, 'archive-2026.gz');
const DIST_LEGACY = path.join(DIST_DIR, 'data.json.gz');

const MISSING_DEGREE = 0xffff;
const EXPECTED_EDGE_SEATS = new Set([
  '2769465',
  '2706404',
  '2789955',
  '2003983',
  '2002260',
  '2434247',
]);

function formatDegHalf(dh) {
  if (dh === MISSING_DEGREE) return '';
  const whole = dh >> 1;
  return dh & 1 ? `${whole}.5` : String(whole);
}

function quickValidateArchive(filePath) {
  try {
    const gz = fs.readFileSync(filePath);
    const raw = zlib.gunzipSync(gz);
    if (raw.length < 16) return false;
    return (
      raw[0] === 0x54 && // T
      raw[1] === 0x48 && // H
      raw[2] === 0x4e && // N
      raw[3] === 0x32 // 2
    );
  } catch {
    return false;
  }
}

function main() {
  if (!fs.existsSync(SRC_PATH)) {
    throw new Error(`Source dataset not found: ${SRC_PATH}`);
  }

  const t0 = performance.now();
  const srcStat = fs.statSync(SRC_PATH);
  let gzBytes = null;

  // Reuse cached public archive if up to date and valid
  if (
    fs.existsSync(PUBLIC_OUT) &&
    fs.statSync(PUBLIC_OUT).mtimeMs >= srcStat.mtimeMs &&
    quickValidateArchive(PUBLIC_OUT)
  ) {
    console.log(`[thanawya] Reusing cached ${path.relative(ROOT, PUBLIC_OUT)}`);
    if (fs.existsSync(path.join(ROOT, 'dist'))) {
      fs.mkdirSync(DIST_DIR, { recursive: true });
      fs.copyFileSync(PUBLIC_OUT, DIST_OUT);
    }
    if (fs.existsSync(DIST_LEGACY)) {
      fs.unlinkSync(DIST_LEGACY);
      console.log(`[thanawya] Removed legacy ${path.relative(ROOT, DIST_LEGACY)}`);
    }
    return;
  }

  console.log(`[thanawya] Reading ${path.relative(ROOT, SRC_PATH)} ...`);
  const srcGz = fs.readFileSync(SRC_PATH);
  const srcRaw = zlib.gunzipSync(srcGz);
  const data = JSON.parse(srcRaw.toString('utf8'));

  const cases = data.c;
  const records = data.d;
  const count = records.length;
  console.log(
    `[thanawya] Loaded ${count.toLocaleString()} records, ${cases.length} cases in ${Math.round(performance.now() - t0)} ms`
  );

  const seats = new Uint32Array(count);
  const degHalf = new Uint16Array(count);
  const caseIdx = new Uint8Array(count);
  const names = new Array(count);
  let cleanedCount = 0;

  for (let i = 0; i < count; i++) {
    const r = records[i];
    const seatVal = parseInt(r[0], 10);
    assert.ok(Number.isInteger(seatVal) && seatVal >= 0, `Invalid seat at ${i}: ${r[0]}`);
    seats[i] = seatVal;

    let nm = String(r[1] ?? '');
    if (nm.includes('_x000D_')) {
      nm = nm.replace(/_x000D_/g, '');
      cleanedCount++;
    }
    nm = nm.trim();
    assert.ok(!nm.includes('\n'), `Newline in name for seat ${r[0]}`);
    names[i] = nm;

    const degStr = String(r[2] ?? '').trim();
    if (degStr === '') {
      degHalf[i] = MISSING_DEGREE;
    } else {
      const dVal = Number.parseFloat(degStr);
      const dh = Math.round(dVal * 2);
      assert.ok(dh >= 0 && dh <= 640, `Unexpected degree ${degStr} for seat ${r[0]}`);
      assert.equal(formatDegHalf(dh), degStr, `Degree round-trip mismatch for seat ${r[0]}`);
      degHalf[i] = dh;
    }

    const ci = Number(r[3]);
    assert.ok(ci >= 0 && ci < cases.length && ci <= 255, `Invalid case index ${ci} at ${i}`);
    caseIdx[i] = ci;
  }

  const deltas = new Uint16Array(Math.max(0, count - 1));
  let maxDelta = 0;
  for (let i = 1; i < count; i++) {
    const d = seats[i] - seats[i - 1];
    assert.ok(d > 0 && d < 65535, `Invalid seat delta at ${i}: ${d}`);
    if (d > maxDelta) maxDelta = d;
    deltas[i - 1] = d;
  }

  const casesBuf = Buffer.from(JSON.stringify(cases), 'utf8');
  const namesBuf = Buffer.from(names.join('\n'), 'utf8');

  const totalLen =
    16 +
    casesBuf.length +
    4 +
    deltas.length * 2 +
    count * 2 +
    count +
    namesBuf.length;

  const rawBuf = Buffer.allocUnsafe(totalLen);
  let off = 0;

  rawBuf.write('THN2', off, 'ascii');
  off += 4;
  rawBuf.writeUInt32LE(count, off);
  off += 4;
  rawBuf.writeUInt32LE(casesBuf.length, off);
  off += 4;
  rawBuf.writeUInt32LE(namesBuf.length, off);
  off += 4;

  casesBuf.copy(rawBuf, off);
  off += casesBuf.length;

  rawBuf.writeUInt32LE(seats[0], off);
  off += 4;

  for (let i = 0; i < deltas.length; i++) {
    rawBuf.writeUInt16LE(deltas[i], off);
    off += 2;
  }

  for (let i = 0; i < count; i++) {
    rawBuf.writeUInt16LE(degHalf[i], off);
    off += 2;
  }

  rawBuf.set(caseIdx, off);
  off += count;

  namesBuf.copy(rawBuf, off);
  off += namesBuf.length;

  assert.equal(off, totalLen, 'Buffer write offset mismatch');

  const tGz = performance.now();
  gzBytes = zlib.gzipSync(rawBuf, { level: 7 });
  console.log(
    `[thanawya] Compressed ${(rawBuf.length / 1048576).toFixed(2)} MB -> ${(gzBytes.length / 1048576).toFixed(2)} MB (${gzBytes.length.toLocaleString()} B) in ${Math.round(performance.now() - tGz)} ms`
  );

  // Full lossless round-trip verification
  const checkRaw = zlib.gunzipSync(gzBytes);
  assert.equal(checkRaw.subarray(0, 4).toString('ascii'), 'THN2');
  const rCount = checkRaw.readUInt32LE(4);
  const rCasesLen = checkRaw.readUInt32LE(8);
  const rNamesLen = checkRaw.readUInt32LE(12);
  assert.equal(rCount, count);

  let rOff = 16;
  const rCases = JSON.parse(checkRaw.subarray(rOff, rOff + rCasesLen).toString('utf8'));
  rOff += rCasesLen;
  assert.deepEqual(rCases, cases);

  let curSeat = checkRaw.readUInt32LE(rOff);
  rOff += 4;
  const deltaStart = rOff;
  rOff += (rCount - 1) * 2;
  const degStart = rOff;
  rOff += rCount * 2;
  const caseStart = rOff;
  rOff += rCount;
  const rNames = checkRaw.subarray(rOff, rOff + rNamesLen).toString('utf8').split('\n');
  rOff += rNamesLen;

  assert.equal(rOff, checkRaw.length, 'Trailing bytes after THN2 parse');
  assert.equal(rNames.length, rCount);

  const foundEdges = new Map();
  for (let i = 0; i < rCount; i++) {
    if (i > 0) {
      curSeat += checkRaw.readUInt16LE(deltaStart + (i - 1) * 2);
    }
    const rDh = checkRaw.readUInt16LE(degStart + i * 2);
    const rCi = checkRaw[caseStart + i];
    assert.equal(curSeat, seats[i], `Seat mismatch at ${i}`);
    assert.equal(rDh, degHalf[i], `Degree mismatch at ${i}`);
    assert.equal(rCi, caseIdx[i], `Case mismatch at ${i}`);
    assert.equal(rNames[i], names[i], `Name mismatch at ${i}`);
    assert.ok(!rNames[i].includes('_x000D_'), `Uncleaned _x000D_ at ${i}`);

    const sKey = String(curSeat);
    if (EXPECTED_EDGE_SEATS.has(sKey)) {
      foundEdges.set(sKey, { deg: formatDegHalf(rDh), caseName: rCases[rCi], name: rNames[i] });
    }
  }

  for (const edge of EXPECTED_EDGE_SEATS) {
    assert.ok(foundEdges.has(edge), `Missing expected edge seat ${edge}`);
  }

  fs.mkdirSync(path.dirname(PUBLIC_OUT), { recursive: true });
  fs.writeFileSync(PUBLIC_OUT, gzBytes);

  if (fs.existsSync(path.join(ROOT, 'dist'))) {
    fs.mkdirSync(DIST_DIR, { recursive: true });
    fs.writeFileSync(DIST_OUT, gzBytes);
  }
  if (fs.existsSync(DIST_LEGACY)) {
    fs.unlinkSync(DIST_LEGACY);
    console.log(`[thanawya] Removed legacy ${path.relative(ROOT, DIST_LEGACY)}`);
  }

  const savingsPct = ((1 - gzBytes.length / srcStat.size) * 100).toFixed(1);
  console.log(
    `[thanawya] OK! Verified ${rCount.toLocaleString()} records | cleaned _x000D_: ${cleanedCount} | maxDelta: ${maxDelta} | size: ${(srcStat.size / 1048576).toFixed(2)} MB -> ${(gzBytes.length / 1048576).toFixed(2)} MB (-${savingsPct}%) | total: ${Math.round(performance.now() - t0)} ms`
  );
}

main();
