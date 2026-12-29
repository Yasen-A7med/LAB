import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from './Dashboard/dossierData';
import { LabHudHeader } from './Dashboard/LabHudHeader';
import { BuilderHero } from './Dashboard/BuilderHero';
import { ProjectCard } from './Dashboard/ProjectCard';
import { ProjectDossierModal } from './Dashboard/ProjectDossierModal';
import { LabFooter } from './Dashboard/LabFooter';
import {
  isSoundMuted,
  playCloseDossier,
  playHoverTick,
  playLaunchClick,
  playModalStep,
  playOpenDossier,
  playToggleSound,
  setSoundMuted,
} from './Dashboard/soundFx';
import './Dashboard/labLanding.css';

interface DashboardProps {
  onLaunch: (id: string) => void;
  swRegistered: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ onLaunch, swRegistered: _swRegistered }) => {
  const [activeDossierId, setActiveDossierId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(() => isSoundMuted());
  const rootRef = useRef<HTMLDivElement | null>(null);

  const flagshipProjects = useMemo(
    () => PORTFOLIO_PROJECTS.filter((p) => p.tier === 'flagship'),
    []
  );

  const labProjects = useMemo(
    () => PORTFOLIO_PROJECTS.filter((p) => p.tier === 'lab'),
    []
  );

  const activeDossierIndex = useMemo(() => {
    if (!activeDossierId) return -1;
    return PORTFOLIO_PROJECTS.findIndex((p) => p.id === activeDossierId);
  }, [activeDossierId]);

  const activeDossier = activeDossierIndex >= 0 ? PORTFOLIO_PROJECTS[activeDossierIndex] : null;

  const handleOpenDossier = useCallback((project: PortfolioProject) => {
    playOpenDossier();
    setActiveDossierId(project.id);
  }, []);

  const handleCloseDossier = useCallback(() => {
    playCloseDossier();
    setActiveDossierId(null);
  }, []);

  const handleCycleDossier = useCallback(
    (direction: -1 | 1) => {
      if (PORTFOLIO_PROJECTS.length <= 1 || activeDossierIndex < 0) return;
      const nextIdx =
        (activeDossierIndex + direction + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length;
      playModalStep();
      setActiveDossierId(PORTFOLIO_PROJECTS[nextIdx].id);
    },
    [activeDossierIndex]
  );

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      setSoundMuted(next);
      playToggleSound(!next);
      return next;
    });
  }, []);

  // Mouse-reactive cyber grid illumination (compositor-friendly, desktop hover only)
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let pendingX = -999;
    let pendingY = -999;

    const flush = () => {
      rafId = 0;
      el.style.setProperty('--gx', `${pendingX}px`);
      el.style.setProperty('--gy', `${pendingY}px`);
    };

    const onPointerMove = (e: PointerEvent) => {
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Modal keyboard navigation: ESC, ArrowLeft, ArrowRight
  useEffect(() => {
    if (!activeDossierId) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleCloseDossier();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleCycleDossier(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleCycleDossier(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDossierId, handleCloseDossier, handleCycleDossier]);

  return (
    <div ref={rootRef} className="lab-landing">
      <div className="deck-cursor-glow" aria-hidden="true" />
      <div className="lab-scanlines" aria-hidden="true" />

      <LabHudHeader
        totalCount={PORTFOLIO_PROJECTS.length}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      <main className="lab-main">
        <BuilderHero
          flagshipCount={flagshipProjects.length}
          labCount={labProjects.length}
        />

        <div className="lab-container">
          <section id="production-systems" className="deck-section" aria-labelledby="tier1-heading">
            <div className="deck-section-head">
              <div>
                <h2 id="tier1-heading" className="deck-section-title">
                  Production &amp; AI Systems
                </h2>
                <p className="deck-section-sub">
                  Flagship live platforms, autonomous multi-agent pipelines, and interactive 3D simulation work.
                </p>
              </div>
              <span className="deck-section-meta">
                TIER 01 // {flagshipProjects.length} SYSTEMS
              </span>
            </div>

            <div className="deck-grid-flagship">
              {flagshipProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  slotNumber={idx + 1}
                  onOpen={handleOpenDossier}
                  onHover={playHoverTick}
                />
              ))}
            </div>
          </section>

          <section id="lab-utilities" className="deck-section" aria-labelledby="tier2-heading">
            <div className="deck-section-head">
              <div>
                <h2 id="tier2-heading" className="deck-section-title">
                  Lab Utilities &amp; Prototypes
                </h2>
                <p className="deck-section-sub">
                  Browser-native tools, networking studies, archives, and automation experiments.
                </p>
              </div>
              <span className="deck-section-meta">
                TIER 02 // {labProjects.length} TOOLS
              </span>
            </div>

            <div className="deck-grid-lab">
              {labProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  slotNumber={flagshipProjects.length + idx + 1}
                  onOpen={handleOpenDossier}
                  onHover={playHoverTick}
                />
              ))}
            </div>
          </section>
        </div>
      </main>

      <LabFooter />

      <ProjectDossierModal
        project={activeDossier}
        projectIndex={activeDossierIndex}
        totalProjects={PORTFOLIO_PROJECTS.length}
        onClose={handleCloseDossier}
        onPrev={() => handleCycleDossier(-1)}
        onNext={() => handleCycleDossier(1)}
        onLaunchInternal={onLaunch}
        onLaunchSound={playLaunchClick}
      />
    </div>
  );
};

export default Dashboard;
