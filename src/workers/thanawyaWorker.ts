// Web Worker for Thanawya High School Results Processing, Analytics & Fast Search
// Supports compact THN2 binary archives (with legacy JSON fallback) and flat IndexedDB caching.

export interface Record4 {
  0: string; // seat
  1: string; // name
  2: string; // degree
  3: number; // caseIdx
}

export interface CompactData {
  c: string[];  // cases
  d: Record4[]; // records
}

export interface StudentRankStats {
  rankAll: number;
  totalScoredAll: number;
  percentileAll: number;
  rankPass: number | null;
  totalFullPass: number;
  percentilePass: number | null;
  tiedCount: number;
}

export interface SearchOptions {
  query: string;
  subQuery?: string; // Instant sub-filter applied across ALL search hits
  statusFilter: string; // 'all' or specific case
  minScore: number | null;
  maxScore: number | null;
  sortBy: 'rel' | 'score_desc' | 'score_asc' | 'seat_asc' | 'name_asc';
  matchMode: 'smart' | 'exact' | 'fuzzy';
  page: number;
  perPage: number;
  requestId?: number;
}

interface FlatIDBPayload {
  cases: string[];
  seats: Uint32Array;
  degHalf: Uint16Array;
  caseIdx: Uint8Array;
  sigLo: Uint32Array;
  sigHi: Uint32Array;
  rawNamesStr: string;
  normNamesStr: string;
}

interface CachedBaseResult {
  key: string;
  indices: Int32Array;
  scores: Int32Array;
  fuzzyFallback: boolean;
}

interface CachedSortedResult {
  key: string;
  indices: Int32Array;
  scores: Int32Array;
  fuzzyFallback: boolean;
}

const MISSING_DEGREE = 0xFFFF;
const MAX_HALF_SCORE = 640; // 320.0 * 2
const PASS_HALF_SCORE = 320; // 160.0 * 2
const DB_NAME = 'ThanawyaDB_v3';
const STORE_NAME = 'cohorts';

// Flat in-memory columnar arrays
let COUNT = 0;
let CASES: string[] = [];
let NORM_CASES: string[] = [];
let CASE_COUNTS: number[] = [];
let SEATS: Uint32Array = new Uint32Array(0);
let DEG_HALF: Uint16Array = new Uint16Array(0);
let CASE_IDX: Uint8Array = new Uint8Array(0);
let SIG_LO: Uint32Array = new Uint32Array(0);
let SIG_HI: Uint32Array = new Uint32Array(0);
let RAW_NAMES: string[] = [];
let NORM_NAMES: string[] = [];
let PASS_CASE_FLAGS: Uint8Array = new Uint8Array(0);

// Score histograms for O(1) rank & percentile computation
let ALL_SCORED_HIST: Uint32Array = new Uint32Array(MAX_HALF_SCORE + 2);
let ALL_HIGHER_PREFIX: Uint32Array = new Uint32Array(MAX_HALF_SCORE + 2);
let PASS_FULL_HIST: Uint32Array = new Uint32Array(MAX_HALF_SCORE + 2);
let PASS_HIGHER_PREFIX: Uint32Array = new Uint32Array(MAX_HALF_SCORE + 2);
let TOTAL_SCORED_ALL = 0;
let TOTAL_FULL_PASS = 0;

let IS_READY = false;
let ACTIVE_COHORT_KEY = 'cohort_2026';

// Two-level query cache
let cachedBase: CachedBaseResult | null = null;
let cachedSorted: CachedSortedResult | null = null;

// Fast digit conversion (Arabic-Indic ٠-٩ & Extended Arabic-Indic ۰-۹ -> ASCII 0-9)
function normalizeDigits(str: string): string {
  let out = '';
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    if (code >= 0x0660 && code <= 0x0669) {
      out += String.fromCharCode(code - 0x0660 + 48);
    } else if (code >= 0x06F0 && code <= 0x06F9) {
      out += String.fromCharCode(code - 0x06F0 + 48);
    } else {
      out += str[i];
    }
  }
  return out;
}

// Fast zero-regex character-code Arabic normalization
function normalizeArabicFast(raw: string): string {
  if (!raw) return '';
  const cleanedRaw = raw.includes('_x000D_') ? raw.replace(/_x000D_/g, '') : raw;
  const len = cleanedRaw.length;
  let out = '';
  let prevSpace = true;

  for (let i = 0; i < len; i++) {
    const code = cleanedRaw.charCodeAt(i);

    // Strip diacritics (tashkeel 0x064B..0x0652), superscript alef (0x0670), tatweel (0x0640)
    if ((code >= 0x064B && code <= 0x0652) || code === 0x0640 || code === 0x0670) {
      continue;
    }

    // Collapse whitespace
    if (code <= 32 || code === 0x00A0) {
      if (!prevSpace) {
        out += ' ';
        prevSpace = true;
      }
      continue;
    }

    prevSpace = false;

    // Arabic-Indic digits -> ASCII
    if (code >= 0x0660 && code <= 0x0669) {
      out += String.fromCharCode(code - 0x0660 + 48);
      continue;
    }
    if (code >= 0x06F0 && code <= 0x06F9) {
      out += String.fromCharCode(code - 0x06F0 + 48);
      continue;
    }

    // Letter normalization
    switch (code) {
      case 0x0623: // أ
      case 0x0625: // إ
      case 0x0622: // آ
      case 0x0671: // ٱ
        out += '\u0627'; // ا
        break;
      case 0x0649: // ى
      case 0x0626: // ئ
        out += '\u064A'; // ي
        break;
      case 0x0629: // ة
        out += '\u0647'; // ه
        break;
      case 0x0624: // ؤ
        out += '\u0648'; // و
        break;
      default:
        out += cleanedRaw[i];
    }
  }

  let s = out;
  if (s.endsWith(' ')) {
    s = s.slice(0, -1);
  }

  // Compound name folding (no \b since JS word boundary fails on Arabic chars!)
  if (s.includes(' ')) {
    if (s.includes('عبد ')) s = s.replace(/عبد /g, 'عبد');
    if (s.includes('ابو ')) s = s.replace(/ابو /g, 'ابو');
    if (s.includes('ام ')) s = s.replace(/ام /g, 'ام');
    if (s.includes('بن ')) s = s.replace(/بن /g, 'بن');
    if (s.includes(' الدين')) s = s.replace(/ الدين(?=\s|$)/g, 'الدين');
    if (s.includes(' الله')) s = s.replace(/ الله(?=\s|$)/g, 'الله');
  }

  return s;
}

// Symmetric phonetic folding used ONLY in Pass 2 fuzzy fallback
function foldPhonetic(str: string): string {
  let out = '';
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === 'ظ') out += 'ض';
    else if (ch === 'ذ') out += 'ز';
    else if (ch === 'ث') out += 'س';
    else out += ch;
  }
  return out;
}

// 64-bit bigram Bloom signature for rapid candidate rejection
function computeBigramSig(str: string): [number, number] {
  let lo = 0;
  let hi = 0;
  let prev = 0;
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    if (c === 32) {
      prev = 0;
      continue;
    }
    if (prev !== 0) {
      const h = ((prev * 31) ^ c) & 63;
      if (h < 32) {
        lo |= 1 << h;
      } else {
        hi |= 1 << (h - 32);
      }
    }
    prev = c;
  }
  return [lo >>> 0, hi >>> 0];
}

// Zero-allocation Levenshtein distance using reusable typed rows
const MAX_LEV_LEN = 64;
const prevRow = new Int32Array(MAX_LEV_LEN + 1);
const currRow = new Int32Array(MAX_LEV_LEN + 1);

function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  const aLen = a.length;
  const bLen = b.length;
  if (aLen === 0) return bLen;
  if (bLen === 0) return aLen;
  if (aLen > MAX_LEV_LEN || bLen > MAX_LEV_LEN) {
    return Math.abs(aLen - bLen) + 5;
  }

  for (let j = 0; j <= aLen; j++) {
    prevRow[j] = j;
  }

  for (let i = 1; i <= bLen; i++) {
    currRow[0] = i;
    const bCode = b.charCodeAt(i - 1);
    for (let j = 1; j <= aLen; j++) {
      const cost = a.charCodeAt(j - 1) === bCode ? 0 : 1;
      currRow[j] = Math.min(currRow[j - 1] + 1, prevRow[j] + 1, prevRow[j - 1] + cost);
    }
    for (let j = 0; j <= aLen; j++) {
      prevRow[j] = currRow[j];
    }
  }

  return currRow[aLen];
}

function formatDegHalf(dh: number): string {
  if (dh === MISSING_DEGREE) return '';
  const whole = dh >> 1;
  return (dh & 1) ? `${whole}.5` : String(whole);
}

// O(log N) binary search for exact ascending seat number
function binarySearchSeat(target: number): number {
  let lo = 0;
  let hi = COUNT - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    const val = SEATS[mid];
    if (val === target) return mid;
    if (val < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

// Build case metadata & rank histograms in one fast O(N) pass
function buildAnalyticsTables(): void {
  NORM_CASES = CASES.map((c) => normalizeArabicFast(c));
  CASE_COUNTS = new Array(CASES.length).fill(0);
  PASS_CASE_FLAGS = new Uint8Array(CASES.length);
  for (let c = 0; c < CASES.length; c++) {
    if (CASES[c].includes('ناجح')) {
      PASS_CASE_FLAGS[c] = 1;
    }
  }

  ALL_SCORED_HIST = new Uint32Array(MAX_HALF_SCORE + 2);
  ALL_HIGHER_PREFIX = new Uint32Array(MAX_HALF_SCORE + 2);
  PASS_FULL_HIST = new Uint32Array(MAX_HALF_SCORE + 2);
  PASS_HIGHER_PREFIX = new Uint32Array(MAX_HALF_SCORE + 2);
  TOTAL_SCORED_ALL = 0;
  TOTAL_FULL_PASS = 0;

  for (let i = 0; i < COUNT; i++) {
    const ci = CASE_IDX[i];
    CASE_COUNTS[ci]++;
    const dh = DEG_HALF[i];
    if (dh !== MISSING_DEGREE && dh <= MAX_HALF_SCORE) {
      ALL_SCORED_HIST[dh]++;
      TOTAL_SCORED_ALL++;
      if (PASS_CASE_FLAGS[ci] === 1 && dh >= PASS_HALF_SCORE) {
        PASS_FULL_HIST[dh]++;
        TOTAL_FULL_PASS++;
      }
    }
  }

  // Prefix sums of students strictly above each half-point bucket
  let runningAll = 0;
  let runningPass = 0;
  for (let dh = MAX_HALF_SCORE; dh >= 0; dh--) {
    ALL_HIGHER_PREFIX[dh] = runningAll;
    runningAll += ALL_SCORED_HIST[dh];
    PASS_HIGHER_PREFIX[dh] = runningPass;
    runningPass += PASS_FULL_HIST[dh];
  }
}

function computeRankStats(idx: number): StudentRankStats | null {
  const dh = DEG_HALF[idx];
  if (dh === MISSING_DEGREE || dh > MAX_HALF_SCORE || TOTAL_SCORED_ALL === 0) {
    return null;
  }

  const higherAll = ALL_HIGHER_PREFIX[dh];
  const rankAll = higherAll + 1;
  const tiedCount = ALL_SCORED_HIST[dh];
  const belowAll = TOTAL_SCORED_ALL - higherAll - tiedCount;
  const percentileAll = Math.round((belowAll / TOTAL_SCORED_ALL) * 1000) / 10;

  let rankPass: number | null = null;
  let percentilePass: number | null = null;
  if (PASS_CASE_FLAGS[CASE_IDX[idx]] === 1 && dh >= PASS_HALF_SCORE && TOTAL_FULL_PASS > 0) {
    const higherPass = PASS_HIGHER_PREFIX[dh];
    const tiedPass = PASS_FULL_HIST[dh];
    rankPass = higherPass + 1;
    const belowPass = TOTAL_FULL_PASS - higherPass - tiedPass;
    percentilePass = Math.round((belowPass / TOTAL_FULL_PASS) * 1000) / 10;
  }

  return {
    rankAll,
    totalScoredAll: TOTAL_SCORED_ALL,
    percentileAll,
    rankPass,
    totalFullPass: TOTAL_FULL_PASS,
    percentilePass,
    tiedCount,
  };
}

// IndexedDB Helpers (Flat schema keyed by cohort year)
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function getFromIDB(key: string): Promise<FlatIDBPayload | null> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as FlatIDBPayload) || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function saveToIDB(key: string, payload: FlatIDBPayload): Promise<void> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(payload, key);
  } catch (e) {
    console.warn('Could not cache cohort to IndexedDB:', e);
  }
}

function sendProgress(percent: number, message: string) {
  self.postMessage({
    type: 'PROGRESS',
    percent: Math.min(100, Math.max(0, percent)),
    message,
  });
}

function parseTHN2Binary(rawBytes: Uint8Array): {
  count: number;
  cases: string[];
  seats: Uint32Array;
  degHalf: Uint16Array;
  caseIdx: Uint8Array;
  rawNames: string[];
} {
  const view = new DataView(rawBytes.buffer, rawBytes.byteOffset, rawBytes.byteLength);
  const count = view.getUint32(4, true);
  const casesLen = view.getUint32(8, true);
  const namesLen = view.getUint32(12, true);

  const decoder = new TextDecoder('utf-8');
  let offset = 16;

  const casesJson = decoder.decode(rawBytes.subarray(offset, offset + casesLen));
  const cases = JSON.parse(casesJson) as string[];
  offset += casesLen;

  const seats = new Uint32Array(count);
  let curSeat = view.getUint32(offset, true);
  offset += 4;
  seats[0] = curSeat;
  for (let i = 1; i < count; i++) {
    curSeat += view.getUint16(offset, true);
    offset += 2;
    seats[i] = curSeat;
  }

  const degHalf = new Uint16Array(count);
  for (let i = 0; i < count; i++) {
    degHalf[i] = view.getUint16(offset, true);
    offset += 2;
  }

  const caseIdx = rawBytes.slice(offset, offset + count);
  offset += count;

  const namesStr = decoder.decode(rawBytes.subarray(offset, offset + namesLen));
  const rawNames = namesStr.split('\n');

  return { count, cases, seats, degHalf, caseIdx, rawNames };
}

function parseLegacyJSON(rawBytes: Uint8Array): {
  count: number;
  cases: string[];
  seats: Uint32Array;
  degHalf: Uint16Array;
  caseIdx: Uint8Array;
  rawNames: string[];
} {
  const decoder = new TextDecoder('utf-8');
  const compact = JSON.parse(decoder.decode(rawBytes)) as CompactData;
  const records = compact.d;
  const count = records.length;

  const seats = new Uint32Array(count);
  const degHalf = new Uint16Array(count);
  const caseIdx = new Uint8Array(count);
  const rawNames = new Array<string>(count);

  for (let i = 0; i < count; i++) {
    const rec = records[i];
    seats[i] = parseInt(rec[0], 10);
    rawNames[i] = rec[1].includes('_x000D_') ? rec[1].replace(/_x000D_/g, '').trim() : rec[1];
    const degStr = rec[2];
    if (!degStr) {
      degHalf[i] = MISSING_DEGREE;
    } else {
      const n = parseFloat(degStr);
      degHalf[i] = Number.isNaN(n) ? MISSING_DEGREE : Math.round(n * 2);
    }
    caseIdx[i] = rec[3];
  }

  return { count, cases: compact.c, seats, degHalf, caseIdx, rawNames };
}

// Load & Index Dataset
async function loadDataset(url: string, cohortYear: string) {
  const start = performance.now();
  ACTIVE_COHORT_KEY = `cohort_${cohortYear}`;
  cachedBase = null;
  cachedSorted = null;
  IS_READY = false;

  sendProgress(5, 'جاري فحص التخزين المحلي السريع...');

  const cached = await getFromIDB(ACTIVE_COHORT_KEY);

  if (cached && cached.seats && cached.rawNamesStr && cached.normNamesStr) {
    sendProgress(80, 'تم استرجاع الفهرس المحلي...');
    CASES = cached.cases;
    SEATS = cached.seats;
    DEG_HALF = cached.degHalf;
    CASE_IDX = cached.caseIdx;
    SIG_LO = cached.sigLo;
    SIG_HI = cached.sigHi;
    RAW_NAMES = cached.rawNamesStr.split('\n');
    NORM_NAMES = cached.normNamesStr.split('\n');
    COUNT = SEATS.length;

    sendProgress(94, 'جاري تجهيز إحصائيات الترتيب...');
    buildAnalyticsTables();

    IS_READY = true;
    const loadTime = Math.round(performance.now() - start);
    sendProgress(100, 'جاهز الآن!');

    self.postMessage({
      type: 'READY',
      totalRecords: COUNT,
      cases: CASES,
      caseCounts: CASE_COUNTS,
      loadTimeMs: loadTime,
      fromCache: true,
    });
    return;
  }

  // Cold network load
  sendProgress(10, 'جاري تنزيل أرشيف النتائج...');
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

  const contentLength = resp.headers.get('Content-Length');
  const totalBytes = contentLength ? parseInt(contentLength, 10) : 10687991;
  let loadedBytes = 0;

  const reader = resp.body!.getReader();
  const chunks: Uint8Array[] = [];

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    loadedBytes += value.byteLength;

    const pct = Math.min(72, Math.round((loadedBytes / totalBytes) * 62) + 10);
    sendProgress(pct, `جاري التنزيل... (${(loadedBytes / (1024 * 1024)).toFixed(1)} ميجابايت)`);
  }

  // Check magic bytes: some servers/proxies (e.g. vite preview, CDNs) send
  // Content-Encoding: gzip so fetch() transparently decompresses the stream.
  const firstChunk = chunks[0];
  const isGzipEncoded =
    firstChunk &&
    firstChunk.length >= 2 &&
    firstChunk[0] === 0x1F &&
    firstChunk[1] === 0x8B;

  let rawBytes: Uint8Array;
  if (isGzipEncoded) {
    sendProgress(74, 'جاري فك الضغط...');
    const compressedBlob = new Blob(chunks as BlobPart[]);
    const decompressedStream = compressedBlob.stream().pipeThrough(new DecompressionStream('gzip'));
    const decompressedReader = decompressedStream.getReader();
    const rawChunks: Uint8Array[] = [];
    let rawTotal = 0;

    while (true) {
      const { done, value } = await decompressedReader.read();
      if (done) break;
      rawChunks.push(value);
      rawTotal += value.byteLength;
    }

    rawBytes = new Uint8Array(rawTotal);
    let writeOff = 0;
    for (let i = 0; i < rawChunks.length; i++) {
      rawBytes.set(rawChunks[i], writeOff);
      writeOff += rawChunks[i].byteLength;
    }
  } else {
    rawBytes = new Uint8Array(loadedBytes);
    let writeOff = 0;
    for (let i = 0; i < chunks.length; i++) {
      rawBytes.set(chunks[i], writeOff);
      writeOff += chunks[i].byteLength;
    }
  }

  sendProgress(82, 'جاري قراءة السجلات...');
  const isTHN2 =
    rawBytes.length >= 16 &&
    rawBytes[0] === 0x54 && // T
    rawBytes[1] === 0x48 && // H
    rawBytes[2] === 0x4E && // N
    rawBytes[3] === 0x32;   // 2

  const parsed = isTHN2 ? parseTHN2Binary(rawBytes) : parseLegacyJSON(rawBytes);

  COUNT = parsed.count;
  CASES = parsed.cases;
  SEATS = parsed.seats;
  DEG_HALF = parsed.degHalf;
  CASE_IDX = parsed.caseIdx;
  RAW_NAMES = parsed.rawNames;

  sendProgress(90, 'جاري بناء كشاف البحث الذكي...');
  NORM_NAMES = new Array<string>(COUNT);
  SIG_LO = new Uint32Array(COUNT);
  SIG_HI = new Uint32Array(COUNT);

  for (let i = 0; i < COUNT; i++) {
    const norm = normalizeArabicFast(RAW_NAMES[i]);
    NORM_NAMES[i] = norm;
    const [lo, hi] = computeBigramSig(norm);
    SIG_LO[i] = lo;
    SIG_HI[i] = hi;
  }

  sendProgress(97, 'جاري حساب ترتيب الدفعة...');
  buildAnalyticsTables();

  IS_READY = true;
  const loadTime = Math.round(performance.now() - start);
  sendProgress(100, 'جاهز الآن!');

  // Notify UI immediately before background IDB persistence
  self.postMessage({
    type: 'READY',
    totalRecords: COUNT,
    cases: CASES,
    caseCounts: CASE_COUNTS,
    loadTimeMs: loadTime,
    fromCache: false,
  });

  // Fire-and-forget flat IndexedDB cache write
  const idbPayload: FlatIDBPayload = {
    cases: CASES,
    seats: SEATS,
    degHalf: DEG_HALF,
    caseIdx: CASE_IDX,
    sigLo: SIG_LO,
    sigHi: SIG_HI,
    rawNamesStr: RAW_NAMES.join('\n'),
    normNamesStr: NORM_NAMES.join('\n'),
  };
  saveToIDB(ACTIVE_COHORT_KEY, idbPayload).catch(() => {});
}

// Compute relevance score for a normalized name against query tokens
function scoreNameMatch(nameNorm: string, normQ: string, tokens: string[]): number {
  let score = 0;
  let lastPos = -1;
  let inOrder = true;
  const words = nameNorm.split(' ');

  for (let t = 0; t < tokens.length; t++) {
    const tok = tokens[t];
    let bestTokenScore = 0;
    let foundWordIdx = -1;

    for (let w = 0; w < words.length; w++) {
      const word = words[w];
      if (word === tok) {
        bestTokenScore = 400;
        foundWordIdx = w;
        break;
      }
      if (word.startsWith(tok) && bestTokenScore < 220) {
        bestTokenScore = 220;
        foundWordIdx = w;
      }
    }

    if (bestTokenScore === 0) {
      const subIdx = nameNorm.indexOf(tok);
      if (subIdx === -1) return 0;
      bestTokenScore = 80;
      inOrder = false;
    } else if (foundWordIdx <= lastPos) {
      inOrder = false;
    } else {
      lastPos = foundWordIdx;
    }

    score += bestTokenScore;
  }

  if (inOrder && tokens.length > 1) score += 250;
  if (nameNorm === normQ) score += 1000;
  else if (nameNorm.startsWith(normQ)) score += 350;

  return score;
}

// Compute base candidate matches (cached across sub-filter, sort, and page changes)
function computeBaseMatches(
  rawQ: string,
  statusFilter: string,
  minScore: number | null,
  maxScore: number | null
): CachedBaseResult {
  const baseKey = `${rawQ}|${statusFilter}|${minScore ?? ''}|${maxScore ?? ''}`;
  if (cachedBase && cachedBase.key === baseKey) {
    return cachedBase;
  }

  const targetCaseIdx = statusFilter !== 'all' ? CASES.indexOf(statusFilter) : -1;
  const hasMin = minScore !== null && !Number.isNaN(minScore);
  const hasMax = maxScore !== null && !Number.isNaN(maxScore);
  const minHalf = hasMin ? Math.round(minScore! * 2) : -1;
  const maxHalf = hasMax ? Math.round(maxScore! * 2) : 9999;

  const qAscii = normalizeDigits(rawQ);
  const isNumeric = /^\d+$/.test(qAscii);
  const normQ = isNumeric ? qAscii : normalizeArabicFast(rawQ);

  // O(log N) fast path for exact 7-digit seat number
  if (isNumeric && qAscii.length === 7) {
    const targetSeat = parseInt(qAscii, 10);
    const hitIdx = binarySearchSeat(targetSeat);
    let ok = hitIdx !== -1;
    if (ok) {
      const ci = CASE_IDX[hitIdx];
      const dh = DEG_HALF[hitIdx];
      if (targetCaseIdx !== -1 && ci !== targetCaseIdx) ok = false;
      if (hasMin && (dh === MISSING_DEGREE || dh < minHalf)) ok = false;
      if (hasMax && (dh === MISSING_DEGREE || dh > maxHalf)) ok = false;
    }
    const result: CachedBaseResult = ok
      ? { key: baseKey, indices: Int32Array.of(hitIdx), scores: Int32Array.of(10000), fuzzyFallback: false }
      : { key: baseKey, indices: new Int32Array(0), scores: new Int32Array(0), fuzzyFallback: false };
    cachedBase = result;
    return result;
  }

  const matchedIdx: number[] = [];
  const matchedScore: number[] = [];
  let fuzzyFallback = false;

  if (!rawQ) {
    // Filter-only mode (status and/or score range)
    for (let i = 0; i < COUNT; i++) {
      if (targetCaseIdx !== -1 && CASE_IDX[i] !== targetCaseIdx) continue;
      const dh = DEG_HALF[i];
      if (hasMin && (dh === MISSING_DEGREE || dh < minHalf)) continue;
      if (hasMax && (dh === MISSING_DEGREE || dh > maxHalf)) continue;
      matchedIdx.push(i);
      matchedScore.push(dh === MISSING_DEGREE ? -1 : dh);
    }
  } else if (isNumeric) {
    // Partial numeric seat search
    const targetInt = parseInt(qAscii, 10);
    for (let i = 0; i < COUNT; i++) {
      if (targetCaseIdx !== -1 && CASE_IDX[i] !== targetCaseIdx) continue;
      const dh = DEG_HALF[i];
      if (hasMin && (dh === MISSING_DEGREE || dh < minHalf)) continue;
      if (hasMax && (dh === MISSING_DEGREE || dh > maxHalf)) continue;

      const seatVal = SEATS[i];
      if (seatVal === targetInt) {
        matchedIdx.push(i);
        matchedScore.push(10000);
      } else {
        const seatStr = String(seatVal);
        if (seatStr.startsWith(qAscii)) {
          matchedIdx.push(i);
          matchedScore.push(5000 + (100 - (seatStr.length - qAscii.length)));
        } else if (seatStr.includes(qAscii)) {
          matchedIdx.push(i);
          matchedScore.push(1000);
        }
      }
    }
  } else {
    const tokens = normQ.split(' ').filter(Boolean);

    // Precompute combined 64-bit bigram Bloom mask for tokens >= 2 chars
    let qLo = 0;
    let qHi = 0;
    for (let t = 0; t < tokens.length; t++) {
      if (tokens[t].length >= 2) {
        const [tl, th] = computeBigramSig(tokens[t]);
        qLo = (qLo | tl) >>> 0;
        qHi = (qHi | th) >>> 0;
      }
    }
    const useBloom = qLo !== 0 || qHi !== 0;

    // Pass 1: Fast Bloom-accelerated exact/normalized token match
    for (let i = 0; i < COUNT; i++) {
      if (useBloom) {
        if ((SIG_LO[i] & qLo) !== qLo || (SIG_HI[i] & qHi) !== qHi) continue;
      }
      if (targetCaseIdx !== -1 && CASE_IDX[i] !== targetCaseIdx) continue;
      const dh = DEG_HALF[i];
      if (hasMin && (dh === MISSING_DEGREE || dh < minHalf)) continue;
      if (hasMax && (dh === MISSING_DEGREE || dh > maxHalf)) continue;

      const nameNorm = NORM_NAMES[i];
      let allPresent = true;
      for (let t = 0; t < tokens.length; t++) {
        if (!nameNorm.includes(tokens[t])) {
          allPresent = false;
          break;
        }
      }
      if (!allPresent) continue;

      const rel = scoreNameMatch(nameNorm, normQ, tokens);
      if (rel > 0) {
        matchedIdx.push(i);
        matchedScore.push(rel);
      }
    }

    // Pass 2: Automatic symmetric phonetic + Levenshtein typo fallback when Pass 1 finds 0 hits
    if (matchedIdx.length === 0 && tokens.length > 0 && tokens.some((t) => t.length >= 2)) {
      fuzzyFallback = true;
      const phoneticTokens = tokens.map((t) => foldPhonetic(t));

      for (let i = 0; i < COUNT; i++) {
        if (targetCaseIdx !== -1 && CASE_IDX[i] !== targetCaseIdx) continue;
        const dh = DEG_HALF[i];
        if (hasMin && (dh === MISSING_DEGREE || dh < minHalf)) continue;
        if (hasMax && (dh === MISSING_DEGREE || dh > maxHalf)) continue;

        const namePhon = foldPhonetic(NORM_NAMES[i]);
        let nameWords: string[] | null = null;
        let hitCount = 0;
        let exactPhonCount = 0;

        for (let t = 0; t < phoneticTokens.length; t++) {
          const pt = phoneticTokens[t];
          if (namePhon.includes(pt)) {
            hitCount++;
            exactPhonCount++;
          } else if (pt.length >= 3) {
            if (!nameWords) nameWords = namePhon.split(' ');
            let fuzzyOk = false;
            for (let w = 0; w < nameWords.length; w++) {
              const nw = nameWords[w];
              if (nw.length >= 3 && Math.abs(nw.length - pt.length) <= 1) {
                if (editDistance(nw, pt) <= 1) {
                  fuzzyOk = true;
                  break;
                }
              }
            }
            if (fuzzyOk) hitCount++;
          }
        }

        if (hitCount === phoneticTokens.length) {
          matchedIdx.push(i);
          matchedScore.push(exactPhonCount * 200 + hitCount * 90);
        }
      }
    }
  }

  const result: CachedBaseResult = {
    key: baseKey,
    indices: Int32Array.from(matchedIdx),
    scores: Int32Array.from(matchedScore),
    fuzzyFallback,
  };
  cachedBase = result;
  return result;
}

function handleSearch(opts: SearchOptions) {
  if (!IS_READY) return;
  const start = performance.now();

  const rawQ = opts.query.trim();
  const rawSubQ = (opts.subQuery || '').trim();
  const hasScoreFilter =
    (opts.minScore !== null && !Number.isNaN(opts.minScore)) ||
    (opts.maxScore !== null && !Number.isNaN(opts.maxScore));

  if (!rawQ && !rawSubQ && opts.statusFilter === 'all' && !hasScoreFilter) {
    self.postMessage({
      type: 'SEARCH_RESULTS',
      requestId: opts.requestId,
      totalMatches: 0,
      page: 1,
      totalPages: 0,
      records: [],
      timeMs: 0,
      fuzzyFallback: false,
    });
    return;
  }

  const base = computeBaseMatches(rawQ, opts.statusFilter, opts.minScore, opts.maxScore);
  const sortKey = `${base.key}|${rawSubQ}|${opts.sortBy}`;

  let sorted: CachedSortedResult;
  if (cachedSorted && cachedSorted.key === sortKey) {
    sorted = cachedSorted;
  } else {
    // Sub-filter ONLY over cached base candidate indices (never rescan 919k!)
    let filteredPositions: number[];
    const subNorm = rawSubQ ? normalizeArabicFast(rawSubQ) : '';
    const subTokens = subNorm ? subNorm.split(' ').filter(Boolean) : [];

    if (subTokens.length === 0) {
      filteredPositions = new Array<number>(base.indices.length);
      for (let k = 0; k < base.indices.length; k++) filteredPositions[k] = k;
    } else {
      filteredPositions = [];
      for (let k = 0; k < base.indices.length; k++) {
        const idx = base.indices[k];
        const nameNorm = NORM_NAMES[idx];
        const seatStr = String(SEATS[idx]);
        const normCase = NORM_CASES[CASE_IDX[idx]];
        const dh = DEG_HALF[idx];
        // Never leak '-1' for missing scores!
        const degStr = dh === MISSING_DEGREE ? '' : formatDegHalf(dh);

        let ok = true;
        for (let s = 0; s < subTokens.length; s++) {
          const st = subTokens[s];
          if (
            !nameNorm.includes(st) &&
            !seatStr.includes(st) &&
            !normCase.includes(st) &&
            (degStr === '' || !degStr.includes(st))
          ) {
            ok = false;
            break;
          }
        }
        if (ok) filteredPositions.push(k);
      }
    }

    // Empty-score-safe sorting
    const bIdx = base.indices;
    const bScr = base.scores;
    if (opts.sortBy === 'score_desc') {
      filteredPositions.sort((a, b) => {
        const da = DEG_HALF[bIdx[a]];
        const db = DEG_HALF[bIdx[b]];
        const ma = da === MISSING_DEGREE;
        const mb = db === MISSING_DEGREE;
        if (ma !== mb) return ma ? 1 : -1;
        return db - da;
      });
    } else if (opts.sortBy === 'score_asc') {
      filteredPositions.sort((a, b) => {
        const da = DEG_HALF[bIdx[a]];
        const db = DEG_HALF[bIdx[b]];
        const ma = da === MISSING_DEGREE;
        const mb = db === MISSING_DEGREE;
        if (ma !== mb) return ma ? 1 : -1;
        return da - db;
      });
    } else if (opts.sortBy === 'seat_asc') {
      filteredPositions.sort((a, b) => SEATS[bIdx[a]] - SEATS[bIdx[b]]);
    } else if (opts.sortBy === 'name_asc') {
      filteredPositions.sort((a, b) => RAW_NAMES[bIdx[a]].localeCompare(RAW_NAMES[bIdx[b]], 'ar'));
    } else {
      filteredPositions.sort((a, b) => {
        const scoreDiff = bScr[b] - bScr[a];
        if (scoreDiff !== 0) return scoreDiff;
        const da = DEG_HALF[bIdx[a]];
        const db = DEG_HALF[bIdx[b]];
        const ma = da === MISSING_DEGREE;
        const mb = db === MISSING_DEGREE;
        if (ma !== mb) return ma ? 1 : -1;
        return db - da;
      });
    }

    const sIndices = new Int32Array(filteredPositions.length);
    const sScores = new Int32Array(filteredPositions.length);
    for (let k = 0; k < filteredPositions.length; k++) {
      const pos = filteredPositions[k];
      sIndices[k] = bIdx[pos];
      sScores[k] = bScr[pos];
    }

    sorted = {
      key: sortKey,
      indices: sIndices,
      scores: sScores,
      fuzzyFallback: base.fuzzyFallback,
    };
    cachedSorted = sorted;
  }

  const totalMatches = sorted.indices.length;
  const totalPages = Math.ceil(totalMatches / opts.perPage);
  const page = Math.max(1, Math.min(opts.page, totalPages || 1));
  const startIdx = (page - 1) * opts.perPage;
  const endIdx = Math.min(totalMatches, startIdx + opts.perPage);

  const records = [];
  for (let k = startIdx; k < endIdx; k++) {
    const idx = sorted.indices[k];
    const rec: Record4 = [
      String(SEATS[idx]),
      RAW_NAMES[idx],
      formatDegHalf(DEG_HALF[idx]),
      CASE_IDX[idx],
    ];
    records.push({
      rec,
      score: sorted.scores[k],
      rankStats: computeRankStats(idx),
    });
  }

  const timeMs = Math.round((performance.now() - start) * 10) / 10;

  self.postMessage({
    type: 'SEARCH_RESULTS',
    requestId: opts.requestId,
    totalMatches,
    page,
    totalPages,
    records,
    timeMs,
    fuzzyFallback: sorted.fuzzyFallback,
  });
}

// Worker Message Handler
self.onmessage = async (e: MessageEvent) => {
  const data = e.data;
  if (data.type === 'INIT') {
    try {
      await loadDataset(data.url, data.cohortYear || '2026');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'فشل في تحميل وتجهيز البيانات';
      self.postMessage({ type: 'ERROR', error: message });
    }
  } else if (data.type === 'SEARCH') {
    handleSearch(data.options as SearchOptions);
  }
};
