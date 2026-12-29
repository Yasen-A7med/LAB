const MUTE_KEY = 'yashoo_lab_sound_muted';
const HOVER_COOLDOWN_MS = 45;

let audioCtx: AudioContext | null = null;
let masterBus: AudioNode | null = null;
let unlockListenersAttached = false;
let lastHoverTime = 0;

function ensureAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    try {
      audioCtx = new Ctx();
      const compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-14, audioCtx.currentTime);
      compressor.knee.setValueAtTime(12, audioCtx.currentTime);
      compressor.ratio.setValueAtTime(4, audioCtx.currentTime);
      compressor.attack.setValueAtTime(0.003, audioCtx.currentTime);
      compressor.release.setValueAtTime(0.12, audioCtx.currentTime);

      const masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.9, audioCtx.currentTime);

      masterGain.connect(compressor);
      compressor.connect(audioCtx.destination);
      masterBus = masterGain;
    } catch {
      return null;
    }
  }
  return audioCtx;
}

function attachUnlockListeners(): void {
  if (typeof window === 'undefined' || unlockListenersAttached) return;
  unlockListenersAttached = true;

  const unlock = () => {
    const ctx = ensureAudioContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  };

  window.addEventListener('pointerdown', unlock, { passive: true, once: true });
  window.addEventListener('keydown', unlock, { passive: true, once: true });
}

attachUnlockListeners();

function withRunningContext(cb: (ctx: AudioContext, dest: AudioNode) => void): void {
  const ctx = ensureAudioContext();
  if (!ctx || !masterBus) return;
  const dest = masterBus;

  if (ctx.state === 'running') {
    cb(ctx, dest);
    return;
  }

  if (ctx.state === 'suspended') {
    ctx
      .resume()
      .then(() => {
        if (ctx.state === 'running') {
          cb(ctx, dest);
        }
      })
      .catch(() => {});
  }
}

export function isSoundMuted(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(MUTE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setSoundMuted(muted: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MUTE_KEY, muted ? 'true' : 'false');
  } catch {
    // ignore storage errors
  }
}

function scheduleVoice(
  ctx: AudioContext,
  dest: AudioNode,
  opts: {
    freqStart: number;
    freqEnd: number;
    startOffset?: number;
    durationMs: number;
    gainPeak: number;
    type?: OscillatorType;
    filterHz?: number;
  }
): void {
  const startTime = ctx.currentTime + (opts.startOffset ?? 0);
  const dur = opts.durationMs / 1000;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = opts.type ?? 'triangle';
  osc.frequency.setValueAtTime(Math.max(30, opts.freqStart), startTime);
  osc.frequency.exponentialRampToValueAtTime(Math.max(30, opts.freqEnd), startTime + dur);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(opts.gainPeak, startTime + Math.min(0.008, dur * 0.25));
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

  if (opts.filterHz) {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(opts.filterHz, startTime);
    osc.connect(filter);
    filter.connect(gain);
  } else {
    osc.connect(gain);
  }

  gain.connect(dest);
  osc.start(startTime);
  osc.stop(startTime + dur + 0.015);
}

function canPlayHover(): boolean {
  const now = performance.now();
  if (now - lastHoverTime < HOVER_COOLDOWN_MS) return false;
  lastHoverTime = now;
  return true;
}

/** Card target lock-on tick */
export function playHoverTick(): void {
  if (isSoundMuted() || !canPlayHover()) return;
  withRunningContext((ctx, dest) => {
    scheduleVoice(ctx, dest, {
      freqStart: 880,
      freqEnd: 1320,
      durationMs: 40,
      gainPeak: 0.12,
      type: 'triangle',
    });
    scheduleVoice(ctx, dest, {
      freqStart: 1760,
      freqEnd: 1760,
      durationMs: 26,
      gainPeak: 0.045,
      type: 'sine',
    });
  });
}

/** Lighter tactical hover tick for links and buttons */
export function playButtonHover(): void {
  if (isSoundMuted() || !canPlayHover()) return;
  withRunningContext((ctx, dest) => {
    scheduleVoice(ctx, dest, {
      freqStart: 720,
      freqEnd: 980,
      durationMs: 28,
      gainPeak: 0.085,
      type: 'sine',
    });
  });
}

/** Punchy 3-note rising confirm chord when opening a Dossier modal */
export function playOpenDossier(): void {
  if (isSoundMuted()) return;
  withRunningContext((ctx, dest) => {
    scheduleVoice(ctx, dest, {
      freqStart: 392,
      freqEnd: 415,
      startOffset: 0,
      durationMs: 75,
      gainPeak: 0.19,
      type: 'triangle',
    });
    scheduleVoice(ctx, dest, {
      freqStart: 587,
      freqEnd: 622,
      startOffset: 0.04,
      durationMs: 85,
      gainPeak: 0.19,
      type: 'triangle',
    });
    scheduleVoice(ctx, dest, {
      freqStart: 880,
      freqEnd: 940,
      startOffset: 0.082,
      durationMs: 115,
      gainPeak: 0.19,
      type: 'triangle',
    });
    scheduleVoice(ctx, dest, {
      freqStart: 196,
      freqEnd: 196,
      startOffset: 0,
      durationMs: 160,
      gainPeak: 0.11,
      type: 'sine',
    });
  });
}

/** Crisp descending disengage sweep when closing a modal */
export function playCloseDossier(): void {
  if (isSoundMuted()) return;
  withRunningContext((ctx, dest) => {
    scheduleVoice(ctx, dest, {
      freqStart: 540,
      freqEnd: 220,
      durationMs: 105,
      gainPeak: 0.17,
      type: 'triangle',
    });
    scheduleVoice(ctx, dest, {
      freqStart: 150,
      freqEnd: 85,
      durationMs: 110,
      gainPeak: 0.1,
      type: 'sine',
    });
  });
}

/** Snappy slot step when cycling Prev/Next dossier */
export function playModalStep(): void {
  if (isSoundMuted()) return;
  withRunningContext((ctx, dest) => {
    scheduleVoice(ctx, dest, {
      freqStart: 440,
      freqEnd: 660,
      durationMs: 58,
      gainPeak: 0.15,
      type: 'sawtooth',
      filterHz: 1800,
    });
  });
}

/** Loadout / dossier tab toggle */
export function playTabSwitch(): void {
  if (isSoundMuted()) return;
  withRunningContext((ctx, dest) => {
    scheduleVoice(ctx, dest, {
      freqStart: 520,
      freqEnd: 780,
      durationMs: 46,
      gainPeak: 0.15,
      type: 'triangle',
    });
  });
}

/** Interactive architecture / pipeline node double-blip */
export function playNodeSelect(): void {
  if (isSoundMuted()) return;
  withRunningContext((ctx, dest) => {
    scheduleVoice(ctx, dest, {
      freqStart: 620,
      freqEnd: 780,
      startOffset: 0,
      durationMs: 36,
      gainPeak: 0.16,
      type: 'triangle',
    });
    scheduleVoice(ctx, dest, {
      freqStart: 930,
      freqEnd: 1040,
      startOffset: 0.036,
      durationMs: 56,
      gainPeak: 0.14,
      type: 'sine',
    });
  });
}

/** Arcade 4-step power-up arpeggio on primary launch / external CTA click */
export function playLaunchClick(): void {
  if (isSoundMuted()) return;
  withRunningContext((ctx, dest) => {
    const notes = [440, 660, 990, 1320];
    notes.forEach((freq, i) => {
      scheduleVoice(ctx, dest, {
        freqStart: freq,
        freqEnd: freq * 1.03,
        startOffset: i * 0.035,
        durationMs: 55 + i * 12,
        gainPeak: 0.21 - i * 0.015,
        type: 'triangle',
      });
    });
  });
}

/** Immediate confirmation chirp when toggling SFX on */
export function playToggleSound(unmuted: boolean): void {
  if (!unmuted) return;
  withRunningContext((ctx, dest) => {
    scheduleVoice(ctx, dest, {
      freqStart: 520,
      freqEnd: 1040,
      durationMs: 85,
      gainPeak: 0.16,
      type: 'triangle',
    });
  });
}
