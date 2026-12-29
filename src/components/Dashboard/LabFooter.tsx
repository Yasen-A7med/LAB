import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { playButtonHover, playLaunchClick } from './soundFx';

interface LabFooterProps {
  footerRef?: React.RefObject<HTMLElement | null>;
}

export const LabFooter: React.FC<LabFooterProps> = ({ footerRef }) => {
  const [copiedKey, setCopiedKey] = useState<'phone' | 'email' | null>(null);

  const handleCopy = (value: string, key: 'phone' | 'email') => {
    playLaunchClick();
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

  const phoneDisplay = copiedKey === 'phone' ? 'Copied' : '+20 11 28209072';
  const emailDisplay = copiedKey === 'email' ? 'Copied' : 'ya3777250@gmail.com';

  return (
    <footer ref={footerRef} className="site-footer" aria-labelledby="footer-heading">
      <div className="lab-container">
        <div className="footer-top-row">
          <h2 id="footer-heading" className="footer-heading">
            Contact &amp; Verified Channels
          </h2>
          <span className="footer-note">Click phone or email to copy</span>
        </div>

        <ul className="footer-list">
          <li className="footer-row-item">
            <button
              type="button"
              className="footer-row"
              onMouseEnter={playButtonHover}
              onClick={() => handleCopy('+201128209072', 'phone')}
              aria-label="Copy phone number +20 11 28209072"
            >
              <span className="footer-label">Phone</span>
              <span className="footer-row-right">
                <span className="footer-value">
                  {copiedKey === 'phone' ? (
                    <span className="footer-copied">
                      <Check size={14} aria-hidden="true" />
                      {phoneDisplay}
                    </span>
                  ) : (
                    phoneDisplay
                  )}
                </span>
                <span className="footer-arrow-btn" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </span>
            </button>
          </li>

          <li className="footer-row-item">
            <button
              type="button"
              className="footer-row"
              onMouseEnter={playButtonHover}
              onClick={() => handleCopy('ya3777250@gmail.com', 'email')}
              aria-label="Copy email address ya3777250@gmail.com"
            >
              <span className="footer-label">Email</span>
              <span className="footer-row-right">
                <span className="footer-value">
                  {copiedKey === 'email' ? (
                    <span className="footer-copied">
                      <Check size={14} aria-hidden="true" />
                      {emailDisplay}
                    </span>
                  ) : (
                    emailDisplay
                  )}
                </span>
                <span className="footer-arrow-btn" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </span>
            </button>
          </li>

          <li className="footer-row-item">
            <a
              href="https://linktr.ee/Yashoo"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-row"
              onMouseEnter={playButtonHover}
              onClick={playLaunchClick}
            >
              <span className="footer-label">Linktree</span>
              <span className="footer-row-right">
                <span className="footer-value">linktr.ee/Yashoo</span>
                <span className="footer-arrow-btn" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </span>
            </a>
          </li>

          <li className="footer-row-item">
            <a
              href="https://github.com/Yasen-A7med/LAB"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-row"
              onMouseEnter={playButtonHover}
              onClick={playLaunchClick}
            >
              <span className="footer-label">GitHub</span>
              <span className="footer-row-right">
                <span className="footer-value">github.com/Yasen-A7med/LAB</span>
                <span className="footer-arrow-btn" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </span>
            </a>
          </li>
        </ul>

        <p className="footer-copy">© 2026 Yashoo LAB · Yasen Ahmed</p>
      </div>
    </footer>
  );
};
