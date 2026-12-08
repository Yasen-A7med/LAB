import React, { useEffect, useRef, useState } from 'react';
import { LAB_EXPERIMENTS, type LabProjectItem } from './projectsData';

interface LabHeroProps {
  onQuickJump: (anchorId: string) => void;
}

const renderToolGlyph = (id: string) => {
  switch (id) {
    case 'apmail':
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
          <rect x="3" y="7" width="32" height="24" rx="5" fill="#7ba3d6" />
          <path d="M5 9L19 20L33 9" stroke="#141711" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'ca':
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
          <path d="M15 7H10C7.8 7 6 8.8 6 11V27C6 29.2 7.8 31 10 31H15" stroke="#5fc98a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23 7H28C30.2 7 32 8.8 32 11V27C32 29.2 30.2 31 28 31H23" stroke="#5fc98a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
          <path d="M19 5C10.7 5 4 10.9 4 18.2C4 21.4 5.3 24.3 7.5 26.6L5 33L11.8 30.8C14 31.6 16.4 32 19 32C27.3 32 34 26.1 34 18.8C34 11.5 27.3 5 19 5Z" fill="#6fd3c0" />
          <rect x="12.5" y="16" width="4" height="4" fill="#141711" />
          <rect x="21.5" y="16" width="4" height="4" fill="#141711" />
        </svg>
      );
    case 'yd':
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
          <rect x="4" y="6" width="30" height="26" rx="7" fill="#e5484d" />
          <polygon points="15,13 26,19 15,25" fill="#141711" />
        </svg>
      );
    case 'qr':
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
          <rect x="5" y="5" width="28" height="28" rx="4" stroke="#8fd694" strokeWidth="4.5" />
          <rect x="11.5" y="11.5" width="15" height="15" rx="2" stroke="#8fd694" strokeWidth="2.5" />
          <rect x="16.5" y="16.5" width="5" height="5" fill="#8fd694" />
        </svg>
      );
    case 'proxy':
    default:
      return (
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
          <circle cx="19" cy="19" r="14" stroke="#d98cb6" strokeWidth="4" />
          <ellipse cx="19" cy="19" rx="6.5" ry="14" stroke="#d98cb6" strokeWidth="2.5" />
          <line x1="6" y1="19" x2="32" y2="19" stroke="#d98cb6" strokeWidth="2.5" />
        </svg>
      );
  }
};

export const LabHero: React.FC<LabHeroProps> = ({ onQuickJump }) => {
  const [line1Visible, setLine1Visible] = useState(false);
  const [line2Visible, setLine2Visible] = useState(false);
  const [subtitleVisible, setSubtitleVisible] = useState(false);
  const [visibleTiles, setVisibleTiles] = useState<Record<string, boolean>>({});
  const heroRef = useRef<HTMLElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timers: number[] = [];
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setLine1Visible(true);
      setLine2Visible(true);
      setSubtitleVisible(true);
      const all: Record<string, boolean> = {};
      LAB_EXPERIMENTS.forEach((item) => {
        all[item.id] = true;
      });
      setVisibleTiles(all);
      return;
    }

    timers.push(window.setTimeout(() => setLine1Visible(true), 40));
    timers.push(window.setTimeout(() => setLine2Visible(true), 130));
    timers.push(window.setTimeout(() => setSubtitleVisible(true), 280));

    const centerIndex = (LAB_EXPERIMENTS.length - 1) / 2;
    LAB_EXPERIMENTS.forEach((item, idx) => {
      const dist = Math.abs(idx - centerIndex);
      timers.push(
        window.setTimeout(() => {
          setVisibleTiles((prev) => ({ ...prev, [item.id]: true }));
        }, 320 + Math.round(dist * 55))
      );
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let ticking = false;
    const updateStrip = () => {
      ticking = false;
      const heroEl = heroRef.current;
      const stripEl = stripRef.current;
      if (!heroEl || !stripEl || window.innerWidth <= 760) return;

      const rect = heroEl.getBoundingClientRect();
      const total = heroEl.offsetHeight || 620;
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      const shift = -progress * 72;
      stripEl.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateStrip);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleTileClick = (e: React.MouseEvent<HTMLAnchorElement>, item: LabProjectItem) => {
    e.preventDefault();
    onQuickJump(item.anchorId);
  };

  return (
    <section id="top" ref={heroRef} className="hero" aria-labelledby="hero-title">
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="lab-container hero-text">
        <h1 id="hero-title" className="hero-headline">
          <span className="hero-line-wrap">
            <span className={`hero-line${line1Visible ? ' is-visible' : ''}`}>Personal Laboratory &amp;</span>
          </span>
          <span className="hero-line-wrap">
            <span className={`hero-line${line2Visible ? ' is-visible' : ''}`}>Interactive Showcase</span>
          </span>
        </h1>
        <p className={`hero-subtitle${subtitleVisible ? ' is-visible' : ''}`}>
          Yasen Ahmed&apos;s personal laboratory and repository for interactive experiments, engineering tools, and live production platforms.
        </p>
      </div>

      <div className="hero-strip-bleed">
        <div className="hero-strip" ref={stripRef} role="list" aria-label="Quick Launch Lab Tools">
          {LAB_EXPERIMENTS.map((item) => (
            <a
              key={item.id}
              href={`#${item.anchorId}`}
              role="listitem"
              onClick={(e) => handleTileClick(e, item)}
              className={`hero-tile${visibleTiles[item.id] ? ' is-visible' : ''}`}
            >
              <span className="hero-tile-glyph" aria-hidden="true">
                {renderToolGlyph(item.id)}
              </span>
              <span className="hero-tile-title">{item.shortTitle}</span>
              <span className="hero-tile-sub">{item.suite}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
