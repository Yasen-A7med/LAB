import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ArchitectureNode } from './dossierData';
import { playButtonHover, playNodeSelect } from './soundFx';

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  accentColor: string;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  nodes,
  accentColor,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    setSelectedIndex(0);
  }, [nodes]);

  if (nodes.length === 0) return null;

  const safeIndex = Math.min(selectedIndex, nodes.length - 1);
  const activeNode = nodes[safeIndex];

  const handleSelect = (idx: number) => {
    setSelectedIndex(idx);
    playNodeSelect();
  };

  const handleStep = (dir: -1 | 1) => {
    const next = (safeIndex + dir + nodes.length) % nodes.length;
    setSelectedIndex(next);
    playNodeSelect();
  };

  return (
    <div
      className="arch-diagram"
      role="region"
      aria-label="Interactive System Architecture Inspector"
      style={{ '--node-accent': accentColor } as React.CSSProperties}
    >
      <div className="arch-nodes-row">
        {nodes.map((node, idx) => {
          const isSelected = idx === safeIndex;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                className={`arch-node-btn${isSelected ? ' is-selected' : ''}`}
                aria-pressed={isSelected}
                onClick={() => handleSelect(idx)}
                onMouseEnter={playButtonHover}
              >
                <span className="lock-bracket lock-tl" aria-hidden="true" />
                <span className="lock-bracket lock-tr" aria-hidden="true" />
                <span className="lock-bracket lock-bl" aria-hidden="true" />
                <span className="lock-bracket lock-br" aria-hidden="true" />
                <span className="arch-node-head">
                  {node.tag ? <span className="arch-node-tag">{node.tag}</span> : <span />}
                  <span className="arch-node-idx">{String(idx + 1).padStart(2, '0')}</span>
                </span>
                <span className="arch-node-label">{node.label}</span>
                <span className="arch-node-sub">{node.sublabel}</span>
              </button>

              {idx < nodes.length - 1 ? (
                <div className="arch-connector" aria-hidden="true">
                  <svg
                    className="arch-arrow-h"
                    width="22"
                    height="16"
                    viewBox="0 0 24 16"
                    fill="none"
                  >
                    <line
                      x1="1"
                      y1="8"
                      x2="18"
                      y2="8"
                      stroke={accentColor}
                      strokeWidth="1.5"
                      strokeDasharray="3 2"
                    />
                    <polyline
                      points="14,3 20,8 14,13"
                      stroke={accentColor}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <svg
                    className="arch-arrow-v"
                    width="16"
                    height="18"
                    viewBox="0 0 16 20"
                    fill="none"
                  >
                    <line
                      x1="8"
                      y1="1"
                      x2="8"
                      y2="15"
                      stroke={accentColor}
                      strokeWidth="1.5"
                      strokeDasharray="3 2"
                    />
                    <polyline
                      points="3,11 8,17 13,11"
                      stroke={accentColor}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              ) : null}
            </React.Fragment>
          );
        })}
      </div>

      <div className="arch-readout" aria-live="polite">
        <div className="arch-readout-top">
          <div className="arch-readout-meta">
            <span className="arch-readout-code">
              NODE {String(safeIndex + 1).padStart(2, '0')} / {String(nodes.length).padStart(2, '0')}
            </span>
            {activeNode.tag ? (
              <span className="arch-readout-tag">{activeNode.tag}</span>
            ) : null}
          </div>

          {nodes.length > 1 ? (
            <div className="arch-readout-nav">
              <button
                type="button"
                className="arch-step-btn"
                onClick={() => handleStep(-1)}
                onMouseEnter={playButtonHover}
                aria-label="Previous architecture node"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                className="arch-step-btn"
                onClick={() => handleStep(1)}
                onMouseEnter={playButtonHover}
                aria-label="Next architecture node"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          ) : null}
        </div>

        <div className="arch-readout-title">
          <strong>{activeNode.label}</strong>
          <span className="arch-readout-sub">{activeNode.sublabel}</span>
        </div>
        <p className="arch-readout-detail">{activeNode.detail || activeNode.sublabel}</p>
      </div>
    </div>
  );
};
