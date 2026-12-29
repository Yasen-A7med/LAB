import React, { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  Check,
  Copy,
  Cpu,
  RefreshCw,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';

interface YDAppProps {
  onBack: () => void;
}

const REFERENCE_SNIPPET = `from http.server import BaseHTTPRequestHandler, HTTPServer
import json

class LabBridgeHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/health":
            payload = {"status": "ok", "bridge": "local-python-demo", "version": "1.0"}
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "https://yashoo.me")
            self.end_headers()
            self.wfile.write(json.dumps(payload).encode("utf-8"))
        else:
            self.send_response(404)
            self.end_headers()

if __name__ == "__main__":
    HTTPServer(("127.0.0.1", 8765), LabBridgeHandler).serve_forever()`;

const ENDPOINTS = [
  {
    id: 'health',
    method: 'GET',
    path: '/health',
    summary: 'Lightweight heartbeat endpoint letting the React UI detect whether a local companion daemon is listening on 127.0.0.1:8765.',
    request: `GET /health HTTP/1.1\nHost: 127.0.0.1:8765\nOrigin: https://yashoo.me\nAccept: application/json`,
    response: `{\n  "status": "ok",\n  "bridge": "local-python-demo",\n  "version": "1.0",\n  "uptimeSec": 142\n}`,
    corsNote: 'Requires Access-Control-Allow-Origin matching the web origin and loopback binding (127.0.0.1 only).',
  },
  {
    id: 'inspect',
    method: 'POST',
    path: '/tasks/inspect',
    summary: 'Submits a structured JSON task descriptor to the local worker and receives a queued task ID without blocking the browser UI.',
    request: `POST /tasks/inspect HTTP/1.1\nHost: 127.0.0.1:8765\nContent-Type: application/json\n\n{\n  "taskType": "metadata-parse",\n  "payloadId": "sample-01"\n}`,
    response: `{\n  "taskId": "job_94f1c2",\n  "state": "queued",\n  "pollIntervalMs": 800\n}`,
    corsNote: 'Triggers a browser OPTIONS preflight because Content-Type is application/json.',
  },
  {
    id: 'status',
    method: 'GET',
    path: '/tasks/{id}/status',
    summary: 'Returns real-time progress metrics for an active local background job so the frontend renders live progress bars cleanly.',
    request: `GET /tasks/job_94f1c2/status HTTP/1.1\nHost: 127.0.0.1:8765\nAccept: application/json`,
    response: `{\n  "taskId": "job_94f1c2",\n  "state": "completed",\n  "progress": 100,\n  "elapsedMs": 640\n}`,
    corsNote: 'Polling stops immediately once state reaches "completed" or "failed".',
  },
];

export const YDApp: React.FC<YDAppProps> = ({ onBack }) => {
  const [bridgeState, setBridgeState] = useState<'idle' | 'checking' | 'connected' | 'offline'>('idle');
  const [lastChecked, setLastChecked] = useState<string | null>(null);
  const [activeEndpointIdx, setActiveEndpointIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const handlePingBridge = async () => {
    setBridgeState('checking');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 1600);
    try {
      const res = await fetch('http://127.0.0.1:8765/health', {
        method: 'GET',
        signal: controller.signal,
      });
      setBridgeState(res.ok ? 'connected' : 'offline');
    } catch {
      setBridgeState('offline');
    } finally {
      window.clearTimeout(timer);
      setLastChecked(new Date().toLocaleTimeString());
    }
  };

  const handleCopySnippet = () => {
    navigator.clipboard.writeText(REFERENCE_SNIPPET).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  const activeEndpoint = ENDPOINTS[activeEndpointIdx];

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
            <span>ARCHITECTURE PROTOTYPE</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        {/* Hero */}
        <section className="space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#eaff82]">
            <Cpu size={14} />
            <span>Two-Process Systems Pattern // Web ↔ Loopback Daemon</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#eaff82]">
            YD — Local Python–Web Bridge
          </h1>
          <p className="text-sm sm:text-base text-[#cbd3be] max-w-3xl leading-relaxed">
            Because browsers run in a strict sandbox, web interfaces communicate with native desktop helpers over loopback HTTP (<code className="text-[#eaff82]">127.0.0.1</code>). This interactive lab demonstrates the health-check lifecycle, CORS preflight contract, and read-only daemon pattern.
          </p>
        </section>

        {/* Health Monitor Card */}
        <section className="bg-[#0e110c] border border-[#2d3527] rounded-2xl p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <Activity size={18} className="text-[#eaff82]" />
              <h2 className="text-lg font-semibold text-[#eef4df]">Localhost Bridge Health Monitor</h2>
            </div>
            <p className="text-xs sm:text-sm text-[#939c88]">
              Target loopback endpoint: <code className="text-[#cbd3be] font-mono">http://127.0.0.1:8765/health</code>
              {lastChecked ? <span className="ml-2">· Last ping: {lastChecked}</span> : null}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full font-mono text-xs border ${
                bridgeState === 'connected'
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                  : bridgeState === 'checking'
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                    : 'bg-white/[0.04] border-[#3f4936] text-[#cbd3be]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  bridgeState === 'connected'
                    ? 'bg-emerald-400 animate-pulse'
                    : bridgeState === 'checking'
                      ? 'bg-amber-400 animate-pulse'
                      : 'bg-[#939c88]'
                }`}
              />
              {bridgeState === 'connected'
                ? 'LOCAL BRIDGE CONNECTED'
                : bridgeState === 'checking'
                  ? 'PINGING 127.0.0.1...'
                  : bridgeState === 'offline'
                    ? 'LOCAL BRIDGE OFFLINE (Expected on Web)'
                    : 'READY TO PING'}
            </span>

            <button
              type="button"
              onClick={handlePingBridge}
              disabled={bridgeState === 'checking'}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#eaff82] text-[#050604] font-mono text-xs font-bold tracking-wider hover:brightness-95 transition-all cursor-pointer disabled:opacity-60"
            >
              <RefreshCw size={14} className={bridgeState === 'checking' ? 'animate-spin' : ''} />
              <span>PING BRIDGE</span>
            </button>
          </div>
        </section>

        {/* Interactive Protocol Inspector */}
        <section className="bg-[#0e110c] border border-[#2d3527] rounded-2xl p-5 sm:p-7 space-y-5">
          <div className="flex items-center gap-2.5 border-b border-[#232a1e] pb-4">
            <Server size={18} className="text-[#eaff82]" />
            <div>
              <h2 className="text-lg font-semibold text-[#eef4df]">Protocol Contract Inspector</h2>
              <p className="text-xs text-[#939c88]">Click an endpoint to inspect sample HTTP headers, payloads, and CORS rules.</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {ENDPOINTS.map((ep, idx) => {
              const active = idx === activeEndpointIdx;
              return (
                <button
                  key={ep.id}
                  type="button"
                  onClick={() => setActiveEndpointIdx(idx)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-xs border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#eaff82]/12 border-[#eaff82] text-[#eaff82]'
                      : 'bg-[#050604] border-[#232a1e] text-[#cbd3be] hover:border-[#3f4936]'
                  }`}
                >
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                    ep.method === 'POST'
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-emerald-500/20 text-emerald-300'
                  }`}>
                    {ep.method}
                  </span>
                  <span>{ep.path}</span>
                </button>
              );
            })}
          </div>

          <p className="text-sm text-[#cbd3be] leading-relaxed">{activeEndpoint.summary}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#050604] border border-[#232a1e] rounded-xl p-4 space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#939c88]">
                Sample HTTP Request
              </span>
              <pre className="font-mono text-xs text-[#eaff82] overflow-x-auto whitespace-pre-wrap">
                {activeEndpoint.request}
              </pre>
            </div>
            <div className="bg-[#050604] border border-[#232a1e] rounded-xl p-4 space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#939c88]">
                Sample JSON Response
              </span>
              <pre className="font-mono text-xs text-emerald-300 overflow-x-auto whitespace-pre-wrap">
                {activeEndpoint.response}
              </pre>
            </div>
          </div>

          <div className="text-xs text-[#939c88] bg-[#050604] border border-[#232a1e] rounded-xl p-3.5">
            <strong className="text-[#eef4df]">CORS &amp; Security Note:</strong> {activeEndpoint.corsNote}
          </div>
        </section>

        {/* Read-Only Minimal Architecture Snippet */}
        <section className="bg-[#0e110c] border border-[#2d3527] rounded-2xl p-5 sm:p-7 space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              <Terminal size={18} className="text-[#eaff82]" />
              <div>
                <h2 className="text-lg font-semibold text-[#eef4df]">Minimal Loopback Reference Pattern</h2>
                <p className="text-xs text-[#939c88]">Read-only Python stdlib example — no downloadable scripts hosted on this domain.</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopySnippet}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#050604] hover:bg-[#171c13] border border-[#3f4936] hover:border-[#eaff82] text-xs font-mono text-[#cbd3be] hover:text-[#eaff82] cursor-pointer"
            >
              {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
              <span>{copied ? 'COPIED' : 'COPY SNIPPET'}</span>
            </button>
          </div>

          <pre className="bg-[#050604] border border-[#232a1e] rounded-xl p-4 font-mono text-xs text-[#cbd3be] overflow-x-auto leading-relaxed">
            {REFERENCE_SNIPPET}
          </pre>
        </section>
      </main>
    </div>
  );
};

export default YDApp;
