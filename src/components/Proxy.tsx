import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Binary,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  Lock,
  Network,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';

interface ProxyProps {
  onBack: () => void;
}

const PRESET_URLS = [
  'https://yashoo.me/projects',
  'https://api.example.edu/v1/telemetry',
  'https://docs.python.org/3/',
];

const LIFECYCLE_STAGES = [
  {
    id: 'fetch',
    step: '01',
    title: 'Browser Fetch',
    subtitle: 'Client Event',
    detail:
      'A web app triggers a standard fetch() or navigation event targeting a structured resource URL inside the browser sandbox.',
    headers: 'GET /projects HTTP/2\nOrigin: https://yashoo.me\nAccept: text/html,application/json',
  },
  {
    id: 'codec',
    step: '02',
    title: 'URL Codec Serialization',
    subtitle: 'Reversible XOR',
    detail:
      'The string is UTF-8 encoded, transformed with a single-byte XOR mask, and percent-encoded so reserved delimiters remain URI-safe.',
    headers: 'Input  → https://yashoo.me/projects\nCodec  → xorByte(char, key) + encodeURIComponent\nOutput → safe reversible path segment',
  },
  {
    id: 'sw',
    step: '03',
    title: 'Edge / SW Routing',
    subtitle: 'Path Inspection',
    detail:
      'In reverse-proxy architectures (Nginx, Cloudflare Workers, Service Workers), the router inspects the path, enforces policy rules, and selects an upstream target.',
    headers: 'Route Rule: match /api/* → upstream cluster\nSecurity:   CORS allowlist + rate limiting\nCache Key:  normalized URL + method',
  },
  {
    id: 'origin',
    step: '04',
    title: 'Origin Response Headers',
    subtitle: 'Header Normalization',
    detail:
      'The upstream response returns with normalized security headers (CSP, CORS, Cache-Control) before being passed cleanly back to the client.',
    headers: 'HTTP/2 200 OK\nContent-Type: application/json\nX-Content-Type-Options: nosniff\nCache-Control: public, max-age=60',
  },
];

function encodeXor(input: string, key: number): string {
  const bytes = new TextEncoder().encode(input);
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    const xored = bytes[i] ^ key;
    out += String.fromCharCode(xored);
  }
  return encodeURIComponent(out);
}

function decodeXor(encoded: string, key: number): string {
  try {
    const raw = decodeURIComponent(encoded);
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) {
      bytes[i] = (raw.charCodeAt(i) & 0xff) ^ key;
    }
    return new TextDecoder().decode(bytes);
  } catch {
    return '[invalid encoded sequence]';
  }
}

export const Proxy: React.FC<ProxyProps> = ({ onBack }) => {
  const [inputUrl, setInputUrl] = useState(PRESET_URLS[0]);
  const [xorKey, setXorKey] = useState(0x02);
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const safeKey = Math.max(1, Math.min(255, xorKey));

  const encoded = useMemo(() => encodeXor(inputUrl, safeKey), [inputUrl, safeKey]);
  const decoded = useMemo(() => decodeXor(encoded, safeKey), [encoded, safeKey]);
  const roundTripMatch = decoded === inputUrl;

  const byteRows = useMemo(() => {
    const rawBytes = new TextEncoder().encode(inputUrl).slice(0, 16);
    return Array.from(rawBytes).map((b, idx) => {
      const ch = inputUrl[idx] ?? '';
      const printable = b >= 32 && b <= 126 ? ch : '.';
      const x = b ^ safeKey;
      return {
        index: idx,
        char: printable,
        asciiHex: `0x${b.toString(16).toUpperCase().padStart(2, '0')}`,
        keyHex: `0x${safeKey.toString(16).toUpperCase().padStart(2, '0')}`,
        xorHex: `0x${x.toString(16).toUpperCase().padStart(2, '0')}`,
        xorBin: x.toString(2).padStart(8, '0'),
      };
    });
  }, [inputUrl, safeKey]);

  const activeStage = LIFECYCLE_STAGES[activeStageIdx];

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#050604] text-[#eef4df] font-sans">
      <header className="sticky top-0 z-30 bg-[#050604]/90 backdrop-blur-xl border-b border-[#232a1e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0f120d] hover:bg-[#171c13] border border-[#2d3527] hover:border-[#eaff82] text-xs font-medium text-[#cbd3be] hover:text-[#eaff82] transition-colors cursor-pointer"
          >
            <ArrowLeft size={15} />
            <span>Back to LAB</span>
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#eaff82]/10 border border-[#eaff82]/25 text-[#eaff82] font-mono text-[11px] tracking-wider">
            <ShieldCheck size={13} />
            <span>CLIENT-SIDE NETWORKING LAB</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        {/* Hero */}
        <section className="space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#eaff82]">
            <Network size={14} />
            <span>Academic Study // Reversible Encoding & Routing</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#eaff82]">
            XOR Encoding &amp; Reverse-Proxy Lab
          </h1>
          <p className="text-sm sm:text-base text-[#cbd3be] max-w-3xl leading-relaxed">
            A purely local browser sandbox exploring byte-level XOR serialization, round-trip verification, and how reverse proxies inspect and route HTTP requests. No external traffic is proxied or fetched from this page.
          </p>
        </section>

        {/* Interactive XOR Payload Inspector */}
        <section className="bg-[#0e110c] border border-[#2d3527] rounded-2xl p-5 sm:p-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#232a1e] pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#eaff82]/10 border border-[#eaff82]/30 text-[#eaff82] flex items-center justify-center">
                <Binary size={18} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#eef4df]">Interactive XOR Payload Inspector</h2>
                <p className="text-xs text-[#939c88]">Type any sample URL to inspect reversible XOR encoding in real time.</p>
              </div>
            </div>

            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border ${
              roundTripMatch
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}>
              <CheckCircle2 size={13} />
              <span>{roundTripMatch ? 'ROUND-TRIP VERIFIED' : 'MISMATCH'}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 space-y-2">
              <label htmlFor="xor-url-input" className="block font-mono text-[11px] uppercase tracking-wider text-[#939c88]">
                Plaintext Sample URL / String
              </label>
              <input
                id="xor-url-input"
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#050604] border border-[#3f4936] focus:border-[#eaff82] outline-none font-mono text-sm text-[#eef4df]"
                placeholder="https://example.edu/path"
              />
              <div className="flex flex-wrap gap-2 pt-1">
                {PRESET_URLS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setInputUrl(preset)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-colors cursor-pointer ${
                      inputUrl === preset
                        ? 'bg-[#eaff82]/15 border-[#eaff82]/50 text-[#eaff82]'
                        : 'bg-[#050604] border-[#232a1e] text-[#939c88] hover:text-[#eef4df] hover:border-[#3f4936]'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 bg-[#050604] border border-[#232a1e] rounded-xl p-4">
              <div className="flex items-center justify-between">
                <label htmlFor="xor-key-slider" className="font-mono text-[11px] uppercase tracking-wider text-[#939c88]">
                  XOR Mask Key
                </label>
                <span className="font-mono text-sm font-bold text-[#eaff82]">
                  0x{safeKey.toString(16).toUpperCase().padStart(2, '0')} ({safeKey})
                </span>
              </div>
              <input
                id="xor-key-slider"
                type="range"
                min={1}
                max={255}
                value={safeKey}
                onChange={(e) => setXorKey(Number(e.target.value))}
                className="w-full accent-[#eaff82]"
              />
              <button
                type="button"
                onClick={() => setXorKey(0x02)}
                className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#939c88] hover:text-[#eaff82] cursor-pointer"
              >
                <RotateCcw size={12} />
                Reset to 0x02
              </button>
            </div>
          </div>

          {/* 3-Stage Output */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-[#050604] border border-[#232a1e] rounded-xl p-4 space-y-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#939c88]">
                1. Plaintext Input
              </span>
              <p className="font-mono text-xs text-[#eef4df] break-all min-h-[36px]">
                {inputUrl || '—'}
              </p>
            </div>

            <div className="bg-[#050604] border border-[#eaff82]/35 rounded-xl p-4 space-y-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#eaff82] flex items-center gap-1">
                <Lock size={11} /> 2. XOR Encoded Payload
              </span>
              <p className="font-mono text-xs text-[#eaff82] break-all min-h-[36px]">
                {encoded || '—'}
              </p>
            </div>

            <div className="bg-[#050604] border border-emerald-500/30 rounded-xl p-4 space-y-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                3. Decoded Round-Trip
              </span>
              <p className="font-mono text-xs text-emerald-200 break-all min-h-[36px]">
                {decoded || '—'}
              </p>
            </div>
          </div>

          {/* Byte Breakdown Table */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#eaff82]">
                Byte-Level Breakdown (First 16 Bytes)
              </h3>
              <span className="text-[11px] font-mono text-[#939c88]">
                Formula: byte ⊕ 0x{safeKey.toString(16).toUpperCase().padStart(2, '0')}
              </span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-[#232a1e] bg-[#050604]">
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-[#232a1e] text-[#939c88] text-[10px] uppercase tracking-wider">
                  <tr>
                    <th className="px-3 py-2.5">#</th>
                    <th className="px-3 py-2.5">Char</th>
                    <th className="px-3 py-2.5">ASCII Hex</th>
                    <th className="px-3 py-2.5">Key</th>
                    <th className="px-3 py-2.5">XOR Hex</th>
                    <th className="px-3 py-2.5">Binary Output</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1a2016]">
                  {byteRows.map((row) => (
                    <tr key={row.index} className="hover:bg-[#0e110c]">
                      <td className="px-3 py-2 text-[#939c88]">{row.index}</td>
                      <td className="px-3 py-2 text-[#eef4df] font-semibold">{row.char}</td>
                      <td className="px-3 py-2 text-[#cbd3be]">{row.asciiHex}</td>
                      <td className="px-3 py-2 text-[#939c88]">{row.keyHex}</td>
                      <td className="px-3 py-2 text-[#eaff82]">{row.xorHex}</td>
                      <td className="px-3 py-2 text-emerald-300">{row.xorBin}</td>
                    </tr>
                  ))}
                  {byteRows.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-3 py-4 text-center text-[#939c88]">
                        Enter any sample URL above to inspect bytes.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Interactive Reverse-Proxy Request Lifecycle Diagram */}
        <section className="bg-[#0e110c] border border-[#2d3527] rounded-2xl p-5 sm:p-7 space-y-5">
          <div className="flex items-center gap-2.5 border-b border-[#232a1e] pb-4">
            <div className="w-9 h-9 rounded-xl bg-[#eaff82]/10 border border-[#eaff82]/30 text-[#eaff82] flex items-center justify-center">
              <Layers size={18} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#eef4df]">Reverse-Proxy Request Lifecycle</h2>
              <p className="text-xs text-[#939c88]">Click each stage to inspect routing concepts and sample headers.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {LIFECYCLE_STAGES.map((stage, idx) => {
              const isSelected = idx === activeStageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#eaff82]/10 border-[#eaff82] text-[#eef4df]'
                      : 'bg-[#050604] border-[#232a1e] text-[#cbd3be] hover:border-[#3f4936]'
                  }`}
                >
                  <div className="font-mono text-[10px] tracking-widest text-[#eaff82] mb-1">
                    STAGE {stage.step}
                  </div>
                  <div className="text-sm font-semibold text-[#eef4df]">{stage.title}</div>
                  <div className="text-xs text-[#939c88] mt-0.5">{stage.subtitle}</div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#050604] border border-[#232a1e] rounded-xl p-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#eaff82]">
                <Cpu size={13} />
                <span>Stage {activeStage.step} — {activeStage.title}</span>
              </div>
              <p className="text-sm text-[#cbd3be] leading-relaxed">{activeStage.detail}</p>
            </div>
            <div className="bg-[#0e110c] border border-[#232a1e] rounded-lg p-3.5 font-mono text-xs text-emerald-300 whitespace-pre-wrap overflow-x-auto">
              {activeStage.headers}
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#eaff82]/5 border border-[#eaff82]/20 text-xs text-[#cbd3be]">
            <Globe size={15} className="text-[#eaff82] shrink-0 mt-0.5" />
            <span>
              <strong>Educational Note:</strong> XOR encoding is reversible obfuscation, <em>not</em> cryptographic encryption. Production systems rely on TLS 1.3 and authenticated reverse proxies for confidentiality.
            </span>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Proxy;
