import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import type { PortfolioProject } from './dossierData';
import { ProjectIcon } from './ProjectIcon';

interface ProjectCardProps {
  project: PortfolioProject;
  slotNumber: number;
  onOpen: (project: PortfolioProject) => void;
  onHover?: () => void;
}

function getBadgeClass(badge: PortfolioProject['statusBadge']): string {
  switch (badge) {
    case 'AUTONOMOUS AI':
      return 'beacon-ai';
    case 'LIVE':
      return 'beacon-live';
    case 'ARCHIVE':
      return 'beacon-archive';
    case 'LAB TOOL':
    default:
      return 'beacon-tool';
  }
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  slotNumber,
  onOpen,
  onHover,
}) => {
  const cardRef = useRef<HTMLButtonElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!cardRef.current || !window.matchMedia('(hover: hover)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y - rect.height / 2) / rect.height) * -5.2;
    const ry = ((x - rect.width / 2) / rect.width) * 5.2;
    cardRef.current.style.setProperty('--mx', `${x}px`);
    cardRef.current.style.setProperty('--my', `${y}px`);
    cardRef.current.style.transform = `perspective(920px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = '';
  };

  const isFlagship = project.tier === 'flagship';
  const slotCode = `#${String(slotNumber).padStart(2, '0')}`;

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onOpen(project)}
      onMouseEnter={onHover}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`deck-card${isFlagship ? ' is-flagship' : ''}`}
      style={{ '--card-accent': project.accentColor } as React.CSSProperties}
      aria-label={`Inspect ${project.title} dossier`}
    >
      <div className="deck-card-spotlight" aria-hidden="true" />
      <span className="lock-bracket lock-tl" aria-hidden="true" />
      <span className="lock-bracket lock-tr" aria-hidden="true" />
      <span className="lock-bracket lock-bl" aria-hidden="true" />
      <span className="lock-bracket lock-br" aria-hidden="true" />

      <div className="deck-card-top">
        <div className="deck-meta-row">
          <span className={`deck-beacon ${getBadgeClass(project.statusBadge)}`}>
            <span className="deck-beacon-dot" aria-hidden="true" />
            {project.statusBadge}
          </span>

          <span className="deck-slot-meta">
            <span className="deck-cat-text">{project.category}</span>
            <span className="deck-slot-code">{slotCode}</span>
          </span>
        </div>

        <div className="deck-title-row">
          <div className="deck-title-group">
            <h3 className="deck-card-title">{project.title}</h3>
            {project.metaDomain ? (
              <span className="deck-domain">{project.metaDomain}</span>
            ) : null}
          </div>
          <span
            className="deck-icon-box"
            style={{ color: project.accentColor }}
            aria-hidden="true"
          >
            <ProjectIcon id={project.id} size={20} />
          </span>
        </div>

        <p className="deck-card-hook">{project.hook}</p>
      </div>

      <div className="deck-card-bottom">
        <div className="deck-tech-row">
          {project.techStack.slice(0, 3).map((tech) => (
            <span key={tech} className="deck-tech-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="deck-card-footer">
          <span className="deck-inspect-label">
            INSPECT DOSSIER
            <ArrowRight size={14} className="deck-inspect-arrow" aria-hidden="true" />
          </span>
          <kbd className="deck-enter-hint" aria-hidden="true">ENTER</kbd>
        </div>
      </div>
    </button>
  );
};
