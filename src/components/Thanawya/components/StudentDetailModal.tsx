import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, type Transition } from 'framer-motion';
import {
  X,
  Copy,
  Share2,
  Check,
  Trophy,
  Info,
  Award,
  BarChart3,
  Users,
  FileText,
  AlertTriangle,
} from 'lucide-react';
import type { WorkerResultItem } from '../types';
import {
  analyzeStudentRecord,
  THANAWYA_MAX_SCORE,
  THANAWYA_PASS_THRESHOLD,
} from '../utils/recordMeta';

interface StudentDetailModalProps {
  item: WorkerResultItem | null;
  casesList: string[];
  cohortYear: string;
  copiedId: string | null;
  onCopy: (rec: WorkerResultItem['rec']) => void;
  onShare: (rec: WorkerResultItem['rec']) => void;
  onClose: () => void;
  springTransition: Transition;
}

export const StudentDetailModal: React.FC<StudentDetailModalProps> = ({
  item,
  casesList,
  cohortYear,
  copiedId,
  onCopy,
  onShare,
  onClose,
  springTransition,
}) => {
  const [seatCopied, setSeatCopied] = useState(false);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  const handleCopySeat = (seat: string) => {
    navigator.clipboard.writeText(seat);
    setSeatCopied(true);
    setTimeout(() => setSeatCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {item && (() => {
        const meta = analyzeStudentRecord(item.rec, casesList);
        const rank = item.rankStats;

        const statusStyle =
          meta.statusKind === 'passed'
            ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]'
            : meta.statusKind === 'failed'
            ? 'border-rose-200 bg-rose-50 text-rose-700'
            : meta.statusKind === 'second_round'
            ? 'border-amber-200 bg-amber-50 text-amber-700'
            : 'border-[#CBD5E1] bg-[#F1F5F9] text-[#475569]';

        const barGradient = meta.isHonor
          ? 'linear-gradient(90deg, #D97706, #FBBF24)'
          : meta.statusKind === 'passed'
          ? 'linear-gradient(90deg, #1E3A8A, #059669)'
          : meta.statusKind === 'second_round'
          ? 'linear-gradient(90deg, #D97706, #F59E0B)'
          : meta.statusKind === 'failed'
          ? 'linear-gradient(90deg, #BE123C, #FB7185)'
          : 'linear-gradient(90deg, #64748B, #94A3B8)';

        return (
          <motion.div
            key="student-detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0F172A]/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
            dir="rtl"
            onClick={onClose}
          >
            <motion.div
              key="student-detail-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="student-detail-title"
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.98 }}
              transition={springTransition}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-lg max-h-[90dvh] overflow-y-auto bg-white border border-[#CBD5E1] rounded-t-3xl sm:rounded-3xl shadow-[0_24px_60px_rgba(15,23,42,0.35)] text-[#0F172A]"
            >
              {/* Royal Header Band */}
              <div
                className="relative px-5 pt-5 pb-5 text-white border-b-4 border-[#D97706]"
                style={{ background: 'linear-gradient(135deg, #0F235C 0%, #1E3A8A 60%, #2563EB 100%)' }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[#FDE68A] text-[11px] font-bold">
                        <Award size={12} /> دفعة {cohortYear} · النظام الحديث
                      </span>
                      {meta.isHonor && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FBBF24] text-[#0F235C] text-[11px] font-extrabold">
                          <Trophy size={12} /> تفوق أكاديمي
                        </span>
                      )}
                    </div>
                    <h2 id="student-detail-title" className="text-lg sm:text-xl font-extrabold leading-snug">
                      {meta.name}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="p-2 rounded-xl bg-white/12 hover:bg-white/25 border border-white/20 text-white transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label="إغلاق التفاصيل"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Seat Number Pill */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopySeat(meta.seat)}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#0B1B46]/65 hover:bg-[#0B1B46]/85 border border-white/20 text-xs font-bold transition-colors cursor-pointer"
                    title="نسخ رقم الجلوس"
                  >
                    <span className="text-blue-200">رقم الجلوس:</span>
                    <span className="tabular-nums text-white text-sm tracking-wide">{meta.seat}</span>
                    {seatCopied ? (
                      <Check size={13} className="text-emerald-300" />
                    ) : (
                      <Copy size={13} className="text-blue-200" />
                    )}
                  </button>

                  <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${statusStyle}`}>
                    {meta.caseName}
                  </span>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-5 space-y-4">
                {/* Score Card */}
                <div className="bg-[#F4F6FA] border border-[#CBD5E1] rounded-2xl p-4 space-y-3">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold text-[#64748B] block">المجموع الكلي المسجل</span>
                      <div className="font-extrabold text-2xl sm:text-3xl text-[#0F235C] tabular-nums leading-tight mt-0.5">
                        {meta.isFullTrackScore ? (
                          <>
                            {meta.scoreDisplay}
                            <span className="text-sm sm:text-base font-bold text-[#64748B]">
                              {' '}
                              / {THANAWYA_MAX_SCORE}
                            </span>
                          </>
                        ) : (
                          <span>{meta.scoreDisplay}</span>
                        )}
                      </div>
                    </div>

                    {meta.isFullTrackScore && meta.percFormatted && (
                      <div className="text-left">
                        <span className="text-[11px] font-bold text-[#64748B] block">النسبة المئوية</span>
                        <span
                          className={`text-xl sm:text-2xl font-extrabold tabular-nums ${
                            meta.isHonor
                              ? 'text-[#B45309]'
                              : meta.statusKind === 'passed'
                              ? 'text-[#059669]'
                              : meta.statusKind === 'second_round'
                              ? 'text-[#B45309]'
                              : 'text-rose-700'
                          }`}
                        >
                          {meta.percFormatted}%
                        </span>
                      </div>
                    )}
                  </div>

                  {meta.isFullTrackScore && meta.percNum !== null && (
                    <div className="space-y-1.5">
                      <div className="h-3 rounded-full bg-[#E2E8F0] overflow-hidden p-[2px]">
                        <motion.div
                          initial={{ width: '0%' }}
                          animate={{ width: `${meta.percNum}%` }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full"
                          style={{ background: barGradient }}
                        />
                      </div>
                      {meta.deltaFromPass !== null && (
                        <div className="flex items-center justify-between text-[11px] font-semibold text-[#475569]">
                          <span>الحد الأدنى للنجاح: {THANAWYA_PASS_THRESHOLD} درجة (50%)</span>
                          <span
                            className={`font-bold tabular-nums ${
                              meta.deltaFromPass >= 0 ? 'text-[#059669]' : 'text-rose-700'
                            }`}
                          >
                            {meta.deltaFromPass >= 0
                              ? `+${meta.deltaFromPass} درجة فوق حد النجاح`
                              : `${meta.deltaFromPass} درجة عن حد النجاح`}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Real Cohort Rank & Percentile Grid */}
                {rank && meta.isFullTrackScore && (
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="bg-white border border-[#CBD5E1] rounded-2xl p-3 text-center space-y-1">
                      <BarChart3 size={15} className="mx-auto text-[#1D4ED8]" />
                      <span className="block text-[10px] font-bold text-[#64748B]">
                        {rank.rankPass !== null ? 'الترتيب بالناجحين' : 'الترتيب بالدفعة'}
                      </span>
                      <span className="block text-sm font-extrabold text-[#0F172A] tabular-nums">
                        #{(rank.rankPass ?? rank.rankAll).toLocaleString('ar-EG')}
                      </span>
                      <span className="block text-[9px] text-[#64748B] tabular-nums">
                        من {(rank.rankPass !== null ? rank.totalFullPass : rank.totalScoredAll).toLocaleString('ar-EG')}
                      </span>
                    </div>

                    <div className="bg-white border border-[#CBD5E1] rounded-2xl p-3 text-center space-y-1">
                      <Trophy size={15} className="mx-auto text-[#D97706]" />
                      <span className="block text-[10px] font-bold text-[#64748B]">أعلى من</span>
                      <span className="block text-sm font-extrabold text-[#0F172A] tabular-nums">
                        {(rank.percentilePass ?? rank.percentileAll).toFixed(1)}%
                      </span>
                      <span className="block text-[9px] text-[#64748B]">من أصحاب المجموع</span>
                    </div>

                    <div className="bg-white border border-[#CBD5E1] rounded-2xl p-3 text-center space-y-1">
                      <Users size={15} className="mx-auto text-[#059669]" />
                      <span className="block text-[10px] font-bold text-[#64748B]">نفس المجموع</span>
                      <span className="block text-sm font-extrabold text-[#0F172A] tabular-nums">
                        {rank.tiedCount.toLocaleString('ar-EG')}
                      </span>
                      <span className="block text-[9px] text-[#64748B]">طالب متساوٍ</span>
                    </div>
                  </div>
                )}

                {/* Contextual Official Status Explanation */}
                {meta.statusExplanation && (
                  <div
                    className={`rounded-2xl p-3.5 border flex items-start gap-2.5 text-xs leading-relaxed ${
                      meta.statusKind === 'second_round'
                        ? 'bg-amber-50 border-amber-200 text-amber-900'
                        : meta.statusKind === 'failed'
                        ? 'bg-rose-50 border-rose-200 text-rose-900'
                        : 'bg-[#EFF6FF] border-blue-200 text-[#1E3A8A]'
                    }`}
                  >
                    <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                    <p className="font-medium">{meta.statusExplanation}</p>
                  </div>
                )}

                {/* Honest Dataset Coverage Notice */}
                <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 flex items-start gap-2.5 text-[11px] text-[#475569] leading-relaxed">
                  <FileText size={15} className="shrink-0 mt-0.5 text-[#1D4ED8]" />
                  <div className="space-y-1">
                    <span className="font-bold text-[#0F172A] flex items-center gap-1">
                      <Info size={12} className="text-[#64748B]" />
                      محتويات الأرشيف الرسمي لدفعة {cohortYear}
                    </span>
                    <p>
                      يحتوي ملف البيانات الرسمي على 4 حقول فقط: <strong>رقم الجلوس، الاسم الكامل، المجموع الكلي، والحالة الرسمية</strong>. درجات المواد التفصيلية أو المدرسة أو الشعبة غير منشورة داخل هذا الأرشيف.
                    </p>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="flex items-center gap-2 pt-1">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onCopy(item.rec)}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#1E3A8A] hover:bg-[#1D4ED8] text-white text-xs font-bold flex items-center justify-center gap-2 min-h-[44px] cursor-pointer transition-colors"
                  >
                    {copiedId === meta.seat ? <Check size={16} /> : <Copy size={16} />}
                    <span>{copiedId === meta.seat ? 'تم النسخ!' : 'نسخ النتيجة'}</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onShare(item.rec)}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] text-[#059669] text-xs font-bold flex items-center justify-center gap-2 min-h-[44px] cursor-pointer transition-colors"
                  >
                    <Share2 size={16} />
                    <span>مشاركة واتساب</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        );
      })()}
    </AnimatePresence>
  );
};
