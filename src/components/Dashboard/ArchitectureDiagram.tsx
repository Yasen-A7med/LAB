import React from 'react';
import type { ArchitectureNode } from './dossierData';

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  accentColor: string;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  nodes,
  accentColor,
}) => {
  if (nodes.length === 0) return null;

  return (
    <div className="arch-diagram" role="region" aria-label="System Architecture Flow">
      <div className="arch-nodes-row">
        {nodes.map((node, idx) => (
          <React.Fragment key={node.id}>
            <div
              className="arch-node"
              style={{ '--node-accent': accentColor } as React.CSSProperties}
            >
              {node.tag ? <span className="arch-node-tag">{node.tag}</span> : null}
              <span className="arch-node-label">{node.label}</span>
              <span className="arch-node-sub">{node.sublabel}</span>
            </div>

            {idx < nodes.length - 1 ? (
              <div className="arch-connector" aria-hidden="true">
                <svg
                  className="arch-arrow-h"
                  width="24"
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
                  height="20"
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
        ))}
      </div>
    </div>
  );
};
