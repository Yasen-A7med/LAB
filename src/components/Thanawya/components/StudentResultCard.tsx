import React from 'react';
import { motion, type Transition } from 'framer-motion';
import { Copy, Share2, Check, Trophy } from 'lucide-react';
import type { Record4 } from '../types';

interface StudentResultCardProps {
  rec: Record4;
  casesList: string[];
  copiedId: string | null;
  onCopy: (rec: Record4) => void;
  onShare: (rec: Record4) => void;
  springTransition: Transition;
}

export const StudentResultCard: React.FC<StudentResultCardProps> = ({
  rec,
  casesList,
  copiedId,
  onCopy,
  onShare,
  springTransition,
}) => {
  const seat = rec[0];
  const name = rec[1];
  const scoreStr = rec[2];
  const caseName = casesList[rec[3]] || '';
  const scoreNum = parseFloat(scoreStr);
  const percNum = !isNaN(scoreNum) ? Math.min(100, Math.max(0, (scoreNum / 320) * 100)) : null;
  const perc = percNum !== null ? percNum.toFixed(1) : null;
  const isHonor = percNum !== null && percNum >= 85;

  const getStatusBadgeStyle = (statusName: string) => {
    if (statusName.includes('ناجح'))
      return 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]';
    if (statusName.includes('راسب') || statusName.includes('رسب'))
      return 'border-rose-200 bg-rose-50 text-rose-700';
    if (statusName.includes('دور ثان'))
      return 'border-amber-200 bg-amber-50 text-amber-700';
    return 'border-[#CBD5E1] bg-[#F1F5F9] text-[#475569]';
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -2 }}
      transition={springTransition}
      className={`bg-white rounded-2xl p-4 transition-all space-y-3 shadow-sm border ${
        isHonor
          ? 'border-[#D97706]/50 ring-1 ring-[#FBBF24]/30'
          : 'border-[#CBD5E1] hover:border-[#1D4ED8]/60'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1 min-w-0">
          {isHonor && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#B45309] text-[10px] font-bold">
              <Trophy size={11} /> تفوق أكاديمي
            </span>
          )}
          <h3 className="font-extrabold text-base text-[#0F172A] leading-snug">{name}</h3>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => onCopy(rec)}
            className="p-2 rounded-lg bg-[#F4F6FA] border border-[#E2E8F0] text-[#475569] hover:text-[#1D4ED8] transition-colors min-w-[38px] min-h-[38px] flex items-center justify-center cursor-pointer"
            title="نسخ النتيجة"
          >
            {copiedId === seat ? <Check size={15} className="text-[#059669]" /> : <Copy size={15} />}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => onShare(rec)}
            className="p-2 rounded-lg bg-[#F4F6FA] border border-[#E2E8F0] text-[#475569] hover:text-[#059669] transition-colors min-w-[38px] min-h-[38px] flex items-center justify-center cursor-pointer"
            title="مشاركة واتساب"
          >
            <Share2 size={15} />
          </motion.button>
        </div>
      </div>

      <div className="space-y-2 bg-[#F4F6FA] border border-[#E2E8F0] rounded-xl p-3">
        <div className="flex items-center justify-between text-xs">
          <div>
            <span className="text-[#64748B] block text-[10px]">رقم الجلوس</span>
            <span className="font-bold text-[#0F172A] text-sm tabular-nums">{seat}</span>
          </div>
          <div className="text-left">
            <span className="text-[#64748B] block text-[10px]">المجموع</span>
            <span className="font-extrabold text-[#1E3A8A] text-sm tabular-nums">
              {scoreStr}{' '}
              {perc && (
                <span className={`text-[11px] font-bold ${isHonor ? 'text-[#D97706]' : 'text-[#059669]'}`}>
                  ({perc}%)
                </span>
              )}
            </span>
          </div>
        </div>

        {/* Animated Percentage Gauge */}
        {percNum !== null && (
          <div className="h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${percNum}%` }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full"
              style={{
                background: isHonor
                  ? 'linear-gradient(90deg, #D97706, #FBBF24)'
                  : 'linear-gradient(90deg, #1E3A8A, #059669)',
              }}
            />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs pt-0.5">
        <span className="text-[#64748B] text-[11px] font-semibold">الحالة</span>
        <span className={`px-3 py-1 rounded-full font-bold border ${getStatusBadgeStyle(caseName)}`}>
          {caseName}
        </span>
      </div>
    </motion.div>
  );
};
