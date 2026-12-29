import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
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
    <div className="min-h-screen min-h-[100dvh] bg-[#090714] text-[#F5F3FF] flex flex-col items-center justify-center p-4 sm:p-6 font-sans relative overflow-hidden">
      {/* Eventology Stage Spotlight Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 50% 0%, rgba(124,58,237,0.32), transparent 65%), radial-gradient(ellipse 45% 40% at 85% 95%, rgba(245,158,11,0.18), transparent 65%)',
        }}
      />

      <div className="absolute top-6 left-6 z-20">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-[#DDD6FE] hover:text-white transition-colors text-xs font-semibold cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back to LAB</span>
        </button>
      </div>

      <div className="w-full max-w-lg bg-[#130E26]/92 backdrop-blur-xl border border-[#7C3AED]/40 rounded-3xl p-6 sm:p-10 shadow-[0_24px_80px_rgba(124,58,237,0.22)] relative z-10 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#7C3AED]/20 border border-[#A78BFA]/45 flex items-center justify-center text-[#F59E0B] mb-5 shadow-[0_0_32px_rgba(124,58,237,0.35)]">
          <Sparkles size={30} />
        </div>

        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/35 text-[#FBBF24] font-mono text-[11px] font-bold uppercase tracking-wider mb-4">
          v1.0 Retired → Eventology Live
        </span>

        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
          Yashoo ES Evolved into <span className="text-[#A78BFA]">Eventology</span>
        </h1>

        <p className="text-sm text-[#DDD6FE] leading-relaxed mb-7 max-w-md">
          Yashoo ES was the first prototype for guest lists and QR passes. After proving the workflow, I rebuilt it from scratch as <strong className="text-white">Eventology</strong> with role scoping, webhooks, live door scanning, and certificate dispatch.
        </p>

        <div className="w-full flex flex-col sm:flex-row gap-3 mb-6">
          <a
            href="https://eventology.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-bold tracking-wider uppercase shadow-[0_8px_30px_rgba(124,58,237,0.45)] transition-all"
          >
            <span>Open Eventology</span>
            <ArrowUpRight size={16} />
          </a>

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

          {showLegacyForm ? (
            <form onSubmit={handleMaintenanceSubmit} className="mt-4 flex flex-col gap-2.5 text-left">
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A78BFA]" />
                <input
                  type="text"
                  value={subscriberInput}
                  onChange={(e) => setSubscriberInput(e.target.value)}
                  placeholder="Email for archive updates..."
                  className="w-full bg-[#090714] border border-[#4C1D95] focus:border-[#F59E0B] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white outline-none placeholder:text-[#7C6FA6]"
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
            </form>
          ) : null}
        </div>
      </div>
    </div>
  );
};
