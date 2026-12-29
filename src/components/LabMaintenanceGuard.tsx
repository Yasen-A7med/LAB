import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Mail,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

/**
 * ===========================================================================================
 * MANDATORY SYSTEM SECURITY & MAINTENANCE GUARD (YASHOO LAB CONSTITUTION)
 * ===========================================================================================
 * DO NOT REMOVE, BYPASS, OR ALTER THIS GUARD UNLESS THE USER EXPLICITLY SAYS:
 * "REMOVE THE LOCK" OR "DISABLE MAINTENANCE MODE".
 * Transient hidden `admin` keyword unlock stays 100% locked by default on every page load.
 * ===========================================================================================
 */

interface LabMaintenanceGuardProps {
  onBack: () => void;
  children: React.ReactNode;
}

export const LabMaintenanceGuard: React.FC<LabMaintenanceGuardProps> = ({ onBack, children }) => {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [showLegacyForm, setShowLegacyForm] = useState<boolean>(false);
  const [subscriberInput, setSubscriberInput] = useState('');
  const [submittingSubscriber, setSubmittingSubscriber] = useState(false);
  const [subscribeStatus, setSubscribeStatus] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    sessionStorage.removeItem('lab_system_admin_unlocked');
    localStorage.removeItem('lab_system_admin_unlocked');
    sessionStorage.removeItem('yashoo_es_admin_unlocked');
    localStorage.removeItem('yashoo_es_admin_unlocked');
  }, []);

  const handleMaintenanceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const val = subscriberInput.trim();
    if (!val) return;

    if (val.toLowerCase() === 'admin') {
      setIsUnlocked(true);
      setSubscriberInput('');
      return;
    }

    setSubmittingSubscriber(true);
    setSubscribeStatus(null);
    try {
      const { error } = await supabase
        .from('maintenance_subscribers')
        .insert({
          project_id: 'yashoo-lab-system',
          email: val.toLowerCase(),
        });

      if (!error) {
        setSubscribeStatus({
          success: true,
          message: 'Saved. We will notify you about future Eventology updates.',
        });
        setSubscriberInput('');
      } else {
        setSubscribeStatus({
          success: false,
          message: 'Could not save email right now. Please try again.',
        });
      }
    } catch {
      setSubscribeStatus({
        success: false,
        message: 'Network error. Please try again.',
      });
    } finally {
      setSubmittingSubscriber(false);
    }
  };

  if (isUnlocked) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#090517] text-[#F5F3FF] flex flex-col items-center justify-center p-4 sm:p-6 font-sans relative overflow-hidden">
      {/* Animated Concert-Hall Stage Spotlight Beams */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: [-6, 4, -6], opacity: [0.32, 0.48, 0.32] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-40 left-1/4 w-[380px] h-[720px] blur-[80px] origin-top"
        style={{ background: 'linear-gradient(180deg, rgba(124,58,237,0.55) 0%, transparent 78%)' }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ rotate: [8, -3, 8], opacity: [0.24, 0.38, 0.24] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 right-1/4 w-[320px] h-[660px] blur-[85px] origin-top"
        style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.48) 0%, transparent 75%)' }}
      />

      <div className="absolute top-6 left-6 z-20">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-[#DDD6FE] hover:text-white transition-colors text-xs font-semibold cursor-pointer backdrop-blur-md"
        >
          <ArrowLeft size={14} />
          <span>Back to LAB</span>
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="w-full max-w-xl bg-[#130C29]/88 backdrop-blur-2xl border border-[#7C3AED]/45 rounded-3xl p-7 sm:p-10 shadow-[0_30px_90px_rgba(124,58,237,0.28)] relative z-10 flex flex-col items-center text-center"
      >
        {/* Stage Emblem */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#F59E0B] flex items-center justify-center text-white mb-5 shadow-[0_0_40px_rgba(124,58,237,0.5)]"
        >
          <Sparkles size={30} />
        </motion.div>

        {/* Interactive Visual Evolution Bridge Track */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 mb-5">
          <span className="font-mono text-[11px] font-bold text-[#94A3B8] line-through">
            v1.0 Yashoo ES
          </span>
          <motion.span
            animate={{ x: [0, 3, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[#F59E0B]"
          >
            <ArrowRight size={14} />
          </motion.span>
          <span className="font-mono text-[11px] font-bold text-[#FBBF24] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            v2.0 Eventology
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
          Yashoo ES Evolved into{' '}
          <span className="bg-gradient-to-r from-[#A78BFA] to-[#FBBF24] bg-clip-text text-transparent">
            Eventology
          </span>
        </h1>

        <p className="text-sm text-[#DDD6FE] leading-relaxed mb-7 max-w-md">
          Yashoo ES was the first prototype for guest lists and QR passes. After proving the workflow, I rebuilt it from scratch as <strong className="text-white">Eventology</strong> with role scoping, webhooks, live door scanning, and certificate dispatch.
        </p>

        <div className="w-full flex flex-col sm:flex-row gap-3 mb-6">
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            href="https://eventology.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-white text-xs font-extrabold tracking-wider uppercase shadow-[0_10px_34px_rgba(124,58,237,0.5)] transition-all"
            style={{ background: 'linear-gradient(90deg, #7C3AED 0%, #9333EA 60%, #D97706 100%)' }}
          >
            <span>Open Eventology</span>
            <ArrowUpRight size={16} />
          </motion.a>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-white/[0.06] border border-white/15 hover:border-[#F59E0B]/60 text-[#EDE9FE] text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>Back to LAB</span>
          </button>
        </div>

        {/* Collapsible Legacy Access / Updates Form (preserves transient admin unlock) */}
        <div className="w-full pt-4 border-t border-white/10">
          <button
            type="button"
            onClick={() => setShowLegacyForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#A78BFA] hover:text-[#FBBF24] transition-colors cursor-pointer"
          >
            <span>Legacy Access / Updates</span>
            {showLegacyForm ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </button>

          <AnimatePresence>
            {showLegacyForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleMaintenanceSubmit}
                className="overflow-hidden mt-4 flex flex-col gap-2.5 text-left"
              >
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A78BFA]" />
                  <input
                    type="text"
                    value={subscriberInput}
                    onChange={(e) => setSubscriberInput(e.target.value)}
                    placeholder="Email for archive updates..."
                    className="w-full bg-[#090517] border border-[#4C1D95] focus:border-[#F59E0B] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white outline-none placeholder:text-[#7C6FA6]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submittingSubscriber}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#2E1065] hover:bg-[#3B0764] border border-[#7C3AED]/50 text-[#FBBF24] font-mono text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submittingSubscriber ? <RefreshCw size={14} className="animate-spin" /> : 'Submit'}
                </button>

                {subscribeStatus ? (
                  <div
                    className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${
                      subscribeStatus.success
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                    }`}
                  >
                    {subscribeStatus.success ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
                    <span>{subscribeStatus.message}</span>
                  </div>
                ) : null}
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
