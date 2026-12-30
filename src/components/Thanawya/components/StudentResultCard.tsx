import React from 'react';
import { motion, type Transition } from 'framer-motion';
import { Copy, Share2, Check, Trophy, ChevronLeft, AlertTriangle } from 'lucide-react';
import type { Record4 } from '../types';
import { analyzeStudentRecord, THANAWYA_MAX_SCORE } from '../utils/recordMeta';

interface StudentResultCardProps {
  rec: Record4;
  casesList: string[];
  copiedId: string | null;
  onCopy: (rec: Record4) => void;
  onShare: (rec: Record4) => void;
  onSelect: () => void;
  springTransition: Transition;
}

export const StudentResultCard: React.FC<StudentResultCardProps> = ({
  rec,
  casesList,
  copiedId,
  onCopy,
  onShare,
  onSelect,
  springTransition,
}) => {
  const meta = analyzeStudentRecord(rec, casesList);

  const getStatusBadgeStyle = () => {
    switch (meta.statusKind) {
      case 'passed':
        return 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]';
      case 'failed':
        return 'border-rose-200 bg-rose-50 text-rose-700';
      case 'second_round':
        return 'border-amber-200 bg-amber-50 text-amber-700';
      default:
        return 'border-[#CBD5E1] bg-[#F1F5F9] text-[#475569]';
    }
  };

  const getProgressGradient = () => {
    if (meta.isHonor) return 'linear-gradient(90deg, #D97706, #FBBF24)';
    if (meta.statusKind === 'passed') return 'linear-gradient(90deg, #1E3A8A, #059669)';
    if (meta.statusKind === 'second_round') return 'linear-gradient(90deg, #D97706, #F59E0B)';
    if (meta.statusKind === 'failed') return 'linear-gradient(90deg, #BE123C, #FB7185)';
    return 'linear-gradient(90deg, #64748B, #94A3B8)';
  };

  const getPercColor = () => {
    if (meta.isHonor) return 'text-[#B45309]';
    if (meta.statusKind === 'passed') return 'text-[#059669]';
    if (meta.statusKind === 'second_round') return 'text-[#B45309]';
    if (meta.statusKind === 'failed') return 'text-rose-700';
    return 'text-[#475569]';
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect();
    }
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -2 }}
      transition={springTransition}
      className={`bg-white rounded-2xl p-4 transition-all space-y-3 shadow-sm border cursor-pointer text-right outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
        meta.isHonor
          ? 'border-[#D97706]/55 ring-1 ring-[#FBBF24]/30 hover:border-[#D97706]'
          : meta.statusKind === 'second_round'
          ? 'border-[#CBD5E1] hover:border-amber-400'
          : meta.statusKind === 'failed'
          ? 'border-[#CBD5E1] hover:border-rose-300'
          : 'border-[#CBD5E1] hover:border-[#1D4ED8]/60'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            {meta.isHonor && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#B45309] text-[10px] font-bold">
                <Trophy size={11} /> تفوق أكاديمي
              </span>
            )}
            {meta.shortNote && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F1F5F9] text-[#475569] border border-[#CBD5E1] text-[10px] font-bold">
                <AlertTriangle size={10} className="text-[#D97706]" /> {meta.shortNote}
              </span>
            )}
          </div>
          <h3 className="font-extrabold text-base text-[#0F172A] leading-snug">{meta.name}</h3>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={(e) => {
              e.stopPropagation();
              onCopy(rec);
            }}
            className="p-2 rounded-lg bg-[#F4F6FA] border border-[#E2E8F0] text-[#475569] hover:text-[#1D4ED8] transition-colors min-w-[38px] min-h-[38px] flex items-center justify-center cursor-pointer"
            title="نسخ النتيجة"
          >
            {copiedId === meta.seat ? <Check size={15} className="text-[#059669]" /> : <Copy size={15} />}
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={(e) => {
              e.stopPropagation();
              onShare(rec);
            }}
            className="p-2 rounded-lg bg-[#F4F6FA] border border-[#E2E8F0] text-[#475569] hover:text-[#059669] transition-colors min-w-[38px] min-h-[38px] flex items-center justify-center cursor-pointer"
            title="مشاركة واتساب"
          >
            <Share2 size={15} />
          </motion.button>
        </div>
      </div>

      <div className="space-y-2 bg-[#F4F6FA] border border-[#E2E8F0] rounded-xl p-3">
        <div className="flex items-center justify-between text-xs gap-2">
          <div>
            <span className="text-[#64748B] block text-[10px]">رقم الجلوس</span>
            <span className="font-bold text-[#0F172A] text-sm tabular-nums">{meta.seat}</span>
          </div>
          <div className="text-left">
            <span className="text-[#64748B] block text-[10px]">المجموع</span>
            <span className="font-extrabold text-[#1E3A8A] text-sm tabular-nums">
              {meta.isFullTrackScore ? (
                <>
                  {meta.scoreDisplay}
                  <span className="text-[#64748B] text-[11px] font-semibold"> / {THANAWYA_MAX_SCORE}</span>
                  {meta.percFormatted && (
                    <span className={`text-[11px] font-bold mr-1.5 ${getPercColor()}`}>
                      ({meta.percFormatted}%)
                    </span>
                  )}
                </>
              ) : meta.isPartialTrack ? (
                <span className="text-[#0F172A]">{meta.scoreDisplay}</span>
              ) : (
                <span className="text-[#64748B] font-bold">{meta.scoreDisplay}</span>
              )}
            </span>
          </div>
        </div>

        {/* Semantic Percentage Gauge (hidden for partial-track and empty scores!) */}
        {meta.isFullTrackScore && meta.percNum !== null && (
          <div className="h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${meta.percNum}%` }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full"
              style={{ background: getProgressGradient() }}
            />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs pt-0.5 gap-2">
        <span className={`px-3 py-1 rounded-full font-bold border ${getStatusBadgeStyle()}`}>
          {meta.caseName}
        </span>
        <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#1D4ED8]">
          <span>عرض التفاصيل</span>
          <ChevronLeft size={14} />
        </span>
      </div>
    </motion.div>
  );
};
