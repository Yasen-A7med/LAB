import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Cpu,
  Layers,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import { LOADOUT_FILTERS, type LoadoutFilter } from './dossierData';

interface BuilderHeroProps {
  activeFilter: LoadoutFilter;
  filterCounts: Record<LoadoutFilter, number>;
  searchQuery: string;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  onSelectFilter: (filter: LoadoutFilter) => void;
  onSearchChange: (q: string) => void;
  onExploreClick: () => void;
}

const BUILD_PILLARS = [
  {
    id: 'bottlenecks',
    icon: Wrench,
    code: '01',
    title: 'Bottleneck → System',
    desc: 'When a manual task repeats (150 certificates, crowded event doors, raw chat logs), I build a tool to eliminate it.',
  },
  {
    id: 'orchestration',
    icon: Cpu,
    code: '02',
    title: 'AI-Orchestrated Engineering',
    desc: 'Multi-agent workflows write, test, route, and monitor production pipelines with clear boundaries and cost guardrails.',
  },
  {
    id: 'shipping',
    icon: Layers,
    code: '03',
    title: 'Production-First Architecture',
    desc: 'Live deployments over slide decks — backed by real auth, RLS, event-driven hooks, and mobile-first ergonomics.',
  },
];

export const BuilderHero: React.FC<BuilderHeroProps> = ({
  activeFilter,
  filterCounts,
  searchQuery,
  searchInputRef,
  onSelectFilter,
  onSearchChange,
  onExploreClick,
}) => {
  return (
    <section id="top" className="builder-hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-ambient-orb" aria-hidden="true" />

      <div className="lab-container hero-content">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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
              I turn messy real-world operations into fast software and autonomous AI pipelines. Inside this lab: 5 live production &amp; simulation systems and 8 focused engineering tools.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                onClick={onExploreClick}
                className="hero-btn-primary"
              >
                <span>Explore Command Deck</span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </button>

              <a
                href="https://github.com/Yasen-A7med"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn-secondary"
              >
                <span>GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href="https://linktr.ee/Yashoo"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn-secondary"
              >
                <span>Contact / Linktree</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="builder-id-card"
            aria-label="Builder identity card"
          >
            <span className="hud-corner hud-tl" aria-hidden="true" />
            <span className="hud-corner hud-tr" aria-hidden="true" />
            <span className="hud-corner hud-bl" aria-hidden="true" />
            <span className="hud-corner hud-br" aria-hidden="true" />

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
                <span className="id-stat-val">5</span>
                <span className="id-stat-lbl">Flagships</span>
              </div>
              <div className="id-stat">
                <span className="id-stat-val">8</span>
                <span className="id-stat-lbl">Lab Tools</span>
              </div>
              <div className="id-stat">
                <span className="id-stat-val">16+</span>
                <span className="id-stat-lbl">AI Episodes</span>
              </div>
            </div>
          </motion.aside>
        </div>

        <div className="build-pillars-strip" aria-label="How I Build">
          {BUILD_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.id} className="pillar-card">
                <div className="pillar-top">
                  <span className="pillar-icon" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <span className="pillar-code">{pillar.code}</span>
                </div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="loadout-bar" role="region" aria-label="Filter and search lab systems">
          <div className="loadout-tabs" role="tablist" aria-label="Project categories">
            {LOADOUT_FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectFilter(filter.id)}
                  className={`loadout-tab${active ? ' is-active' : ''}`}
                >
                  {active ? (
                    <motion.span
                      layoutId="loadoutActivePill"
                      className="loadout-tab-bg"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    />
                  ) : null}
                  <span className="loadout-tab-text">
                    {filter.label}
                    <span className="loadout-tab-count">{filterCounts[filter.id]}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="loadout-search-wrap">
            <Search size={16} className="loadout-search-icon" aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filter by name, stack, or topic..."
              className="loadout-search-input"
              aria-label="Filter projects by name, tech stack, or topic"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="loadout-search-clear"
                aria-label="Clear search filter"
              >
                <X size={15} />
              </button>
            ) : (
              <kbd className="loadout-search-kbd" aria-hidden="true">/</kbd>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
