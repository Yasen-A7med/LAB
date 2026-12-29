import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  History,
  Play,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { PortfolioProject } from './dossierData';
import { ProjectIcon } from './ProjectIcon';
import { ArchitectureDiagram } from './ArchitectureDiagram';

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

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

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
          transition={{ duration: 0.18 }}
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
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header */}
            <div className="dossier-topbar">
              <div className="dossier-topbar-left">
                <span className="dossier-status-tag">{project.statusBadge}</span>
                <span className="dossier-index">
                  {String(projectIndex + 1).padStart(2, '0')} / {String(totalProjects).padStart(2, '0')}
                </span>
              </div>

              <div className="dossier-topbar-actions">
                <button
                  type="button"
                  onClick={onPrev}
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
                  className="dossier-close-btn"
                  aria-label="Close project dossier (Escape)"
                  title="Close (ESC)"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="dossier-body">
              <div className="dossier-hero">
                <div
                  className="dossier-hero-icon"
                  style={{ color: project.accentColor }}
                  aria-hidden="true"
                >
                  <ProjectIcon id={project.id} size={28} />
                </div>
                <div className="dossier-hero-text">
                  <span className="dossier-category">{project.category}</span>
                  <h2 id="dossier-title" className="dossier-title">
                    {project.title}
                  </h2>
                  <p className="dossier-hook">{project.hook}</p>
                </div>
              </div>

              <div className="dossier-role-banner">
                <ShieldCheck size={16} aria-hidden="true" />
                <span>{project.roleNote}</span>
              </div>

              <section className="dossier-section">
                <h3 className="dossier-section-title">Why I Built This</h3>
                <p className="dossier-prose">{project.originStory}</p>
              </section>

              <section className="dossier-section">
                <h3 className="dossier-section-title">
                  <Cpu size={16} aria-hidden="true" />
                  System Architecture
                </h3>
                <p className="dossier-prose dossier-arch-summary">
                  {project.architectureSummary}
                </p>
                <ArchitectureDiagram
                  nodes={project.architectureNodes}
                  accentColor={project.accentColor}
                />
              </section>

              {project.evolutionTimeline && project.evolutionTimeline.length > 0 ? (
                <section className="dossier-section">
                  <h3 className="dossier-section-title">
                    <History size={16} aria-hidden="true" />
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

              <section className="dossier-section">
                <h3 className="dossier-section-title">Engineering Challenges Solved</h3>
                <ul className="dossier-challenges">
                  {project.engineeringChallenges.map((challenge) => (
                    <li key={challenge}>
                      <CheckCircle2 size={15} className="challenge-icon" aria-hidden="true" />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </section>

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
            </div>

            {/* Sticky Bottom CTA Bar */}
            <div className="dossier-footer">
              <span className="dossier-kbd-hints" aria-hidden="true">
                <kbd>←</kbd> <kbd>→</kbd> navigate · <kbd>ESC</kbd> close
              </span>

              <div className="dossier-footer-actions">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dossier-secondary-btn"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={handlePrimaryLaunch}
                  className="dossier-primary-btn"
                >
                  {project.externalUrl ? (
                    <>
                      <span>{project.ctaLabel}</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <Play size={15} aria-hidden="true" />
                      <span>{project.ctaLabel}</span>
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
