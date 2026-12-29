import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { playButtonHover, playLaunchClick } from './soundFx';

interface LabHudHeaderProps {
  totalCount: number;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const LabHudHeader: React.FC<LabHudHeaderProps> = ({
  totalCount,
  isMuted,
  onToggleMute,
}) => {
  return (
    <header className="hud-header">
      <div className="lab-container hud-inner">
        <div className="hud-left">
          <a
            href="#top"
            className="brand"
            aria-label="Yashoo LAB Home"
            onMouseEnter={playButtonHover}
          >
            <span className="brand-word">Yashoo</span>
            <svg className="brand-staircase" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <rect x="0" y="10" width="4" height="4" fill="#eaff82" />
              <rect x="5" y="5" width="4" height="4" fill="#eaff82" />
              <rect x="10" y="0" width="4" height="4" fill="#eaff82" />
            </svg>
            <span className="brand-badge">LAB</span>
          </a>

          <div className="hud-status-pill" aria-label={`Lab online with ${totalCount} systems`}>
            <span className="hud-pulse-dot" aria-hidden="true" />
            <span className="hud-status-text">LAB ONLINE</span>
            <span className="hud-status-divider" aria-hidden="true">//</span>
            <span className="hud-status-count">{totalCount} SYS</span>
          </div>
        </div>

        <div className="hud-right">
          <button
            type="button"
            onClick={onToggleMute}
            onMouseEnter={playButtonHover}
            className={`hud-sfx-btn${isMuted ? ' is-muted' : ' is-on'}`}
            aria-label={isMuted ? 'Enable interface sound effects' : 'Mute interface sound effects'}
            aria-pressed={!isMuted}
            title={isMuted ? 'SFX OFF — Click to enable' : 'SFX ON — Click to mute'}
          >
            <span className="hud-sfx-led" aria-hidden="true" />
            {isMuted ? (
              <VolumeX size={15} aria-hidden="true" />
            ) : (
              <Volume2 size={15} aria-hidden="true" />
            )}
            <span className="hud-sfx-label">{isMuted ? 'SFX OFF' : 'SFX ON'}</span>
          </button>

          <a
            href="https://github.com/Yasen-A7med/LAB"
            target="_blank"
            rel="noopener noreferrer"
            className="hud-github-link"
            aria-label="Open Yashoo LAB GitHub Repository"
            onMouseEnter={playButtonHover}
            onClick={playLaunchClick}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
            </svg>
            <span className="hud-github-text">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
};
