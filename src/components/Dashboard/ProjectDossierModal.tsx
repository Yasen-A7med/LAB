import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  History,
  Layers,
  Play,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';
import type { PortfolioProject } from './dossierData';
import { ProjectIcon } from './ProjectIcon';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { playButtonHover, playTabSwitch } from './soundFx';

type DossierTab = 'overview' | 'architecture' | 'challenges' | 'stack';

const DOSSIER_TABS: { id: DossierTab; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: 'overview', label: 'Overview', icon: Terminal },
  { id: 'architecture', label: 'Architecture', icon: Cpu },
  { id: 'challenges', label: 'Challenges', icon: ShieldAlert },
  { id: 'stack', label: 'Tech Stack', icon: Layers },
];

interface ProjectDossierModalProps {
  project: PortfolioProject | null;
  projectIndex: number;
  totalProjects: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onLaunchInternal: (routeId: string) => void;
  onLaunchSound: () => void;
}

export const ProjectDossierModal: React.FC<ProjectDossierModalProps> = ({
  project,
  projectIndex,
  totalProjects,
  onClose,
  onPrev,
  onNext,
  onLaunchInternal,
  onLaunchSound,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [activeTab, setActiveTab] = useState<DossierTab>('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

  const handleTabSelect = (tab: DossierTab) => {
    if (tab === activeTab) return;
    setActiveTab(tab);
    playTabSwitch();
  };

  const handlePrimaryLaunch = () => {
    if (!project) return;
    onLaunchSound();
    if (project.externalUrl) {
      window.open(project.externalUrl, '_blank', 'noopener,noreferrer');
    } else if (project.routeId) {
      onClose();
      onLaunchInternal(project.routeId);
    }
  };

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="dossier-backdrop"
          className="dossier-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dossier-title"
            className="dossier-modal"
            style={{ '--dossier-accent': project.accentColor } as React.CSSProperties}
            initial={{ opacity: 0, y: 20, scale: 0.965 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="hud-corner hud-tl" aria-hidden="true" />
            <span className="hud-corner hud-tr" aria-hidden="true" />
            <span className="hud-corner hud-bl" aria-hidden="true" />
            <span className="hud-corner hud-br" aria-hidden="true" />

            {/* Sticky Modal Header */}
            <div className="dossier-topbar">
              <div className="dossier-topbar-left">
                <span className="dossier-status-tag">{project.statusBadge}</span>
                <span className="dossier-index">
                  MISSION {String(projectIndex + 1).padStart(2, '0')} / {String(totalProjects).padStart(2, '0')}
                </span>
              </div>

              <div className="dossier-topbar-actions">
                <button
                  type="button"
                  onClick={onPrev}
                  onMouseEnter={playButtonHover}
                  className="dossier-nav-btn"
                  aria-label="Previous project (Left arrow)"
                  title="Previous (←)"
                  disabled={totalProjects <= 1}
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  onMouseEnter={playButtonHover}
                  className="dossier-nav-btn"
                  aria-label="Next project (Right arrow)"
                  title="Next (→)"
                  disabled={totalProjects <= 1}
                >
                  <ArrowRight size={16} />
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  onMouseEnter={playButtonHover}
                  className="dossier-close-btn"
                  aria-label="Close project dossier (Escape)"
                  title="Close (ESC)"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Compact Hero + Tab Bar */}
            <div className="dossier-head-block">
              <div className="dossier-hero">
                <div
                  className="dossier-hero-icon"
                  style={{ color: project.accentColor }}
                  aria-hidden="true"
                >
                  <ProjectIcon id={project.id} size={26} />
                </div>
                <div className="dossier-hero-text">
                  <span className="dossier-category">{project.category}</span>
                  <h2 id="dossier-title" className="dossier-title">
                    {project.title}
                  </h2>
                  <p className="dossier-hook">{project.hook}</p>
                </div>
              </div>

              <div className="dossier-tabs" role="tablist" aria-label="Project dossier sections">
                {DOSSIER_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleTabSelect(tab.id)}
                      onMouseEnter={playButtonHover}
                      className={`dossier-tab${isActive ? ' is-active' : ''}`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="dossierTabPill"
                          className="dossier-tab-bg"
                          transition={{ type: 'spring', stiffness: 480, damping: 36 }}
                        />
                      ) : null}
                      <span className="dossier-tab-inner">
                        <Icon size={14} />
                        <span>{tab.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Tab Content */}
            <div className="dossier-body">
              <AnimatePresence mode="wait">
                {activeTab === 'overview' ? (
                  <motion.div
                    key="tab-overview"
                    role="tabpanel"
                    className="dossier-panel"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                  >
                    <div className="dossier-role-banner">
                      <ShieldCheck size={16} aria-hidden="true" />
                      <span>{project.roleNote}</span>
                    </div>

                    <section className="dossier-section">
                      <h3 className="dossier-section-title">Origin Story</h3>
                      <p className="dossier-prose">{project.originStory}</p>
                    </section>

                    {project.evolutionTimeline && project.evolutionTimeline.length > 0 ? (
                      <section className="dossier-section">
                        <h3 className="dossier-section-title">
                          <History size={15} aria-hidden="true" />
                          Evolution Timeline
                        </h3>
                        <div className="dossier-timeline">
                          {project.evolutionTimeline.map((item) => (
                            <div key={item.version} className={`timeline-item is-${item.status}`}>
                              <span className="timeline-version">{item.version}</span>
                              <div className="timeline-content">
                                <div className="timeline-head">
                                  <strong>{item.title}</strong>
                                  <span className="timeline-pill">{item.status}</span>
                                </div>
                                <p>{item.summary}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    ) : null}
                  </motion.div>
                ) : null}

                {activeTab === 'architecture' ? (
                  <motion.div
                    key="tab-arch"
                    role="tabpanel"
                    className="dossier-panel"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                  >
                    <section className="dossier-section">
                      <h3 className="dossier-section-title">
                        <Cpu size={15} aria-hidden="true" />
                        Interactive System Flow
                      </h3>
                      <p className="dossier-prose dossier-arch-summary">
                        {project.architectureSummary}
                      </p>
                      <ArchitectureDiagram
                        nodes={project.architectureNodes}
                        accentColor={project.accentColor}
                      />
                    </section>
                  </motion.div>
                ) : null}

                {activeTab === 'challenges' ? (
                  <motion.div
                    key="tab-challenges"
                    role="tabpanel"
                    className="dossier-panel"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                  >
                    <section className="dossier-section">
                      <h3 className="dossier-section-title">Engineering Challenges Solved</h3>
                      <ol className="dossier-challenges">
                        {project.engineeringChallenges.map((challenge, i) => (
                          <li key={challenge}>
                            <span className="dossier-challenge-num">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span>{challenge}</span>
                          </li>
                        ))}
                      </ol>
                    </section>
                  </motion.div>
                ) : null}

                {activeTab === 'stack' ? (
                  <motion.div
                    key="tab-stack"
                    role="tabpanel"
                    className="dossier-panel"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                  >
                    <section className="dossier-section">
                      <h3 className="dossier-section-title">Stack &amp; Infrastructure</h3>
                      <div className="dossier-stack-row">
                        {project.techStack.map((tech) => (
                          <span key={tech} className="dossier-stack-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </section>

                    <div className="dossier-meta-grid">
                      <div className="dossier-meta-cell">
                        <span className="dossier-meta-lbl">Tier</span>
                        <span className="dossier-meta-val">
                          {project.tier === 'flagship' ? 'Production & AI' : 'Lab Utility'}
                        </span>
                      </div>
                      <div className="dossier-meta-cell">
                        <span className="dossier-meta-lbl">Status</span>
                        <span className="dossier-meta-val">{project.statusBadge}</span>
                      </div>
                      <div className="dossier-meta-cell">
                        <span className="dossier-meta-lbl">Deployment</span>
                        <span className="dossier-meta-val">
                          {project.externalUrl ? 'External Live App' : 'In-Repo LAB Route'}
                        </span>
                      </div>
                      <div className="dossier-meta-cell">
                        <span className="dossier-meta-lbl">Endpoint</span>
                        <span className="dossier-meta-val">
                          {project.metaDomain ?? `yashoo.me/${project.routeId ?? project.id}`}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Sticky Bottom CTA Bar */}
            <div className="dossier-footer">
              <span className="dossier-kbd-hints" aria-hidden="true">
                <kbd>←</kbd> <kbd>→</kbd> cycle · <kbd>ESC</kbd> close
              </span>

              <div className="dossier-footer-actions">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dossier-secondary-btn"
                    onMouseEnter={playButtonHover}
                    onClick={onLaunchSound}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={handlePrimaryLaunch}
                  onMouseEnter={playButtonHover}
                  className="dossier-primary-btn"
                >
                  {project.externalUrl ? (
                    <>
                      <span>{project.ctaLabel.toUpperCase()}</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <Play size={15} aria-hidden="true" />
                      <span>{project.ctaLabel.toUpperCase()}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
