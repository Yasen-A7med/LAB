import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Layers,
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
    <div className="min-h-screen min-h-[100dvh] bg-[#050604] text-[#eef4df] flex flex-col items-center justify-center p-4 sm:p-6 font-sans relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #eaff82 1px, transparent 1px), linear-gradient(to bottom, #eaff82 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="absolute top-6 left-6 z-20">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0e110c] hover:bg-[#171c13] border border-[#2d3527] hover:border-[#eaff82] text-[#cbd3be] hover:text-[#eaff82] transition-colors text-xs font-medium cursor-pointer"
        >
          <ArrowLeft size={15} />
          <span>Back to LAB</span>
        </button>
      </div>

      <div className="w-full max-w-lg bg-[#0e110c] border border-[#3f4936] rounded-3xl p-6 sm:p-10 shadow-2xl relative z-10 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#eaff82]/10 border border-[#eaff82]/35 flex items-center justify-center text-[#eaff82] mb-5">
          <Layers size={30} />
        </div>

        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eaff82]/10 border border-[#eaff82]/25 text-[#eaff82] font-mono text-[11px] uppercase tracking-wider mb-4">
          v1.0 Retired → v2.0 Live
        </span>

        <h1 className="text-2xl sm:text-3xl font-semibold text-[#eaff82] tracking-tight mb-3">
          Yashoo ES Evolved into Eventology
        </h1>

        <p className="text-sm text-[#cbd3be] leading-relaxed mb-7 max-w-md">
          Yashoo ES was the first prototype for guest lists and QR passes. After proving the workflow, I rebuilt it from scratch as <strong className="text-[#eef4df]">Eventology</strong> with role scoping, webhooks, live door scanning, and certificate dispatch.
        </p>

        <div className="w-full flex flex-col sm:flex-row gap-3 mb-6">
          <a
            href="https://eventology.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#eaff82] text-[#050604] font-mono text-xs font-bold tracking-wider uppercase shadow-[0_0_24px_rgba(234,255,130,0.3)] hover:shadow-[0_0_32px_rgba(234,255,130,0.5)] transition-all"
          >
            <span>Open Eventology</span>
            <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#050604] border border-[#3f4936] hover:border-[#eaff82] text-[#eef4df] text-xs font-medium transition-colors cursor-pointer"
          >
            <span>Back to LAB</span>
          </button>
        </div>

        {/* Collapsible Legacy Access / Updates Form (preserves transient admin unlock) */}
        <div className="w-full pt-4 border-t border-[#232a1e]">
          <button
            type="button"
            onClick={() => setShowLegacyForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#939c88] hover:text-[#eaff82] transition-colors cursor-pointer"
          >
            <span>Legacy Access / Updates</span>
            {showLegacyForm ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </button>

          {showLegacyForm ? (
            <form onSubmit={handleMaintenanceSubmit} className="mt-4 flex flex-col gap-2.5 text-left">
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#939c88]" />
                <input
                  type="text"
                  value={subscriberInput}
                  onChange={(e) => setSubscriberInput(e.target.value)}
                  placeholder="Email for archive updates..."
                  className="w-full bg-[#050604] border border-[#3f4936] focus:border-[#eaff82] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#eef4df] outline-none placeholder:text-[#939c88]"
                />
              </div>
              <button
                type="submit"
                disabled={submittingSubscriber}
                className="w-full py-2.5 px-4 rounded-xl bg-[#151912] hover:bg-[#1f261b] border border-[#3f4936] text-[#eaff82] font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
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
