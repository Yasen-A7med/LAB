import React, { useState } from 'react';
import { useAPmail } from './APmailContext';
import {
  Mail,
  Key,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';

interface Props {
  onBack?: () => void;
}

const APmailProtocolMark: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <rect x="3" y="3" width="26" height="26" rx="7" fill="#0B1120" stroke="#38BDF8" strokeWidth="2" />
    <path d="M9 12.5L16 17.5L23 12.5" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="16" cy="21.5" r="1.8" fill="#38BDF8" />
  </svg>
);

export const APmailLogin: React.FC<Props> = ({ onBack }) => {
  const { login, isLoading } = useAPmail();
  const [email, setEmail] = useState('');
  const [appPassword, setAppPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !appPassword.trim()) {
      setError('Enter your email address and 16-character App Password.');
      return;
    }
    const res = await login(email.trim(), appPassword.trim());
    if (!res.success) {
      setError(res.error || 'IMAP/SMTP connection failed.');
    }
  };

  return (
    <div className="min-h-screen min-h-[100dvh] w-full flex flex-col lg:flex-row bg-[#F8FAFC] text-[#0F172A] font-sans">
      {/* Midnight Navy Executive Rail */}
      <div className="lg:w-[40%] bg-[#0B1120] text-[#F8FAFC] p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-20"
          style={{ background: '#38BDF8' }}
        />

        <div className="relative z-10 space-y-8">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-[#CBD5E1] hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to LAB</span>
            </button>
          )}

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <APmailProtocolMark className="w-10 h-10" />
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-white">APmail</h1>
                <p className="text-[11px] font-mono text-[#38BDF8] uppercase tracking-widest">
                  Direct IMAP / SMTP Client
                </p>
              </div>
            </div>

            <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-sm">
              A fast, keyboard-first executive mail interface connected directly over IMAP and SMTP using a revocable App Password.
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-8 pt-6 border-t border-white/10 flex items-start gap-2.5 text-xs text-[#94A3B8]">
          <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-white">Personal IMAP/SMTP Protocol Client</strong> — Direct App Password Connection (Zero Credential Storage).
          </p>
        </div>
      </div>

      {/* Crisp White / Slate Sign-In Canvas */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-[0_12px_36px_rgba(11,17,32,0.06)]">
          <div className="mb-6 space-y-1">
            <h2 className="text-xl font-bold text-[#0F172A]">Connect Mailbox</h2>
            <p className="text-xs text-[#64748B]">
              Use a revocable 16-character App Password. Credentials stay strictly in session memory.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="apmail-email" className="block text-xs font-semibold text-[#334155]">
                Mailbox Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#64748B]">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="apmail-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#38BDF8]/20 transition-all placeholder:text-[#94A3B8]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="apmail-pass" className="block text-xs font-semibold text-[#334155]">
                16-Character App Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#64748B]">
                  <Key className="w-4 h-4" />
                </div>
                <input
                  id="apmail-pass"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="xxxx xxxx xxxx xxxx"
                  value={appPassword}
                  onChange={(e) => setAppPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 text-sm font-mono bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#38BDF8]/20 transition-all placeholder:text-[#94A3B8] placeholder:font-sans"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide app password' : 'Show app password'}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#64748B] hover:text-[#0284C7] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#0B1120] hover:bg-[#1E293B] active:scale-[0.99] text-white font-semibold text-xs tracking-wide rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 shadow-sm"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin text-[#38BDF8]" />
              ) : (
                <>
                  <span>Connect Mailbox</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#38BDF8]" />
                </>
              )}
            </button>
          </form>

          {/* Inline Collapsible Guide Accordion */}
          <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setIsGuideOpen((prev) => !prev)}
              aria-expanded={isGuideOpen}
              className="w-full flex items-center justify-between text-xs font-semibold text-[#0284C7] hover:underline cursor-pointer"
            >
              <span>How Gmail App Passwords Work</span>
              {isGuideOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {isGuideOpen && (
              <div className="mt-3 p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#334155] space-y-2 leading-relaxed">
                <p className="text-[#64748B]">
                  APmail never asks for your primary account password and stores zero credentials in any database.
                </p>
                <ol className="space-y-1.5 list-decimal list-inside">
                  <li>Enable 2-Step Verification on your mail account.</li>
                  <li>
                    Create a revocable App Password in security settings (
                    <a
                      href="https://myaccount.google.com/apppasswords"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0284C7] font-semibold hover:underline inline-flex items-center gap-0.5"
                    >
                      App Passwords <ExternalLink className="w-3 h-3" />
                    </a>
                    ).
                  </li>
                  <li>Paste the 16-letter code above; revoke it anytime from your account settings.</li>
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
