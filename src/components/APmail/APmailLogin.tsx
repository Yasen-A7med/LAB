import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  Laptop,
  Lock,
  Server,
} from 'lucide-react';

interface Props {
  onBack?: () => void;
}

const APmailProtocolMark: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <rect x="2.5" y="2.5" width="27" height="27" rx="8" fill="#070D1D" stroke="url(#apSky)" strokeWidth="2.2" />
    <defs>
      <linearGradient id="apSky" x1="0" y1="0" x2="32" y2="32">
        <stop offset="0%" stopColor="#0EA5E9" />
        <stop offset="100%" stopColor="#6366F1" />
      </linearGradient>
    </defs>
    <path d="M8.5 12.5L16 17.5L23.5 12.5" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="16" cy="21.5" r="2" fill="#6366F1" />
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
    <div
      className="min-h-screen min-h-[100dvh] w-full flex flex-col lg:flex-row text-[#F8FAFC] font-sans relative overflow-hidden"
      style={{ background: 'linear-gradient(145deg, #070D1D 0%, #0F172A 52%, #0B1228 100%)' }}
    >
      {/* Ambient Sky / Indigo Glows */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 30, -15, 0], y: [0, -20, 18, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none fixed -top-28 -left-28 w-[460px] h-[460px] rounded-full blur-[120px] opacity-28"
        style={{ background: '#0EA5E9' }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -24, 16, 0], y: [0, 22, -16, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none fixed -bottom-28 -right-28 w-[480px] h-[480px] rounded-full blur-[120px] opacity-24"
        style={{ background: '#6366F1' }}
      />

      {/* Left Midnight Navy Showcase + Animated Protocol Flow */}
      <div className="lg:w-[48%] p-6 sm:p-10 lg:p-14 flex flex-col justify-between relative z-10 border-b lg:border-b-0 lg:border-r border-white/10">
        <div className="space-y-8">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-semibold text-[#CBD5E1] hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to LAB</span>
            </button>
          )}

          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <APmailProtocolMark className="w-12 h-12" />
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-white">APmail</h1>
                <p className="text-[11px] font-mono text-[#38BDF8] font-bold uppercase tracking-widest">
                  Executive IMAP / SMTP Client
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-md">
              A keyboard-first mail workspace wired straight to IMAP and SMTP over a revocable App Password. Fast, private, zero credential persistence.
            </p>
          </div>

          {/* Animated Protocol Connection Diagram */}
          <div className="max-w-md rounded-2xl bg-white/[0.04] border border-white/10 p-5 backdrop-blur-md space-y-4">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#38BDF8]">
              <span>Direct Protocol Flow</span>
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                TLS Ready
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-col items-center gap-1.5 text-center w-20">
                <div className="w-11 h-11 rounded-xl bg-[#0EA5E9]/15 border border-[#0EA5E9]/40 text-[#38BDF8] flex items-center justify-center">
                  <Laptop className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono text-[#CBD5E1]">Client</span>
              </div>

              <div className="flex-1 h-[2px] bg-white/15 relative overflow-hidden rounded-full">
                <motion.div
                  animate={{ x: ['-100%', '220%'] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent"
                />
              </div>

              <div className="flex flex-col items-center gap-1.5 text-center w-24">
                <div className="w-11 h-11 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/45 text-[#A5B4FC] flex items-center justify-center">
                  <Lock className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono text-[#CBD5E1]">App Auth</span>
              </div>

              <div className="flex-1 h-[2px] bg-white/15 relative overflow-hidden rounded-full">
                <motion.div
                  animate={{ x: ['-100%', '220%'] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'linear', delay: 1.1 }}
                  className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#818CF8] to-transparent"
                />
              </div>

              <div className="flex flex-col items-center gap-1.5 text-center w-20">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 flex items-center justify-center">
                  <Server className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono text-[#CBD5E1]">IMAP/SMTP</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex items-start gap-2.5 text-xs text-[#94A3B8]">
          <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-white">Personal IMAP/SMTP Protocol Client</strong> — Direct App Password Connection (Zero Credential Storage).
          </p>
        </div>
      </div>

      {/* Right Glassmorphic Sign-In Card */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="w-full max-w-md bg-[#0F172A]/82 backdrop-blur-2xl border border-white/15 rounded-3xl p-6 sm:p-8 shadow-[0_28px_70px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]"
        >
          <div className="mb-6 space-y-1.5">
            <span className="inline-block font-mono text-[10px] uppercase tracking-widest text-[#38BDF8] font-bold">
              Session Login
            </span>
            <h2 className="text-2xl font-bold text-white">Connect Mailbox</h2>
            <p className="text-xs text-[#94A3B8]">
              Use a revocable 16-character App Password. Credentials stay strictly in session memory.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-rose-500/15 border border-rose-400/40 text-rose-200 text-xs rounded-xl font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="apmail-email" className="block text-xs font-semibold text-[#CBD5E1]">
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
                  className="w-full pl-10 pr-3 py-3 text-sm bg-[#070D1D] border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/25 transition-all placeholder:text-[#64748B]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="apmail-pass" className="block text-xs font-semibold text-[#CBD5E1]">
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
                  className="w-full pl-10 pr-10 py-3 text-sm font-mono bg-[#070D1D] border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/25 transition-all placeholder:text-[#64748B] placeholder:font-sans"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide app password' : 'Show app password'}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#94A3B8] hover:text-[#38BDF8] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 text-white font-bold text-xs tracking-wide rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 shadow-[0_10px_28px_rgba(14,165,233,0.35)]"
              style={{ background: 'linear-gradient(90deg, #0EA5E9 0%, #6366F1 100%)' }}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Connect Mailbox</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </form>

          {/* Smooth Collapsible Guide Accordion */}
          <div className="mt-5 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => setIsGuideOpen((prev) => !prev)}
              aria-expanded={isGuideOpen}
              className="w-full flex items-center justify-between text-xs font-semibold text-[#38BDF8] hover:text-[#7DD3FC] cursor-pointer"
            >
              <span>How Gmail App Passwords Work</span>
              {isGuideOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            <AnimatePresence>
              {isGuideOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 p-3.5 rounded-xl bg-[#070D1D]/90 border border-white/10 text-xs text-[#CBD5E1] space-y-2 leading-relaxed">
                    <p className="text-[#94A3B8]">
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
                          className="text-[#38BDF8] font-semibold hover:underline inline-flex items-center gap-0.5"
                        >
                          App Passwords <ExternalLink className="w-3 h-3" />
                        </a>
                        ).
                      </li>
                      <li>Paste the 16-letter code above; revoke it anytime from your account settings.</li>
                    </ol>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
