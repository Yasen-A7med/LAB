import React, { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Cpu,
  Download,
  Lock,
  Play,
  RefreshCw,
  Send,
  Server,
  Terminal,
  Wifi,
} from 'lucide-react';

interface YDAppProps {
  onBack: () => void;
}

const BRIDGE_FILENAME = 'yashoo_local_bridge.py';
const RUN_COMMAND = `python ${BRIDGE_FILENAME}`;

// Stdlib-only educational loopback bridge — generated strictly in browser memory via Blob.
// Zero external dependencies, zero file-download/media logic.
const BRIDGE_SCRIPT = `"""
yashoo_local_bridge.py — Educational Loopback Bridge Demo
Stdlib-only local HTTP server exposing /health, /echo, and /system-info
on 127.0.0.1:8765 so a browser app can test CORS JSON calls safely.
"""
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import platform
import sys

START_TIME = datetime.now(timezone.utc)
ALLOWED_ORIGIN = "*"  # Local learning demo; restrict to your origin in production.


class BridgeHandler(BaseHTTPRequestHandler):
    def _send_json(self, status_code: int, payload: dict) -> None:
        body = json.dumps(payload, indent=2).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", ALLOWED_ORIGIN)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self) -> None:
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", ALLOWED_ORIGIN)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self) -> None:
        if self.path == "/health":
            uptime = (datetime.now(timezone.utc) - START_TIME).total_seconds()
            self._send_json(200, {
                "status": "ok",
                "bridge": "yashoo-local-bridge",
                "version": "1.0",
                "uptimeSec": round(uptime, 1),
            })
        elif self.path == "/system-info":
            self._send_json(200, {
                "python": sys.version.split()[0],
                "os": platform.system(),
                "release": platform.release(),
                "architecture": platform.machine(),
                "loopback": "127.0.0.1:8765",
            })
        else:
            self._send_json(404, {"error": "Endpoint not found", "path": self.path})

    def do_POST(self) -> None:
        if self.path == "/echo":
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length).decode("utf-8") if length > 0 else "{}"
            try:
                data = json.loads(raw)
            except json.JSONDecodeError:
                self._send_json(400, {"error": "Invalid JSON body"})
                return
            self._send_json(200, {
                "echoed": data,
                "receivedAt": datetime.now(timezone.utc).isoformat(),
                "byteLength": len(raw.encode("utf-8")),
            })
        else:
            self._send_json(404, {"error": "Endpoint not found", "path": self.path})

    def log_message(self, fmt: str, *args) -> None:
        print(f"[bridge] {fmt % args}")


if __name__ == "__main__":
    host, port = "127.0.0.1", 8765
    print(f"Yashoo Local Bridge listening on http://{host}:{port}")
    print("Endpoints: GET /health | POST /echo | GET /system-info")
    HTTPServer((host, port), BridgeHandler).serve_forever()
`;

const WALKTHROUGH_STEPS = [
  {
    step: '01',
    icon: Lock,
    title: 'Browser Sandbox Wall',
    caption:
      'Web pages run inside a strict sandbox, so JavaScript cannot run local Python scripts or read OS hardware directly.',
    accent: '#3B82F6',
  },
  {
    step: '02',
    icon: Server,
    title: 'Tiny Loopback Server',
    caption:
      'A small stdlib Python process listens on 127.0.0.1:8765 (your machine only) and adds CORS headers so your browser trusts the reply.',
    accent: '#FACC15',
  },
  {
    step: '03',
    icon: Activity,
    title: 'Live JSON Bridge',
    caption:
      'React sends normal fetch() requests to localhost and gets structured JSON back with no cloud relay in between.',
    accent: '#38BDF8',
  },
];

type ConsoleEndpoint = 'health' | 'echo' | 'system-info';

export const YDApp: React.FC<YDAppProps> = ({ onBack }) => {
  const [mode, setMode] = useState<'simulation' | 'live'>('simulation');
  const [echoMessage, setEchoMessage] = useState('Hello from Yashoo Workshop!');
  const [lastEndpoint, setLastEndpoint] = useState<ConsoleEndpoint | null>(null);
  const [lastRequest, setLastRequest] = useState<string>('');
  const [lastResponse, setLastResponse] = useState<string>('');
  const [lastLatencyMs, setLastLatencyMs] = useState<number | null>(null);
  const [lastStatus, setLastStatus] = useState<'idle' | 'running' | 'ok' | 'error'>('idle');
  const [copiedScript, setCopiedScript] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [downloadedOnce, setDownloadedOnce] = useState(false);

  const handleDownloadBlob = () => {
    const blob = new Blob([BRIDGE_SCRIPT], { type: 'text/x-python;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = BRIDGE_FILENAME;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloadedOnce(true);
    window.setTimeout(() => setDownloadedOnce(false), 2600);
  };

  const handleCopyScript = () => {
    navigator.clipboard
      .writeText(BRIDGE_SCRIPT)
      .then(() => {
        setCopiedScript(true);
        window.setTimeout(() => setCopiedScript(false), 2000);
      })
      .catch(() => {});
  };

  const handleCopyCommand = () => {
    navigator.clipboard
      .writeText(RUN_COMMAND)
      .then(() => {
        setCopiedCmd(true);
        window.setTimeout(() => setCopiedCmd(false), 2000);
      })
      .catch(() => {});
  };

  const runEndpoint = async (endpoint: ConsoleEndpoint) => {
    setLastEndpoint(endpoint);
    setLastStatus('running');
    const started = performance.now();

    const method = endpoint === 'echo' ? 'POST' : 'GET';
    const bodyObj = endpoint === 'echo' ? { message: echoMessage, sender: 'browser-ui' } : null;
    const reqPreview =
      endpoint === 'echo'
        ? `${method} http://127.0.0.1:8765/${endpoint}\nContent-Type: application/json\n\n${JSON.stringify(bodyObj, null, 2)}`
        : `${method} http://127.0.0.1:8765/${endpoint}\nAccept: application/json`;
    setLastRequest(reqPreview);

    if (mode === 'simulation') {
      await new Promise((r) => window.setTimeout(r, 180));
      const simulated =
        endpoint === 'health'
          ? {
              status: 'ok',
              bridge: 'yashoo-local-bridge (simulated)',
              version: '1.0',
              uptimeSec: 42.6,
            }
          : endpoint === 'echo'
            ? {
                echoed: bodyObj,
                receivedAt: new Date().toISOString(),
                byteLength: new TextEncoder().encode(JSON.stringify(bodyObj)).length,
                mode: 'simulation',
              }
            : {
                python: '3.12.x',
                os: 'Simulated OS',
                architecture: 'x86_64',
                loopback: '127.0.0.1:8765',
                mode: 'simulation',
              };
      setLastResponse(JSON.stringify(simulated, null, 2));
      setLastLatencyMs(Math.round(performance.now() - started));
      setLastStatus('ok');
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 2000);
    try {
      const res = await fetch(`http://127.0.0.1:8765/${endpoint}`, {
        method,
        headers: bodyObj ? { 'Content-Type': 'application/json' } : undefined,
        body: bodyObj ? JSON.stringify(bodyObj) : undefined,
        signal: controller.signal,
      });
      const data = await res.json();
      setLastResponse(JSON.stringify(data, null, 2));
      setLastLatencyMs(Math.round(performance.now() - started));
      setLastStatus(res.ok ? 'ok' : 'error');
    } catch {
      setLastResponse(
        JSON.stringify(
          {
            error: 'No local bridge detected on 127.0.0.1:8765',
            tip: 'Download yashoo_local_bridge.py below and run: python yashoo_local_bridge.py — or switch to Simulation Mode.',
          },
          null,
          2
        )
      );
      setLastLatencyMs(Math.round(performance.now() - started));
      setLastStatus('error');
    } finally {
      window.clearTimeout(timer);
    }
  };

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#141820] text-[#F1F5F9] font-sans">
      {/* Python Workshop Header */}
      <header className="sticky top-0 z-30 bg-[#141820]/92 backdrop-blur-xl border-b border-[#2D3748]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1C222E] hover:bg-[#252D3D] border border-[#2D3748] hover:border-[#3B82F6] text-xs font-semibold text-[#CBD5E1] hover:text-[#60A5FA] transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to LAB</span>
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#3B82F6]/12 border border-[#3B82F6]/35 text-[#60A5FA] font-mono text-[11px] font-semibold">
            <Cpu size={13} className="text-[#FACC15]" />
            <span>LOCAL PYTHON WORKSHOP</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        {/* Hero */}
        <section className="space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#FACC15]">
            <Terminal size={14} />
            <span>Interactive Dev Guide // Browser ↔ Local Python</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            YD — Local <span className="text-[#3B82F6]">Python</span>–<span className="text-[#FACC15]">Web</span> Bridge
          </h1>
          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-3xl leading-relaxed">
            See how a browser interface talks safely to a local Python script over loopback HTTP (<code className="text-[#FACC15] font-mono">127.0.0.1:8765</code>). Download the stdlib-only workshop file straight from browser memory or try every endpoint right away in Simulation Mode.
          </p>
        </section>

        {/* 3-Step Visual Walkthrough */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-white">How a Browser Talks to Local Python</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {WALKTHROUGH_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative bg-[#1C222E] border border-[#2D3748] rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${item.accent}20`, color: item.accent }}
                    >
                      <Icon size={20} />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#64748B]">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">{item.caption}</p>
                  {idx < WALKTHROUGH_STEPS.length - 1 && (
                    <ArrowRight
                      size={16}
                      className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-[#FACC15] z-10"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Live Interactive Test Console */}
        <section className="bg-[#1C222E] border border-[#2D3748] rounded-2xl p-5 sm:p-7 space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2D3748] pb-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Wifi size={18} className="text-[#3B82F6]" />
                Interactive Bridge Console
              </h2>
              <p className="text-xs text-[#94A3B8] mt-1">
                Test <code className="font-mono text-[#FACC15]">/health</code>, <code className="font-mono text-[#FACC15]">/echo</code>, and <code className="font-mono text-[#FACC15]">/system-info</code> right here.
              </p>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-[#141820] border border-[#2D3748] shrink-0">
              <button
                type="button"
                onClick={() => setMode('simulation')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'simulation'
                    ? 'bg-[#FACC15] text-[#141820]'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Simulation Mode
              </button>
              <button
                type="button"
                onClick={() => setMode('live')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'live'
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Live 127.0.0.1
              </button>
            </div>
          </div>

          {/* Echo Message Input + Action Buttons */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-3 items-center">
            <input
              type="text"
              value={echoMessage}
              onChange={(e) => setEchoMessage(e.target.value)}
              placeholder="Custom JSON message for /echo..."
              aria-label="Echo message payload"
              className="w-full px-4 py-2.5 rounded-xl bg-[#141820] border border-[#2D3748] focus:border-[#3B82F6] outline-none text-sm text-white font-mono"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => runEndpoint('health')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-white font-mono text-xs font-bold cursor-pointer"
              >
                <Play size={13} />
                <span>GET /health</span>
              </button>
              <button
                type="button"
                onClick={() => runEndpoint('echo')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#141820] font-mono text-xs font-bold cursor-pointer"
              >
                <Send size={13} />
                <span>POST /echo</span>
              </button>
              <button
                type="button"
                onClick={() => runEndpoint('system-info')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#141820] hover:bg-[#252D3D] border border-[#3B82F6]/45 text-[#60A5FA] font-mono text-xs font-bold cursor-pointer"
              >
                <RefreshCw size={13} />
                <span>GET /system-info</span>
              </button>
            </div>
          </div>

          {/* Request / Response Output */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#141820] border border-[#2D3748] rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-[10.5px] font-mono text-[#94A3B8]">
                <span className="uppercase tracking-wider">HTTP Request</span>
                <span>{lastEndpoint ? `/${lastEndpoint}` : 'idle'}</span>
              </div>
              <pre className="font-mono text-xs text-[#60A5FA] overflow-x-auto whitespace-pre-wrap min-h-[112px]">
                {lastRequest || 'Click an endpoint button above to send a sample request.'}
              </pre>
            </div>

            <div className="bg-[#141820] border border-[#2D3748] rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-[10.5px] font-mono">
                <span className="uppercase tracking-wider text-[#94A3B8]">JSON Response</span>
                {lastLatencyMs !== null && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      lastStatus === 'ok'
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-amber-500/15 text-amber-300'
                    }`}
                  >
                    {lastStatus === 'ok' ? '200 OK' : 'OFFLINE'} · {lastLatencyMs}ms
                  </span>
                )}
              </div>
              <pre
                className={`font-mono text-xs overflow-x-auto whitespace-pre-wrap min-h-[112px] ${
                  lastStatus === 'error' ? 'text-[#FACC15]' : 'text-emerald-300'
                }`}
              >
                {lastResponse || 'Response payload will appear here.'}
              </pre>
            </div>
          </div>
        </section>

        {/* Client-Side Blob Download + Script Viewer */}
        <section className="bg-[#1C222E] border border-[#2D3748] rounded-2xl p-5 sm:p-7 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Terminal size={18} className="text-[#FACC15]" />
                <span>{BRIDGE_FILENAME}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#3B82F6]/15 text-[#60A5FA] border border-[#3B82F6]/30">
                  Python Stdlib Only
                </span>
              </h2>
              <p className="text-xs text-[#94A3B8]">
                Generated dynamically inside your browser via <code className="font-mono text-[#CBD5E1]">Blob</code> — zero script files are hosted on this domain.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleDownloadBlob}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-bold cursor-pointer shadow-sm"
              >
                {downloadedOnce ? <Check size={14} /> : <Download size={14} />}
                <span>
                  {downloadedOnce ? 'Downloaded!' : `Download ${BRIDGE_FILENAME}`}
                </span>
              </button>

              <button
                type="button"
                onClick={handleCopyScript}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#141820] hover:bg-[#252D3D] border border-[#2D3748] text-[#CBD5E1] text-xs font-semibold cursor-pointer"
              >
                {copiedScript ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                <span>{copiedScript ? 'Copied!' : 'Copy Script'}</span>
              </button>
            </div>
          </div>

          {/* Copyable Run Command */}
          <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#141820] border border-[#2D3748]">
            <code className="font-mono text-xs sm:text-sm text-[#FACC15]">$ {RUN_COMMAND}</code>
            <button
              type="button"
              onClick={handleCopyCommand}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1C222E] hover:bg-[#252D3D] text-[11px] font-mono text-[#CBD5E1] cursor-pointer shrink-0"
            >
              {copiedCmd ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
              <span>{copiedCmd ? 'Copied' : 'Copy Cmd'}</span>
            </button>
          </div>

          <pre className="bg-[#141820] border border-[#2D3748] rounded-xl p-4 font-mono text-xs text-[#CBD5E1] overflow-x-auto max-h-96 leading-relaxed">
            {BRIDGE_SCRIPT}
          </pre>
        </section>
      </main>
    </div>
  );
};

export default YDApp;
