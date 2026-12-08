import React from 'react';

export type LandingSectionId = 'ready-projects' | 'lab-experiments' | 'maintenance-projects';

interface LabHeaderProps {
  activeSection: LandingSectionId;
  onSelectSection: (section: LandingSectionId) => void;
}

export const LabHeader: React.FC<LabHeaderProps> = ({ activeSection, onSelectSection }) => {
  return (
    <header className="site-header">
      <div className="lab-container">
        <div className="header-inner">
          <a href="#top" className="brand" aria-label="Yashoo LAB Home">
            <span className="brand-word">Yashoo</span>
            <svg className="brand-staircase" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <rect x="0" y="10" width="4" height="4" fill="#eaff82" />
              <rect x="5" y="5" width="4" height="4" fill="#eaff82" />
              <rect x="10" y="0" width="4" height="4" fill="#eaff82" />
            </svg>
            <span className="brand-badge">LAB</span>
          </a>

          <nav className="header-nav" aria-label="Primary Sections">
            <a
              href="#ready-projects"
              onClick={() => onSelectSection('ready-projects')}
              className={`nav-link${activeSection === 'ready-projects' ? ' is-active' : ''}`}
            >
              Ready Projects
            </a>
            <a
              href="#lab-experiments"
              onClick={() => onSelectSection('lab-experiments')}
              className={`nav-link${activeSection === 'lab-experiments' ? ' is-active' : ''}`}
            >
              Lab Experiments
            </a>
            <a
              href="#maintenance-projects"
              onClick={() => onSelectSection('maintenance-projects')}
              className={`nav-link${activeSection === 'maintenance-projects' ? ' is-active' : ''}`}
            >
              Maintenance
            </a>
          </nav>

          <a
            href="https://github.com/Yasen-A7med/LAB"
            target="_blank"
            rel="noopener noreferrer"
            className="github-link"
            aria-label="Open Yashoo LAB GitHub Repository"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
            </svg>
            <span className="github-link-text">GitHub Repository</span>
          </a>
        </div>
      </div>
    </header>
  );
};
