import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Globe,
  Info,
  Laptop,
  Lock,
  RotateCcw,
  Server,
  Shuffle,
} from 'lucide-react';

interface ProxyProps {
  onBack: () => void;
}

const PRESET_URLS = [
  'example.com/docs',
  'yashoo.me/projects',
  'api.campus.edu/info',
];

const PROXY_STEPS = [
  {
    icon: Laptop,
    title: '1. Browser',
    caption: 'Your browser asks for a clean path.',
    color: '#8B5CF6',
  },
  {
    icon: Server,
    title: '2. Proxy Server',
    caption: 'The middleman checks security rules, routes the request, and forwards it to the right internal service.',
    color: '#14B8A6',
  },
  {
    icon: Globe,
    title: '3. Target Server',
    caption: 'The origin server replies through the proxy.',
    color: '#38BDF8',
  },
];

function encodeXor(input: string, key: number): string {
  const bytes = new TextEncoder().encode(input);
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += String.fromCharCode(bytes[i] ^ key);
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
    return '[invalid sequence]';
  }
}

export const Proxy: React.FC<ProxyProps> = ({ onBack }) => {
  const [inputUrl, setInputUrl] = useState(PRESET_URLS[0]);
  const [xorKey, setXorKey] = useState(7);
  const [showUnderHood, setShowUnderHood] = useState(false);

  const safeKey = Math.max(1, Math.min(255, xorKey));
  const encoded = useMemo(() => encodeXor(inputUrl, safeKey), [inputUrl, safeKey]);
  const decoded = useMemo(() => decodeXor(encoded, safeKey), [encoded, safeKey]);
  const matches = decoded === inputUrl;

  const bytePreview = useMemo(() => {
    const rawBytes = new TextEncoder().encode(inputUrl).slice(0, 10);
    return Array.from(rawBytes).map((b, idx) => ({
      idx,
      char: b >= 32 && b <= 126 ? inputUrl[idx] : '.',
      orig: `0x${b.toString(16).toUpperCase().padStart(2, '0')}`,
      out: `0x${(b ^ safeKey).toString(16).toUpperCase().padStart(2, '0')}`,
    }));
  }, [inputUrl, safeKey]);

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#0F172A] text-[#F8FAFC] font-sans">
      {/* Sandbox Header */}
      <header className="sticky top-0 z-30 bg-[#0F172A]/90 backdrop-blur-xl border-b border-[#334155]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1E293B] hover:bg-[#293548] border border-[#334155] hover:border-[#8B5CF6] text-xs font-semibold text-[#CBD5E1] hover:text-[#C4B5FD] transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to LAB</span>
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#14B8A6]/12 border border-[#14B8A6]/35 text-[#2DD4BF] font-mono text-[11px] font-semibold">
            <Shuffle size={13} />
            <span>VISUAL SANDBOX</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        {/* Clean Hero */}
        <section className="space-y-3 text-center max-w-2xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            XOR &amp; Reverse-Proxy{' '}
            <span className="text-[#8B5CF6]">Visualizer</span>
          </h1>
          <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
            Type a sample link below, drag the key to scramble it with XOR, and watch the same key turn it back. Nothing leaves your browser.
          </p>
        </section>

        {/* Simple 3-Box Interactive XOR Demo */}
        <section className="bg-[#1E293B] border border-[#334155] rounded-3xl p-5 sm:p-7 space-y-6 shadow-xl">
          {/* Controls */}
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_260px] gap-4 items-start">
            <div className="space-y-2.5">
              <label htmlFor="simple-xor-input" className="block text-xs font-semibold text-[#CBD5E1]">
                Try a Sample URL
              </label>
              <input
                id="simple-xor-input"
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#0F172A] border border-[#334155] focus:border-[#8B5CF6] outline-none font-mono text-sm text-white"
                placeholder="example.com/docs"
              />
              <div className="flex flex-wrap gap-2">
                {PRESET_URLS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setInputUrl(preset)}
                    className={`px-3 py-1 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                      inputUrl === preset
                        ? 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-[#DDD6FE]'
                        : 'bg-[#0F172A] border-[#334155] text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#0F172A] border border-[#334155] rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="simple-xor-key" className="font-semibold text-[#CBD5E1]">
                  Scramble Key
                </label>
                <span className="font-mono font-bold text-[#14B8A6] tabular-nums">
                  {safeKey}
                </span>
              </div>
              <input
                id="simple-xor-key"
                type="range"
                min={1}
                max={255}
                value={safeKey}
                onChange={(e) => setXorKey(Number(e.target.value))}
                className="w-full accent-[#8B5CF6]"
              />
              <button
                type="button"
                onClick={() => setXorKey(7)}
                className="inline-flex items-center gap-1 text-[11px] text-[#94A3B8] hover:text-[#14B8A6] cursor-pointer"
              >
                <RotateCcw size={11} />
                Reset key
              </button>
            </div>
          </div>

          {/* 3-Box Visual Flow */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
            <div className="bg-[#0F172A] border border-[#334155] rounded-2xl p-4 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8]">
                1. Original URL
              </span>
              <p className="font-mono text-sm text-white break-all">{inputUrl || '—'}</p>
            </div>

            <div className="bg-[#8B5CF6]/10 border border-[#8B5CF6]/45 rounded-2xl p-4 space-y-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#C4B5FD]">
                <Lock size={12} /> 2. XOR Scrambled
              </span>
              <p className="font-mono text-sm text-[#DDD6FE] break-all">{encoded || '—'}</p>
            </div>

            <div className="bg-[#14B8A6]/10 border border-[#14B8A6]/45 rounded-2xl p-4 space-y-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#5EEAD4]">
                <CheckCircle2 size={12} /> 3. Decoded Back {matches ? '✓' : ''}
              </span>
              <p className="font-mono text-sm text-[#CCFBF1] break-all">{decoded || '—'}</p>
            </div>
          </div>

          {/* Collapsed-by-default Under the Hood Toggle */}
          <div className="border-t border-[#334155] pt-4">
            <button
              type="button"
              onClick={() => setShowUnderHood((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4B5FD] hover:text-white cursor-pointer"
            >
              <span>Peek under the hood</span>
              {showUnderHood ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>

            {showUnderHood && (
              <div className="mt-4 overflow-x-auto rounded-xl border border-[#334155] bg-[#0F172A]">
                <table className="w-full text-left font-mono text-xs">
                  <thead className="border-b border-[#334155] text-[#94A3B8] text-[10px] uppercase">
                    <tr>
                      <th className="px-3 py-2">Char</th>
                      <th className="px-3 py-2">Original Hex</th>
                      <th className="px-3 py-2">Key</th>
                      <th className="px-3 py-2">Scrambled Hex</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E293B]">
                    {bytePreview.map((b) => (
                      <tr key={b.idx}>
                        <td className="px-3 py-2 text-white font-bold">{b.char}</td>
                        <td className="px-3 py-2 text-[#CBD5E1]">{b.orig}</td>
                        <td className="px-3 py-2 text-[#8B5CF6]">0x{safeKey.toString(16).toUpperCase().padStart(2, '0')}</td>
                        <td className="px-3 py-2 text-[#2DD4BF]">{b.out}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Simple 3-Step Reverse Proxy Diagram */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white text-center">How a Reverse Proxy Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROXY_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="relative bg-[#1E293B] border border-[#334155] rounded-2xl p-5 space-y-2.5"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${step.color}22`, color: step.color }}
                  >
                    <Icon size={20} />
                  </div>
                  <h3 className="text-base font-bold text-white">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">{step.caption}</p>
                  {idx < PROXY_STEPS.length - 1 && (
                    <ArrowRight
                      size={18}
                      className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-[#14B8A6] z-10"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-[#1E293B]/70 border border-[#334155] text-xs text-[#CBD5E1]">
            <Info size={15} className="text-[#14B8A6] shrink-0 mt-0.5" />
            <span>
              <strong>Good to know:</strong> XOR is a reversible scramble, not real encryption. Real websites use TLS (HTTPS) to protect private data in transit.
            </span>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Proxy;
