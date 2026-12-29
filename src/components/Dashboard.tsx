import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  PORTFOLIO_PROJECTS,
  type LoadoutFilter,
  type PortfolioProject,
} from './Dashboard/dossierData';
import { LabHudHeader } from './Dashboard/LabHudHeader';
import { BuilderHero } from './Dashboard/BuilderHero';
import { ProjectCard } from './Dashboard/ProjectCard';
import { ProjectDossierModal } from './Dashboard/ProjectDossierModal';
import { LabFooter } from './Dashboard/LabFooter';
import {
  isSoundMuted,
  playCloseDossier,
  playFilterSwitch,
  playHoverTick,
  playLaunchClick,
  playOpenDossier,
  setSoundMuted,
} from './Dashboard/soundFx';
import './Dashboard/labLanding.css';

const EXPLORED_STORAGE_KEY = 'yashoo_lab_explored_v2';

interface DashboardProps {
  onLaunch: (id: string) => void;
  swRegistered: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ onLaunch, swRegistered: _swRegistered }) => {
  const [activeFilter, setActiveFilter] = useState<LoadoutFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDossierId, setActiveDossierId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(() => isSoundMuted());
  const [exploredIds, setExploredIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(EXPLORED_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  const deckRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const filterCounts = useMemo<Record<LoadoutFilter, number>>(() => {
    const counts: Record<LoadoutFilter, number> = {
      all: PORTFOLIO_PROJECTS.length,
      flagship: 0,
      lab: 0,
      'ai-auto': 0,
      'web-util': 0,
    };
    PORTFOLIO_PROJECTS.forEach((p) => {
      p.filterTags.forEach((tag) => {
        counts[tag] += 1;
      });
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PORTFOLIO_PROJECTS.filter((project) => {
      const matchesFilter = activeFilter === 'all' || project.filterTags.includes(activeFilter);
      if (!matchesFilter) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.category,
        project.hook,
        project.statusBadge,
        ...project.techStack,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeFilter, searchQuery]);

  const flagshipProjects = useMemo(
    () => filteredProjects.filter((p) => p.tier === 'flagship'),
    [filteredProjects]
  );

  const labProjects = useMemo(
    () => filteredProjects.filter((p) => p.tier === 'lab'),
    [filteredProjects]
  );

  const exploredSet = useMemo(() => new Set(exploredIds), [exploredIds]);

  const activeDossierIndex = useMemo(() => {
    if (!activeDossierId) return -1;
    return filteredProjects.findIndex((p) => p.id === activeDossierId);
  }, [activeDossierId, filteredProjects]);

  const activeDossier = activeDossierIndex >= 0 ? filteredProjects[activeDossierIndex] : null;

  const markExplored = useCallback((projectId: string) => {
    setExploredIds((prev) => {
      if (prev.includes(projectId)) return prev;
      const next = [...prev, projectId];
      try {
        window.localStorage.setItem(EXPLORED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const handleOpenDossier = useCallback(
    (project: PortfolioProject) => {
      playOpenDossier();
      setActiveDossierId(project.id);
      markExplored(project.id);
    },
    [markExplored]
  );

  const handleCloseDossier = useCallback(() => {
    playCloseDossier();
    setActiveDossierId(null);
  }, []);

  const handleCycleDossier = useCallback(
    (direction: -1 | 1) => {
      if (filteredProjects.length <= 1 || activeDossierIndex < 0) return;
      const nextIdx =
        (activeDossierIndex + direction + filteredProjects.length) % filteredProjects.length;
      const nextProject = filteredProjects[nextIdx];
      playFilterSwitch();
      setActiveDossierId(nextProject.id);
      markExplored(nextProject.id);
    },
    [activeDossierIndex, filteredProjects, markExplored]
  );

  const handleSelectFilter = useCallback((filter: LoadoutFilter) => {
    playFilterSwitch();
    setActiveFilter(filter);
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      setSoundMuted(next);
      return next;
    });
  }, []);

  const handleTriggerSearch = useCallback(() => {
    searchInputRef.current?.focus();
    searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, []);

  const handleExploreClick = useCallback(() => {
    playFilterSwitch();
    deckRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // Global keyboard shortcuts: ESC, ArrowLeft/ArrowRight inside modal, / to search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if (e.key === 'Escape' && activeDossierId) {
        e.preventDefault();
        handleCloseDossier();
        return;
      }

      if (activeDossierId && e.key === 'ArrowRight') {
        e.preventDefault();
        handleCycleDossier(1);
        return;
      }

      if (activeDossierId && e.key === 'ArrowLeft') {
        e.preventDefault();
        handleCycleDossier(-1);
        return;
      }

      if (!activeDossierId && !isTyping && e.key === '/') {
        e.preventDefault();
        handleTriggerSearch();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDossierId, handleCloseDossier, handleCycleDossier, handleTriggerSearch]);

  return (
    <div className="lab-landing">
      <LabHudHeader
        totalCount={PORTFOLIO_PROJECTS.length}
        exploredCount={exploredSet.size}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onTriggerSearch={handleTriggerSearch}
      />

      <main>
        <BuilderHero
          activeFilter={activeFilter}
          filterCounts={filterCounts}
          searchQuery={searchQuery}
          searchInputRef={searchInputRef}
          onSelectFilter={handleSelectFilter}
          onSearchChange={setSearchQuery}
          onExploreClick={handleExploreClick}
        />

        <div ref={deckRef} className="lab-container">
          {filteredProjects.length === 0 ? (
            <div className="deck-empty">
              <p>No lab systems match &ldquo;{searchQuery}&rdquo;.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
              >
                Reset Filter
              </button>
            </div>
          ) : null}

          {flagshipProjects.length > 0 ? (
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
                  TIER 01 · {flagshipProjects.length} SYSTEMS
                </span>
              </div>

              <div className="deck-grid-flagship">
                {flagshipProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    isExplored={exploredSet.has(project.id)}
                    onOpen={handleOpenDossier}
                    onHover={playHoverTick}
                  />
                ))}
              </div>
            </section>
          ) : null}

          {labProjects.length > 0 ? (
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
                  TIER 02 · {labProjects.length} TOOLS
                </span>
              </div>

              <div className="deck-grid-lab">
                {labProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    isExplored={exploredSet.has(project.id)}
                    onOpen={handleOpenDossier}
                    onHover={playHoverTick}
                  />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </main>

      <LabFooter />

      <ProjectDossierModal
        project={activeDossier}
        projectIndex={activeDossierIndex}
        totalProjects={filteredProjects.length}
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
