import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { playButtonHover, playLaunchClick } from './soundFx';

interface BuilderHeroProps {
  flagshipCount: number;
  labCount: number;
}

export const BuilderHero: React.FC<BuilderHeroProps> = ({
  flagshipCount,
  labCount,
}) => {
  const totalCount = flagshipCount + labCount;

  return (
    <section id="top" className="builder-hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-ambient-orb" aria-hidden="true" />

      <div className="lab-container hero-content">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="hero-copy"
          >
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              <span>YASEN AHMED · YASHOO · CAIRO, EG</span>
            </div>

            <h1 className="hero-headline">
              AI Systems Builder &amp; Operations Architect
            </h1>

            <p className="hero-bio">
              I build software for messy real-world operations, plus automated AI workflows. Right now that covers {flagshipCount} live and simulation projects and {labCount} focused engineering tools.
            </p>

            <div className="hero-actions">
              <a
                href="https://github.com/Yasen-A7med"
                target="_blank"
                rel="noopener noreferrer"
                className="arcade-link-btn is-lime"
                onMouseEnter={playButtonHover}
                onClick={playLaunchClick}
              >
                <span className="lock-bracket lock-tl" aria-hidden="true" />
                <span className="lock-bracket lock-tr" aria-hidden="true" />
                <span className="lock-bracket lock-bl" aria-hidden="true" />
                <span className="lock-bracket lock-br" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href="https://reels.yashoo.me"
                target="_blank"
                rel="noopener noreferrer"
                className="arcade-link-btn"
                onMouseEnter={playButtonHover}
                onClick={playLaunchClick}
              >
                <span className="lock-bracket lock-tl" aria-hidden="true" />
                <span className="lock-bracket lock-tr" aria-hidden="true" />
                <span className="lock-bracket lock-bl" aria-hidden="true" />
                <span className="lock-bracket lock-br" aria-hidden="true" />
                <span>Yashoo Reels</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href="https://linktr.ee/Yashoo"
                target="_blank"
                rel="noopener noreferrer"
                className="arcade-link-btn"
                onMouseEnter={playButtonHover}
                onClick={playLaunchClick}
              >
                <span className="lock-bracket lock-tl" aria-hidden="true" />
                <span className="lock-bracket lock-tr" aria-hidden="true" />
                <span className="lock-bracket lock-bl" aria-hidden="true" />
                <span className="lock-bracket lock-br" aria-hidden="true" />
                <span>Contact / Linktree</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.46, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="builder-id-card"
            aria-label="Builder identity card"
          >
            <span className="hud-corner hud-tl" aria-hidden="true" />
            <span className="hud-corner hud-tr" aria-hidden="true" />
            <span className="hud-corner hud-bl" aria-hidden="true" />
            <span className="hud-corner hud-br" aria-hidden="true" />
            <div className="id-card-scanlines" aria-hidden="true" />

            <div className="id-card-top">
              <div className="id-portrait-wrap">
                <img
                  src="/yasen-avatar.png"
                  alt="Yasen Ahmed portrait"
                  className="id-portrait"
                  width={96}
                  height={96}
                />
              </div>
              <div className="id-meta">
                <span className="id-tag">OPERATOR // LAB-01</span>
                <h2 className="id-name">Yasen Ahmed</h2>
                <p className="id-handle">@yasen.a7med · Yashoo</p>
                <div className="id-badges">
                  <span>Full-Stack</span>
                  <span>Multi-Agent AI</span>
                </div>
              </div>
            </div>

            <div className="id-stats-row">
              <div className="id-stat">
                <span className="id-stat-val">{flagshipCount}</span>
                <span className="id-stat-lbl">Flagships</span>
              </div>
              <div className="id-stat">
                <span className="id-stat-val">{labCount}</span>
                <span className="id-stat-lbl">Lab Tools</span>
              </div>
              <div className="id-stat">
                <span className="id-stat-val">{totalCount}</span>
                <span className="id-stat-lbl">Active</span>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};
