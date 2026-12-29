import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  Brain,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Copy,
  Download,
  ListChecks,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-react';
import type { ChoiceKey, Language, QuizResult } from './types';
import { ARCHETYPES_16, QUIZ_QUESTIONS } from './quizData';
import { DEEP_PROFILES_16 } from './deepProfiles';
import { getAxisInterpretation } from './scoring';
import { downloadResultCardPng } from './resultCardCanvas';

interface QuizResultReportProps {
  result: QuizResult;
  lang: Language;
  isFullCopied: boolean;
  isShortCopied: boolean;
  onCopyFull: () => void;
  onCopyShort: () => void;
  onRequestRetake: () => void;
}

const AXIS_LABELS: Record<string, { en: string; ar: string }> = {
  ei: { en: 'E ↔ I Energy', ar: 'الطاقة (E ↔ I)' },
  sn: { en: 'S ↔ N Perception', ar: 'الإدراك (S ↔ N)' },
  tf: { en: 'T ↔ F Judgment', ar: 'الحكم (T ↔ F)' },
  jp: { en: 'J ↔ P Structure', ar: 'التنظيم (J ↔ P)' },
};

const AR_BADGE: Record<ChoiceKey, string> = { A: 'أ', B: 'ب', C: 'ج', D: 'د' };

export const QuizResultReport: React.FC<QuizResultReportProps> = ({
  result,
  lang,
  isFullCopied,
  isShortCopied,
  onCopyFull,
  onCopyShort,
  onRequestRetake,
}) => {
  const [showAnswersAccordion, setShowAnswersAccordion] = useState(false);
  const isRTL = lang === 'ar';
  const profile = ARCHETYPES_16[result.mbtiCode];
  const deep = DEEP_PROFILES_16[result.mbtiCode];

  return (
    <motion.div
      key="result-screen"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32 }}
      className="w-full space-y-6 pb-14"
    >
      {/* Core Archetype Hero */}
      <div className="rounded-3xl p-6 sm:p-9 bg-[#1B1436]/92 border border-[#3B2E6B] shadow-[0_24px_60px_rgba(8,4,20,0.55)] space-y-6 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-25"
          style={{ background: '#F472B6' }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full blur-3xl opacity-20"
          style={{ background: '#FBBF24' }}
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#120D24] border border-[#FBBF24]/40 text-[#FBBF24] font-semibold">
              <Sparkles size={12} />
              {isRTL ? 'تقريرك النفسي الشامل · MBTI' : 'Full Psychological Report · MBTI'}
            </span>
            <div className="flex items-baseline gap-3.5 flex-wrap">
              <span
                className="text-5xl sm:text-6xl font-bold tracking-tight text-[#F472B6]"
                style={{ fontFamily: isRTL ? '"Cairo", sans-serif' : '"Playfair Display", Georgia, serif' }}
              >
                {result.mbtiCode}
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#FDF2F8]"
                style={{ fontFamily: isRTL ? '"Cairo", sans-serif' : '"Playfair Display", Georgia, serif' }}
              >
                {isRTL ? profile.title.ar : profile.title.en}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#DDD6FE] max-w-2xl">
              {isRTL ? profile.tagline.ar : profile.tagline.en}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={onCopyFull}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#F472B6] to-[#EC4899] text-[#110B22] text-xs font-bold tracking-wide shadow-[0_0_28px_rgba(244,114,182,0.45)] transition-all cursor-pointer"
            >
              {isFullCopied ? <Check size={15} /> : <Copy size={15} />}
              <span>
                {isFullCopied
                  ? isRTL
                    ? 'تم نسخ التقرير والإجابات'
                    : 'Copied Full Report & Answers'
                  : isRTL
                    ? 'نسخ التقرير الشامل بالإجابات'
                    : 'Copy Full Report & Answers'}
              </span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => downloadResultCardPng(result, lang)}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#FBBF24]/15 hover:bg-[#FBBF24]/25 border border-[#FBBF24]/45 text-[#FBBF24] text-xs font-bold transition-all cursor-pointer"
            >
              <Download size={15} />
              <span>{isRTL ? 'تحميل البطاقة (PNG)' : 'Download Card'}</span>
            </motion.button>

            <button
              type="button"
              onClick={onCopyShort}
              className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl bg-[#120D24] border border-[#3B2E6B] hover:border-[#F472B6]/60 text-[#DDD6FE] text-xs font-medium cursor-pointer"
            >
              {isShortCopied ? <Check size={14} className="text-[#FBBF24]" /> : <Copy size={14} />}
              <span>
                {isShortCopied
                  ? isRTL
                    ? 'تم النسخ'
                    : 'Snippet Copied'
                  : isRTL
                    ? 'ملخص قصير'
                    : 'Short Snippet'}
              </span>
            </button>

            <button
              type="button"
              onClick={onRequestRetake}
              className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl bg-[#120D24] border border-[#2F2558] hover:border-rose-400/60 text-[#C4B5FD] hover:text-rose-300 text-xs font-medium cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>{isRTL ? 'إعادة' : 'Retake'}</span>
            </button>
          </div>
        </div>

        <p className="relative z-10 text-sm sm:text-base text-[#EDE9FE] leading-relaxed border-t border-[#2F2558] pt-5">
          {isRTL ? profile.summary.ar : profile.summary.en}
        </p>
      </div>

      {/* 4-Axis Dimension Breakdown with Dynamic Interpretations */}
      <section className="bg-[#1B1436]/85 border border-[#2F2558] rounded-2xl p-6 sm:p-7 space-y-5">
        <div className="flex items-center gap-2 text-[#FBBF24]">
          <Compass size={17} />
          <h3 className="text-xs font-bold uppercase tracking-widest">
            {isRTL ? 'توزيع الأبعاد الأربعة وقراءة كل نتيجة' : '4-Axis Dimension Breakdown & Meaning'}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {result.axes.map((axis) => (
            <div
              key={axis.axis}
              className="p-4 rounded-2xl bg-[#120D24]/80 border border-[#2F2558] space-y-2.5"
            >
              <div className="flex items-center justify-between text-xs font-bold gap-2">
                <span className={axis.winner === axis.leftCode ? 'text-[#FBBF24]' : 'text-[#9486C2]'}>
                  {isRTL ? axis.leftLabel.ar : axis.leftLabel.en} · {axis.leftPercent}%
                </span>
                <span className={axis.winner === axis.rightCode ? 'text-[#F472B6]' : 'text-[#9486C2]'}>
                  {axis.rightPercent}% · {isRTL ? axis.rightLabel.ar : axis.rightLabel.en}
                </span>
              </div>
              <div className="h-3 rounded-full bg-[#2A2050] overflow-hidden flex p-[2px]">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: `${axis.leftPercent}%` }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-l-full"
                  style={{
                    backgroundColor: axis.winner === axis.leftCode ? '#FBBF24' : '#3B2E6B',
                    boxShadow: axis.winner === axis.leftCode ? '0 0 12px rgba(251,191,36,0.55)' : 'none',
                  }}
                />
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: `${axis.rightPercent}%` }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
                  className="h-full rounded-r-full"
                  style={{
                    backgroundColor: axis.winner === axis.rightCode ? '#F472B6' : '#231A45',
                    boxShadow: axis.winner === axis.rightCode ? '0 0 12px rgba(244,114,182,0.55)' : 'none',
                  }}
                />
              </div>
              <p className="text-xs text-[#DDD6FE] leading-relaxed">
                {getAxisInterpretation(axis, lang)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Deep Behavioral Analysis: Sections 1 & 4 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="bg-[#1B1436]/85 border border-white/10 border-t-2 border-t-[#F472B6] rounded-2xl p-6 space-y-3 shadow-lg">
          <div className="flex items-center gap-2 text-[#F472B6]">
            <Brain size={17} />
            <h3 className="text-xs font-bold uppercase tracking-widest">
              {isRTL ? 'كيف تفكر وتتخذ قراراتك' : 'How You Think & Decide'}
            </h3>
          </div>
          <p className="text-sm text-[#EDE9FE] leading-relaxed">
            {isRTL ? deep.howYouThinkAndDecide.ar : deep.howYouThinkAndDecide.en}
          </p>
        </section>

        <section className="bg-[#1B1436]/85 border border-white/10 border-t-2 border-t-[#FBBF24] rounded-2xl p-6 space-y-3 shadow-lg">
          <div className="flex items-center gap-2 text-[#FBBF24]">
            <Users size={17} />
            <h3 className="text-xs font-bold uppercase tracking-widest">
              {isRTL ? 'التواصل والعلاقات والعمل الجماعي' : 'Communication & Team Dynamics'}
            </h3>
          </div>
          <p className="text-sm text-[#EDE9FE] leading-relaxed">
            {isRTL ? deep.communicationAndTeam.ar : deep.communicationAndTeam.en}
          </p>
        </section>
      </div>

      {/* Strengths, Blind Spots & Growth Roadmap */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <section className="bg-[#1B1436]/85 border border-white/10 border-t-2 border-t-emerald-400 rounded-2xl p-5 space-y-3 shadow-lg">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
            {isRTL ? 'نقاط القوة والميزة الطبيعية' : 'Core Strengths & Edge'}
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#EDE9FE]">
            {(isRTL ? deep.strengths.ar : deep.strengths.en).map((item) => (
              <li key={item} className="flex items-start gap-2 leading-relaxed">
                <span className="text-[#FBBF24] shrink-0">✦</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-[#1B1436]/85 border border-white/10 border-t-2 border-t-[#F472B6] rounded-2xl p-5 space-y-3 shadow-lg">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F472B6]">
            {isRTL ? 'النقاط العمياء ومحفزات الضغط' : 'Blind Spots & Triggers'}
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#EDE9FE]">
            {(isRTL ? deep.blindSpotsAndTriggers.ar : deep.blindSpotsAndTriggers.en).map((item) => (
              <li key={item} className="flex items-start gap-2 leading-relaxed">
                <AlertTriangle size={14} className="text-[#F472B6] shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-[#1B1436]/85 border border-white/10 border-t-2 border-t-[#FBBF24] rounded-2xl p-5 space-y-3 shadow-lg">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
            {isRTL ? 'خارطة النمو العملية' : 'Practical Growth Roadmap'}
          </h3>
          <ol className="space-y-2.5 text-xs sm:text-sm text-[#EDE9FE]">
            {(isRTL ? deep.growthRoadmap.ar : deep.growthRoadmap.en).map((step, idx) => (
              <li key={step} className="flex items-start gap-2.5 leading-relaxed">
                <span className="w-5 h-5 rounded-full bg-[#FBBF24]/15 border border-[#FBBF24]/40 text-[#FBBF24] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Interactive Full 25-Question Q&A Review Accordion */}
      <section className="bg-[#1B1436]/85 border border-[#2F2558] rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setShowAnswersAccordion((prev) => !prev)}
          className="w-full px-6 py-4 flex items-center justify-between gap-3 hover:bg-[#231A45]/70 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <ListChecks size={18} className="text-[#FBBF24]" />
            <div className="text-start">
              <div className="text-sm font-bold text-[#FDF2F8]">
                {isRTL
                  ? `مراجعة جميع الإجابات (${QUIZ_QUESTIONS.length}/${QUIZ_QUESTIONS.length})`
                  : `Review All 25 Questions & Answers (${QUIZ_QUESTIONS.length}/${QUIZ_QUESTIONS.length})`}
              </div>
              <div className="text-[11px] text-[#C4B5FD]">
                {isRTL
                  ? 'اضغط لعرض كل سؤال واختيارك والبُعد النفسي المرتبط به.'
                  : 'Expand to inspect each scenario, your chosen answer, and the axis it signaled.'}
              </div>
            </div>
          </div>
          {showAnswersAccordion ? (
            <ChevronUp size={18} className="text-[#FBBF24]" />
          ) : (
            <ChevronDown size={18} className="text-[#FBBF24]" />
          )}
        </button>

        <AnimatePresence>
          {showAnswersAccordion && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[#2F2558]"
            >
              <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[540px] overflow-y-auto">
                {QUIZ_QUESTIONS.map((q) => {
                  const chosen = result.answers[q.id];
                  const option = chosen ? q.options[chosen] : null;
                  const axisBadge = isRTL ? AXIS_LABELS[q.axisFocus].ar : AXIS_LABELS[q.axisFocus].en;
                  const badge = chosen ? (isRTL ? AR_BADGE[chosen] : chosen) : '—';

                  return (
                    <div
                      key={q.id}
                      className="p-3.5 rounded-xl bg-[#120D24]/90 border border-[#2F2558] space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                        <span className="text-[#FBBF24] font-bold">
                          {isRTL ? `سؤال ${q.id}` : `Q${q.id}`}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#1B1436] border border-[#3B2E6B] text-[#C4B5FD]">
                          {axisBadge}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#FDF2F8] leading-relaxed">
                        {isRTL ? q.scenario.ar : q.scenario.en}
                      </p>
                      <div className="flex items-start gap-2 pt-1 text-xs text-[#F9A8D4]">
                        <span className="w-5 h-5 rounded-md bg-[#F472B6]/15 border border-[#F472B6]/40 text-[#F472B6] font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                          {badge}
                        </span>
                        <span className="leading-relaxed">
                          {option ? (isRTL ? option.ar : option.en) : isRTL ? 'غير مجاب' : 'Unanswered'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </motion.div>
  );
};
