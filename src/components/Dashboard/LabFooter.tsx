import React, { useState } from 'react';
import { ArrowGlyph } from './ReadyProjectsSection';

interface LabFooterProps {
  footerRef: React.RefObject<HTMLElement | null>;
  isVisible: boolean;
}

export const LabFooter: React.FC<LabFooterProps> = ({ footerRef, isVisible }) => {
  const [copiedKey, setCopiedKey] = useState<'phone' | 'email' | null>(null);

  const handleCopy = (value: string, key: 'phone' | 'email') => {
    const triggerFeedback = () => {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1700);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(triggerFeedback).catch(triggerFeedback);
      return;
    }

    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } catch {
      // Clipboard fallback ignored when blocked
    }
    document.body.removeChild(textarea);
    triggerFeedback();
  };

  const phoneDisplay = copiedKey === 'phone' ? 'Copied to clipboard' : '+20 11 28209072';
  const emailDisplay = copiedKey === 'email' ? 'Copied to clipboard' : 'ya3777250@gmail.com';

  return (
    <footer ref={footerRef} className="site-footer" aria-labelledby="footer-heading">
      <div className="lab-container">
        <h2 id="footer-heading" className="footer-heading">
          Verified Links &amp; Click-to-Copy Contact Info
        </h2>

        <ul className="footer-list">
          {/* Phone */}
          <li className="footer-row-item">
            <div
              className={`footer-rule${isVisible ? ' is-visible' : ''}`}
              style={{ transitionDelay: isVisible ? '0ms' : '0ms' }}
            />
            <button
              type="button"
              className="footer-row"
              onClick={() => handleCopy('+201128209072', 'phone')}
              aria-label="Copy phone number +20 11 28209072"
            >
              <span className="footer-row-left">
                <span className="footer-left-top">
                  <span className="footer-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <rect x="1" y="11" width="4" height="4" fill="#050604" />
                      <rect x="6" y="6" width="4" height="4" fill="#050604" />
                      <rect x="11" y="1" width="4" height="4" fill="#050604" />
                    </svg>
                  </span>
                  <span className="footer-label">Click to Copy Phone Number</span>
                </span>
                <span className="footer-value-mobile">{phoneDisplay}</span>
              </span>
              <span className="footer-row-right">
                <span className="footer-value">{phoneDisplay}</span>
                <span className="footer-arrow-btn" aria-hidden="true">
                  <ArrowGlyph />
                </span>
              </span>
            </button>
          </li>

          {/* Email */}
          <li className="footer-row-item">
            <div
              className={`footer-rule${isVisible ? ' is-visible' : ''}`}
              style={{ transitionDelay: isVisible ? '70ms' : '0ms' }}
            />
            <button
              type="button"
              className="footer-row"
              onClick={() => handleCopy('ya3777250@gmail.com', 'email')}
              aria-label="Copy email address ya3777250@gmail.com"
            >
              <span className="footer-row-left">
                <span className="footer-left-top">
                  <span className="footer-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <polyline points="3 7 12 13 21 7" />
                    </svg>
                  </span>
                  <span className="footer-label">Click to Copy Email Address</span>
                </span>
                <span className="footer-value-mobile">{emailDisplay}</span>
              </span>
              <span className="footer-row-right">
                <span className="footer-value">{emailDisplay}</span>
                <span className="footer-arrow-btn" aria-hidden="true">
                  <ArrowGlyph />
                </span>
              </span>
            </button>
          </li>

          {/* Linktree */}
          <li className="footer-row-item">
            <div
              className={`footer-rule${isVisible ? ' is-visible' : ''}`}
              style={{ transitionDelay: isVisible ? '140ms' : '0ms' }}
            />
            <a
              href="https://linktr.ee/Yashoo"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-row"
            >
              <span className="footer-row-left">
                <span className="footer-left-top">
                  <span className="footer-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                  </span>
                  <span className="footer-label">Linktree Profile</span>
                </span>
                <span className="footer-value-mobile">linktr.ee/Yashoo</span>
              </span>
              <span className="footer-row-right">
                <span className="footer-value">linktr.ee/Yashoo</span>
                <span className="footer-arrow-btn" aria-hidden="true">
                  <ArrowGlyph />
                </span>
              </span>
            </a>
          </li>

          {/* GitHub */}
          <li className="footer-row-item">
            <div
              className={`footer-rule${isVisible ? ' is-visible' : ''}`}
              style={{ transitionDelay: isVisible ? '210ms' : '0ms' }}
            />
            <a
              href="https://github.com/Yasen-A7med/LAB"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-row"
            >
              <span className="footer-row-left">
                <span className="footer-left-top">
                  <span className="footer-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
                    </svg>
                  </span>
                  <span className="footer-label">View All Code Repositories</span>
                </span>
                <span className="footer-value-mobile">github.com/Yasen-A7med/LAB</span>
              </span>
              <span className="footer-row-right">
                <span className="footer-value">github.com/Yasen-A7med/LAB</span>
                <span className="footer-arrow-btn" aria-hidden="true">
                  <ArrowGlyph />
                </span>
              </span>
            </a>
            <div
              className={`footer-rule${isVisible ? ' is-visible' : ''}`}
              style={{ transitionDelay: isVisible ? '280ms' : '0ms' }}
            />
          </li>
        </ul>

        <p className="footer-copy">
          © 2026 Yashoo LAB. Built by Yasen Ahmed.
        </p>
      </div>
    </footer>
  );
};
