import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clapperboard,
  Cpu,
  Play,
  Radio,
} from 'lucide-react';
import { isReelsHost } from '../../types/routes';
import {
  RECENT_EPISODES,
  REELS_CHANNELS,
  REELS_PIPELINE_STAGES,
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
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
  }
};

export const YashooReelsHub: React.FC<YashooReelsHubProps> = ({ onBack }) => {
  const onSubdomain = isReelsHost();

  const handleBackToLab = () => {
    if (onSubdomain) {
      window.location.href = 'https://yashoo.me';
    } else {
      onBack();
    }
  };

  return (
    <div className="reels-hub">
      <div className="reels-grid-bg" aria-hidden="true" />

      <header className="reels-header">
        <div className="reels-container reels-header-inner">
          <button
            type="button"
            onClick={handleBackToLab}
            className="reels-back-btn"
            aria-label="Back to The LAB"
          >
            <ArrowLeft size={16} />
            <span>The LAB</span>
          </button>

          <div className="reels-status-pill">
            <span className="reels-status-dot" aria-hidden="true" />
            <span>AUTONOMOUS AI FACTORY</span>
          </div>
        </div>
      </header>

      <main className="reels-container reels-main">
        <section className="reels-hero">
          <div className="reels-avatar-wrap">
            <img
              src="/yasen-avatar.png"
              alt="Yasen Ahmed (Yashoo)"
              className="reels-avatar"
              width={92}
              height={92}
            />
            <span className="reels-avatar-badge" aria-hidden="true">
              <Clapperboard size={14} />
            </span>
          </div>

          <h1 className="reels-title">Yashoo Reels</h1>
          <p className="reels-subtitle">
            Daily interactive English shorts written, voiced, rendered, QA-checked, and published by coordinated AI agents. Built by Yasen Ahmed.
          </p>

          <div className="reels-metrics-row">
            <div className="reels-metric">
              <span className="reels-metric-val">16+</span>
              <span className="reels-metric-label">Verified Episodes</span>
            </div>
            <div className="reels-metric">
              <span className="reels-metric-val">1080×1920</span>
              <span className="reels-metric-label">30fps Vertical</span>
            </div>
            <div className="reels-metric">
              <span className="reels-metric-val">6:00 PM</span>
              <span className="reels-metric-label">Daily Drop (Cairo)</span>
            </div>
          </div>
        </section>

        <section className="reels-section" aria-labelledby="channels-heading">
          <div className="reels-section-head">
            <h2 id="channels-heading" className="reels-section-title">
              <Radio size={17} aria-hidden="true" />
              Watch on Live Channels
            </h2>
            <span className="reels-section-meta">4 Platforms</span>
          </div>

          <div className="reels-channels-grid">
            {REELS_CHANNELS.map((channel) => (
              <a
                key={channel.id}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="reels-channel-card"
              >
                <div className="reels-channel-top">
                  <span
                    className="reels-channel-icon"
                    style={{ color: channel.accentColor, borderColor: `${channel.accentColor}40` }}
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
              </a>
            ))}
          </div>
        </section>

        <section className="reels-section" aria-labelledby="pipeline-heading">
          <div className="reels-section-head">
            <h2 id="pipeline-heading" className="reels-section-title">
              <Cpu size={17} aria-hidden="true" />
              How the AI Factory Runs
            </h2>
            <span className="reels-section-meta">Zero Manual Rendering</span>
          </div>

          <div className="reels-pipeline-grid">
            {REELS_PIPELINE_STAGES.map((stage, idx) => (
              <div key={stage.step} className="reels-stage-card">
                <div className="reels-stage-top">
                  <span className="reels-stage-num">{stage.step}</span>
                  {idx < REELS_PIPELINE_STAGES.length - 1 ? (
                    <span className="reels-stage-connector" aria-hidden="true">→</span>
                  ) : null}
                </div>
                <h3 className="reels-stage-title">{stage.title}</h3>
                <p className="reels-stage-tools">{stage.tools}</p>
                <p className="reels-stage-detail">{stage.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="reels-section" aria-labelledby="episodes-heading">
          <div className="reels-section-head">
            <h2 id="episodes-heading" className="reels-section-title">
              <Play size={17} aria-hidden="true" />
              Recent Verified Releases
            </h2>
            <span className="reels-section-meta">Latest 6</span>
          </div>

          <div className="reels-episodes-list">
            {RECENT_EPISODES.map((ep) => (
              <div key={ep.code} className="reels-episode-row">
                <span className="reels-ep-code">{ep.code}</span>
                <span className="reels-ep-title">{ep.title}</span>
                <span className="reels-ep-status">
                  <CheckCircle2 size={14} aria-hidden="true" />
                  {ep.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="reels-footer">
        <div className="reels-container reels-footer-inner">
          <span>© 2026 Yashoo Reels · Built by Yasen Ahmed</span>
          <div className="reels-footer-links">
            <a href="https://yashoo.me">yashoo.me</a>
            <a href="https://github.com/Yasen-A7med/LAB" target="_blank" rel="noopener noreferrer">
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
