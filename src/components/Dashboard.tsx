import React, { useCallback, useEffect, useRef, useState } from 'react';
import { LabHeader, type LandingSectionId } from './Dashboard/LabHeader';
import { LabHero } from './Dashboard/LabHero';
import { ReadyProjectsSection } from './Dashboard/ReadyProjectsSection';
import { LabProjectsSection } from './Dashboard/LabProjectsSection';
import { LabFooter } from './Dashboard/LabFooter';
import { LAB_EXPERIMENTS, MAINTENANCE_PROJECTS } from './Dashboard/projectsData';
import './Dashboard/labLanding.css';

interface DashboardProps {
  onLaunch: (id: string) => void;
  swRegistered: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ onLaunch, swRegistered: _swRegistered }) => {
  const [activeSection, setActiveSection] = useState<LandingSectionId>('ready-projects');
  const [pingedId, setPingedId] = useState<string | null>(null);
  const [revealed, setRevealed] = useState({
    ready: false,
    experiments: false,
    maintenance: false,
    footer: false,
  });

  const readyRef = useRef<HTMLElement | null>(null);
  const experimentsRef = useRef<HTMLElement | null>(null);
  const maintenanceRef = useRef<HTMLElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const pingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setRevealed({ ready: true, experiments: true, maintenance: true, footer: true });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target;
          if (target === readyRef.current) {
            setRevealed((prev) => ({ ...prev, ready: true }));
          } else if (target === experimentsRef.current) {
            setRevealed((prev) => ({ ...prev, experiments: true }));
          } else if (target === maintenanceRef.current) {
            setRevealed((prev) => ({ ...prev, maintenance: true }));
          } else if (target === footerRef.current) {
            setRevealed((prev) => ({ ...prev, footer: true }));
          }
          obs.unobserve(target);
        });
      },
      { threshold: 0.08 }
    );

    [readyRef.current, experimentsRef.current, maintenanceRef.current, footerRef.current].forEach((el) => {
      if (el) revealObserver.observe(el);
    });

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const sectionId = entry.target.id as LandingSectionId;
          if (
            sectionId === 'ready-projects' ||
            sectionId === 'lab-experiments' ||
            sectionId === 'maintenance-projects'
          ) {
            setActiveSection(sectionId);
          }
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );

    [readyRef.current, experimentsRef.current, maintenanceRef.current].forEach((el) => {
      if (el) spyObserver.observe(el);
    });

    return () => {
      revealObserver.disconnect();
      spyObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (pingTimerRef.current !== null) {
        window.clearTimeout(pingTimerRef.current);
      }
    };
  }, []);

  const handleQuickJump = useCallback((anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setActiveSection('lab-experiments');
    setRevealed((prev) => ({ ...prev, experiments: true }));
    setPingedId(anchorId);

    if (pingTimerRef.current !== null) {
      window.clearTimeout(pingTimerRef.current);
    }
    pingTimerRef.current = window.setTimeout(() => {
      setPingedId(null);
    }, 1250);
  }, []);

  return (
    <div className="lab-landing">
      <LabHeader activeSection={activeSection} onSelectSection={setActiveSection} />

      <main>
        <LabHero onQuickJump={handleQuickJump} />

        <ReadyProjectsSection sectionRef={readyRef} isVisible={revealed.ready} />

        <LabProjectsSection
          id="lab-experiments"
          headingId="experiments-heading"
          title="Lab Experiments"
          metaLabel={`${LAB_EXPERIMENTS.length} Interactive Tools`}
          projects={LAB_EXPERIMENTS}
          variant="experiments"
          sectionRef={experimentsRef}
          isVisible={revealed.experiments}
          pingedId={pingedId}
          onLaunch={onLaunch}
        />

        <LabProjectsSection
          id="maintenance-projects"
          headingId="maintenance-heading"
          title="Stopped & Under Maintenance"
          metaLabel={`${MAINTENANCE_PROJECTS.length} Projects`}
          note="Currently paused, undergoing maintenance, or receiving updates — clicking any project below still opens it normally."
          projects={MAINTENANCE_PROJECTS}
          variant="maintenance"
          sectionRef={maintenanceRef}
          isVisible={revealed.maintenance}
          pingedId={pingedId}
          onLaunch={onLaunch}
        />
      </main>

      <LabFooter footerRef={footerRef} isVisible={revealed.footer} />
    </div>
  );
};

export default Dashboard;

