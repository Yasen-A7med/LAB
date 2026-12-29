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
  Terminal,
  ExternalLink,
} from 'lucide-react';

interface Props {
  onBack?: () => void;
}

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
    <div className="min-h-screen min-h-[100dvh] w-full flex flex-col items-center justify-center p-4 sm:p-6 bg-[#050604] text-[#eef4df] font-sans relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.055]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #eaff82 1px, transparent 1px), linear-gradient(to bottom, #eaff82 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="w-full max-w-md relative z-10 space-y-4">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0e110c] hover:bg-[#171c13] border border-[#2d3527] hover:border-[#eaff82] text-xs font-medium text-[#cbd3be] hover:text-[#eaff82] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to LAB</span>
          </button>
        )}

        {/* Explicit Experimental Protocol Banner */}
        <div className="rounded-xl bg-[#eaff82]/8 border border-[#eaff82]/30 px-4 py-3 flex items-start gap-2.5 text-xs text-[#cbd3be]">
          <ShieldCheck className="w-4 h-4 text-[#eaff82] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-[#eaff82]">Personal IMAP/SMTP Protocol Client Experiment</strong> — Direct App Password Connection (Zero Credential Storage).
          </p>
        </div>

        <div className="bg-[#0e110c] rounded-2xl p-6 sm:p-7 shadow-2xl border border-[#2d3527]">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-12 h-12 rounded-xl bg-[#eaff82]/10 border border-[#eaff82]/35 text-[#eaff82] flex items-center justify-center mb-3">
              <Terminal className="w-6 h-6" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#eaff82] mb-1">
              YASHOO LAB // IMAP + SMTP CLIENT
            </span>
            <h1 className="text-2xl font-semibold tracking-tight text-[#eef4df]">APmail</h1>
            <p className="text-xs text-[#939c88] mt-1">
              Connect using a revocable 16-character App Password. Credentials stay strictly in session memory.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs rounded-xl">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="space-y-1.5">
              <label htmlFor="apmail-email" className="block font-mono text-[10px] uppercase tracking-wider text-[#939c88]">
                Mailbox Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#939c88]">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="apmail-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 text-sm bg-[#050604] border border-[#3f4936] rounded-xl text-[#eef4df] focus:outline-none focus:border-[#eaff82] transition-colors placeholder:text-[#66705d]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="apmail-pass" className="block font-mono text-[10px] uppercase tracking-wider text-[#939c88]">
                16-Character App Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#939c88]">
                  <Key className="w-4 h-4" />
                </div>
                <input
                  id="apmail-pass"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="xxxx xxxx xxxx xxxx"
                  value={appPassword}
                  onChange={(e) => setAppPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 text-sm font-mono bg-[#050604] border border-[#3f4936] rounded-xl text-[#eef4df] focus:outline-none focus:border-[#eaff82] transition-colors placeholder:text-[#66705d] placeholder:font-sans"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide app password' : 'Show app password'}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#939c88] hover:text-[#eaff82] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#eaff82] hover:brightness-95 active:scale-[0.985] text-[#050604] font-mono font-bold text-xs tracking-wider uppercase rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Connect Mailbox</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>

          {/* Inline Collapsible Guide Accordion */}
          <div className="mt-5 pt-4 border-t border-[#232a1e]">
            <button
              type="button"
              onClick={() => setIsGuideOpen((prev) => !prev)}
              aria-expanded={isGuideOpen}
              className="w-full flex items-center justify-between text-xs font-mono text-[#eaff82] hover:underline cursor-pointer"
            >
              <span>How Gmail App Passwords Work</span>
              {isGuideOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {isGuideOpen && (
              <div className="mt-3 p-3.5 rounded-xl bg-[#050604] border border-[#232a1e] text-xs text-[#cbd3be] space-y-2.5 leading-relaxed">
                <p className="text-[#939c88]">
                  APmail never asks for your primary account password and stores zero credentials in any database.
                </p>
                <ol className="space-y-1.5 list-decimal list-inside">
                  <li>Enable 2-Step Verification on your mail account.</li>
                  <li>
                    Generate a revocable App Password in your account security settings (
                    <a
                      href="https://myaccount.google.com/apppasswords"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#eaff82] hover:underline inline-flex items-center gap-0.5"
                    >
                      App Passwords <ExternalLink className="w-3 h-3" />
                    </a>
                    ).
                  </li>
                  <li>Paste the 16-letter code above; revoke it anytime from security settings.</li>
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
