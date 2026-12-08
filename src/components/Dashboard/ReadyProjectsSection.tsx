import React from 'react';
import { READY_PROJECTS, type ReadyProjectItem } from './projectsData';
import { ProjectIcon } from './ProjectIcon';

interface ArrowGlyphProps {
  className?: string;
}

export const ArrowGlyph: React.FC<ArrowGlyphProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="8 7 17 7 17 16" />
  </svg>
);

interface ReadyProjectsSectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  isVisible: boolean;
}

const getDomainLabel = (url: string): string => {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
};

export const ReadyProjectsSection: React.FC<ReadyProjectsSectionProps> = ({
  sectionRef,
  isVisible,
}) => {
  return (
    <section
      id="ready-projects"
      ref={sectionRef}
      className="lab-section section-ready"
      aria-labelledby="ready-heading"
    >
      <div className="lab-container">
        <div className={`section-rule${isVisible ? ' is-visible' : ''}`} />
        <div className="section-head-row">
          <h2 id="ready-heading" className="section-heading">
            Ready &amp; Live Projects
          </h2>
          <span className="section-meta">{READY_PROJECTS.length} Live</span>
        </div>

        <div className="grid-ready">
          {READY_PROJECTS.map((project: ReadyProjectItem, index: number) => (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`tool-tile${isVisible ? ' is-visible' : ''}`}
              style={{ transitionDelay: isVisible ? `${100 + index * 55}ms` : '0ms' }}
              aria-label={`Launch ${project.title}`}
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
                  <span className="live-pill">Live</span>
                </div>

                <div className="tile-title-row">
                  <h3 className="tile-title">{project.title}</h3>
                  <span
                    className="tool-icon-badge"
                    style={{ color: project.accentColor }}
                    aria-hidden="true"
                  >
                    <ProjectIcon id={project.id} size={18} />
                  </span>
                </div>
              </div>

              <div>
                <p className="tile-desc">{project.desc}</p>
                <div className="tile-footer-row">
                  <span>{getDomainLabel(project.url)}</span>
                  <span className="tile-action-hint">Open ↗</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
