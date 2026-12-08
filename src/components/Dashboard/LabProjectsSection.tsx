import React from 'react';
import { ArrowGlyph } from './ReadyProjectsSection';
import { type LabProjectItem } from './projectsData';

interface LabProjectsSectionProps {
  id: 'lab-experiments' | 'maintenance-projects';
  headingId: string;
  title: string;
  metaLabel: string;
  note?: string;
  projects: LabProjectItem[];
  variant: 'experiments' | 'maintenance';
  sectionRef: React.RefObject<HTMLElement | null>;
  isVisible: boolean;
  pingedId: string | null;
  onLaunch: (id: string) => void;
}

export const LabProjectsSection: React.FC<LabProjectsSectionProps> = ({
  id,
  headingId,
  title,
  metaLabel,
  note,
  projects,
  variant,
  sectionRef,
  isVisible,
  pingedId,
  onLaunch,
}) => {
  const isMaintenance = variant === 'maintenance';
  const sectionClass = isMaintenance ? 'section-maintenance' : 'section-experiments';
  const gridClass = isMaintenance ? 'grid-maintenance' : 'grid-experiments';

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`lab-section ${sectionClass}`}
      aria-labelledby={headingId}
    >
      <div className="lab-container">
        <div className={`section-rule${isVisible ? ' is-visible' : ''}`} />
        <div className="section-head-row">
          <h2 id={headingId} className="section-heading">
            {title}
          </h2>
          <span className="section-meta">{metaLabel}</span>
        </div>
        {note ? <p className="section-note">{note}</p> : null}

        <div className={gridClass}>
          {projects.map((project, index) => {
            const isPinged = pingedId === project.anchorId;
            return (
              <button
                key={project.id}
                id={project.anchorId}
                type="button"
                onClick={() => onLaunch(project.id)}
                className={`tool-tile${isVisible ? ' is-visible' : ''}${isPinged ? ' is-pinged' : ''}`}
                style={{ transitionDelay: isVisible ? `${90 + index * 40}ms` : '0ms' }}
                aria-label={`Open ${project.shortTitle}`}
              >
                <div className="tile-top">
                  <div className="tile-meta-row">
                    <span className="suite-label">
                      <span
                        className="suite-dot"
                        style={{ backgroundColor: project.accentColor }}
                        aria-hidden="true"
                      />
                      {project.suite}
                    </span>
                    {isMaintenance && project.statusNote ? (
                      <span className="status-pill">{project.statusNote}</span>
                    ) : null}
                  </div>

                  <div className="tile-title-row">
                    <h3 className="tile-title">{project.title}</h3>
                    <span className="arrow-btn" aria-hidden="true">
                      <ArrowGlyph />
                    </span>
                  </div>
                </div>

                <div>
                  <p className="tile-desc">{project.desc}</p>
                  <div className="tile-footer-row">
                    <span>{project.shortTitle}</span>
                    <span className="tile-action-hint">
                      {isMaintenance ? 'Open Anyway ↗' : 'Launch Tool ↗'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
