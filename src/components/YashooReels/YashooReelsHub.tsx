import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  MessageCircle,
  MessageSquareText,
  Radio,
  Send,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { isReelsHost } from '../../types/routes';
import {
  isSoundMuted,
  playButtonHover,
  playHoverTick,
  playLaunchClick,
  playNodeSelect,
  playToggleSound,
  setSoundMuted,
} from '../Dashboard/soundFx';
import {
  DAILY_AUTOPILOT_STEPS,
  REELS_CHANNELS,
  REELS_PIPELINE_STAGES,
  REELS_TRANSPARENCY_FACTS,
  type DailyAutopilotStep,
  type ReelsChannel,
} from './reelsData';
import './reelsHub.css';

interface YashooReelsHubProps {
  onBack: () => void;
}

const ChannelIcon: React.FC<{ id: ReelsChannel['id'] }> = ({ id }) => {
  switch (id) {
    case 'youtube':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case 'instagram':
    default:
      return (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
  }
};

const StepIcon: React.FC<{ id: DailyAutopilotStep['id'] }> = ({ id }) => {
  switch (id) {
    case 'production':
      return <Sparkles size={20} aria-hidden="true" />;
    case 'publishing':
      return <Send size={19} aria-hidden="true" />;
    case 'replies':
      return <MessageSquareText size={20} aria-hidden="true" />;
    case 'report':
    default:
      return <MessageCircle size={20} aria-hidden="true" />;
  }
};

export const YashooReelsHub: React.FC<YashooReelsHubProps> = ({ onBack }) => {
  const onSubdomain = isReelsHost();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(() => isSoundMuted());
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);

  const activeStage = REELS_PIPELINE_STAGES[activeStageIndex];

  const handleBackToLab = () => {
    playLaunchClick();
    if (onSubdomain) {
      window.location.href = 'https://yashoo.me';
    } else {
      onBack();
    }
  };

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      setSoundMuted(next);
      playToggleSound(!next);
      return next;
    });
  }, []);

  const handleSelectStage = (idx: number) => {
    setActiveStageIndex(idx);
    playNodeSelect();
  };

  const handleStepStage = (dir: -1 | 1) => {
    const next = (activeStageIndex + dir + REELS_PIPELINE_STAGES.length) % REELS_PIPELINE_STAGES.length;
    setActiveStageIndex(next);
    playNodeSelect();
  };

  const handlePortalMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y - rect.height / 2) / rect.height) * -5;
    const ry = ((x - rect.width / 2) / rect.width) * 5;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.transform = `perspective(820px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
  };

  const handlePortalLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.transform = '';
  };

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let gx = -999;
    let gy = -999;

    const flush = () => {
      rafId = 0;
      el.style.setProperty('--gx', `${gx}px`);
      el.style.setProperty('--gy', `${gy}px`);
    };

    const onMove = (e: PointerEvent) => {
      gx = e.clientX;
      gy = e.clientY;
      if (!rafId) rafId = window.requestAnimationFrame(flush);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={rootRef} className="reels-hub">
      <div className="reels-grid-bg" aria-hidden="true" />
      <div className="reels-cursor-glow" aria-hidden="true" />
      <div className="reels-scanlines" aria-hidden="true" />

      <header className="reels-header">
        <div className="reels-container reels-header-inner">
          <button
            type="button"
            onClick={handleBackToLab}
            onMouseEnter={playButtonHover}
            className="reels-back-btn"
            aria-label="Back to The LAB"
          >
            <ArrowLeft size={16} />
            <span>The LAB</span>
          </button>

          <div className="reels-header-right">
            <div className="reels-status-pill">
              <span className="reels-status-dot" aria-hidden="true" />
              <span className="reels-status-text">DAILY AUTOPILOT · $0/MO</span>
            </div>

            <button
              type="button"
              onClick={handleToggleMute}
              onMouseEnter={playButtonHover}
              className={`reels-sfx-btn${isMuted ? ' is-muted' : ' is-on'}`}
              aria-label={isMuted ? 'Enable interface sound effects' : 'Mute interface sound effects'}
              aria-pressed={!isMuted}
            >
              <span className="reels-sfx-led" aria-hidden="true" />
              {isMuted ? (
                <VolumeX size={15} aria-hidden="true" />
              ) : (
                <Volume2 size={15} aria-hidden="true" />
              )}
              <span className="reels-sfx-label">{isMuted ? 'SFX OFF' : 'SFX ON'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="reels-container reels-main">
        {/* Framed Banner + Official Logo Centerpiece */}
        <section className="reels-hero">
          <div className="reels-banner-frame">
            <img
              src="/yashoo-reels-banner.jpg"
              alt="Learn English with Yashoo banner"
              className="reels-banner-img"
              width={1400}
              height={788}
            />
            <div className="reels-banner-fade" aria-hidden="true" />
          </div>

          <div className="reels-avatar-wrap">
            <span className="hud-corner hud-tl" aria-hidden="true" />
            <span className="hud-corner hud-tr" aria-hidden="true" />
            <span className="hud-corner hud-bl" aria-hidden="true" />
            <span className="hud-corner hud-br" aria-hidden="true" />
            <img
              src="/yashoo-reels-logo.png"
              alt="Yashoo Reels official logo"
              className="reels-avatar"
              width={116}
              height={116}
            />
          </div>

          <h1 className="reels-title">Yashoo Reels</h1>
          <p className="reels-subtitle">
            A daily English Reels channel running on $0/month free-tier AI tools. Every day at 5:30 PM it renders a new video, then publishes to four platforms at 6:00 PM sharp. During that 5:30–6:00 PM window, it also replies to every new viewer comment automatically, then sends a daily WhatsApp status report.
          </p>
        </section>

        {/* Simple Real-World Visual Autopilot Timeline */}
        <section className="reels-section" aria-labelledby="daily-flow-heading">
          <div className="reels-section-head">
            <h2 id="daily-flow-heading" className="reels-section-title">
              <Clock size={17} aria-hidden="true" />
              How It Actually Runs Every Day
            </h2>
            <span className="reels-section-meta">30-SECOND OVERVIEW</span>
          </div>

          <div className="reels-timeline-grid">
            {DAILY_AUTOPILOT_STEPS.map((item) => (
              <article
                key={item.id}
                className={`reels-step-card${item.featured ? ' is-featured' : ''}`}
                style={{ '--step-accent': item.accentColor } as React.CSSProperties}
              >
                <div className="reels-step-card-top">
                  <span className="reels-step-icon">
                    <StepIcon id={item.id} />
                  </span>
                  <div className="reels-step-badges">
                    <span className="reels-step-time">{item.timeBadge}</span>
                    {item.featured ? (
                      <span className="reels-step-featured-tag">AUTO-ENGAGEMENT</span>
                    ) : null}
                  </div>
                </div>

                <div className="reels-step-card-body">
                  <span className="reels-step-num">STEP {item.step}</span>
                  <h3 className="reels-step-title">{item.title}</h3>
                  <p className="reels-step-summary">{item.summary}</p>
                  <p className="reels-step-detail">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Real Stack & Transparency Strip */}
        <section className="reels-transparency-section" aria-labelledby="transparency-heading">
          <div className="reels-transparency-head">
            <ShieldCheck size={16} aria-hidden="true" />
            <h2 id="transparency-heading">Real Stack &amp; Transparency</h2>
          </div>
          <div className="reels-transparency-grid">
            {REELS_TRANSPARENCY_FACTS.map((fact) => (
              <div key={fact.label} className="reels-fact-chip">
                <span className="reels-fact-label">{fact.label}</span>
                <span className="reels-fact-value">{fact.value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Game-Portal Channel Grid */}
        <section className="reels-section" aria-labelledby="channels-heading">
          <div className="reels-section-head">
            <h2 id="channels-heading" className="reels-section-title">
              <Radio size={17} aria-hidden="true" />
              Watch on Live Channels
            </h2>
            <span className="reels-section-meta">4 PORTALS</span>
          </div>

          <div className="reels-channels-grid">
            {REELS_CHANNELS.map((channel) => (
              <a
                key={channel.id}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="reels-channel-card"
                style={{ '--portal-accent': channel.accentColor } as React.CSSProperties}
                onMouseEnter={playHoverTick}
                onMouseMove={handlePortalMove}
                onMouseLeave={handlePortalLeave}
                onClick={playLaunchClick}
              >
                <div className="reels-portal-spotlight" aria-hidden="true" />
                <span className="lock-bracket lock-tl" aria-hidden="true" />
                <span className="lock-bracket lock-tr" aria-hidden="true" />
                <span className="lock-bracket lock-bl" aria-hidden="true" />
                <span className="lock-bracket lock-br" aria-hidden="true" />

                <div className="reels-channel-top">
                  <span
                    className="reels-channel-icon"
                    style={{
                      color: channel.accentColor,
                      borderColor: `${channel.accentColor}55`,
                    }}
                  >
                    <ChannelIcon id={channel.id} />
                  </span>
                  <span className="reels-channel-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </div>

                <div className="reels-channel-body">
                  <h3 className="reels-channel-name">{channel.platform}</h3>
                  <p className="reels-channel-handle">{channel.handle}</p>
                  <p className="reels-channel-desc">{channel.description}</p>
                </div>

                <div className="reels-portal-foot">
                  <span>ENTER PORTAL</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Interactive Technical Pipeline Inspector */}
        <section className="reels-section" aria-labelledby="pipeline-heading">
          <div className="reels-section-head">
            <h2 id="pipeline-heading" className="reels-section-title">
              <Cpu size={17} aria-hidden="true" />
              Under the Hood (For Engineers)
            </h2>
            <span className="reels-section-meta">INTERACTIVE INSPECTOR</span>
          </div>

          <div className="reels-inspector-shell">
            <div className="reels-stage-selector" role="tablist" aria-label="AI pipeline stages">
              {REELS_PIPELINE_STAGES.map((stage, idx) => {
                const isSelected = idx === activeStageIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectStage(idx)}
                    onMouseEnter={playButtonHover}
                    className={`reels-node-btn${isSelected ? ' is-active' : ''}`}
                  >
                    <span className="lock-bracket lock-tl" aria-hidden="true" />
                    <span className="lock-bracket lock-tr" aria-hidden="true" />
                    <span className="lock-bracket lock-bl" aria-hidden="true" />
                    <span className="lock-bracket lock-br" aria-hidden="true" />
                    <span className="reels-node-step">STAGE {stage.step}</span>
                    <span className="reels-node-label">{stage.shortLabel}</span>
                    {isSelected ? (
                      <motion.span
                        layoutId="reelsActiveStageBar"
                        className="reels-node-active-bar"
                        transition={{ type: 'spring', stiffness: 480, damping: 36 }}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="reels-inspector-panel" role="tabpanel" aria-live="polite">
              <div className="reels-inspector-top">
                <span className="reels-inspector-code">
                  STAGE {activeStage.step} // 0{REELS_PIPELINE_STAGES.length}
                </span>

                <div className="reels-inspector-nav">
                  <button
                    type="button"
                    onClick={() => handleStepStage(-1)}
                    onMouseEnter={playButtonHover}
                    className="reels-step-btn"
                    aria-label="Previous pipeline stage"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStepStage(1)}
                    onMouseEnter={playButtonHover}
                    className="reels-step-btn"
                    aria-label="Next pipeline stage"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="reels-inspector-body"
                >
                  <h3 className="reels-inspector-title">{activeStage.title}</h3>
                  <p className="reels-inspector-summary">{activeStage.summary}</p>

                  <ul className="reels-inspector-list">
                    {activeStage.highlights.map((item) => (
                      <li key={item}>
                        <span className="reels-list-chevron" aria-hidden="true">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="reels-tools-row">
                    {activeStage.tools.map((tool) => (
                      <span key={tool} className="reels-tool-chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>

      <footer className="reels-footer">
        <div className="reels-container reels-footer-inner">
          <span>© 2027 Yashoo Reels · Built by Yasen Ahmed</span>
          <div className="reels-footer-links">
            <a href="https://yashoo.me" onMouseEnter={playButtonHover} onClick={playLaunchClick}>
              yashoo.me
            </a>
            <a
              href="https://github.com/Yasen-A7med/LAB"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={playButtonHover}
              onClick={playLaunchClick}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default YashooReelsHub;
