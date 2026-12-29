import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  Download,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { ChoiceKey, Language, QuizResult } from './types';
import { ARCHETYPES_16, QUIZ_QUESTIONS } from './quizData';
import { calculateQuizResult, generateShareText } from './scoring';
import { downloadResultCardPng } from './resultCardCanvas';

const STORAGE_KEY = 'yashoo_personality_compass_v2';
const LANG_STORAGE_KEY = 'yashoo_personality_compass_lang';

interface PersonalityQuizAppProps {
  onBack: () => void;
}

export const PersonalityQuizApp: React.FC<PersonalityQuizAppProps> = ({ onBack }) => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'ar' || saved === 'en' ? saved : 'en';
  });

  const [answers, setAnswers] = useState<Record<number, ChoiceKey>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [result, setResult] = useState<QuizResult | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as QuizResult;
      if (parsed?.version === 2 && parsed.mbtiCode && ARCHETYPES_16[parsed.mbtiCode]) {
        return parsed;
      }
      localStorage.removeItem(STORAGE_KEY);
      return null;
    } catch {
      return null;
    }
  });
  const [isCopied, setIsCopied] = useState(false);
  const [showConfirmRetake, setShowConfirmRetake] = useState(false);
  const [selectedPending, setSelectedPending] = useState<ChoiceKey | null>(null);

  const isRTL = lang === 'ar';
  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  const toggleLanguage = useCallback((next: Language) => {
    setLang(next);
    localStorage.setItem(LANG_STORAGE_KEY, next);
  }, []);

  const handleSelectChoice = useCallback(
    (key: ChoiceKey) => {
      setSelectedPending(key);
      const updated = { ...answers, [currentQuestion.id]: key };
      setAnswers(updated);

      window.setTimeout(() => {
        setSelectedPending(null);
        if (currentIndex < totalQuestions - 1) {
          setCurrentIndex((prev) => prev + 1);
        } else {
          const computed = calculateQuizResult(updated);
          setResult(computed);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(computed));
        }
      }, 210);
    },
    [answers, currentIndex, currentQuestion.id, totalQuestions]
  );

  // Keyboard navigation: 1-4 / A-D to pick, Left/Right to step
  useEffect(() => {
    if (result) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toUpperCase();
      if (k === '1' || k === 'A') handleSelectChoice('A');
      else if (k === '2' || k === 'B') handleSelectChoice('B');
      else if (k === '3' || k === 'C') handleSelectChoice('C');
      else if (k === '4' || k === 'D') handleSelectChoice('D');
      else if (e.key === 'ArrowRight') {
        if (!isRTL && answers[currentQuestion.id] && currentIndex < totalQuestions - 1) {
          setCurrentIndex((p) => p + 1);
        } else if (isRTL && currentIndex > 0) {
          setCurrentIndex((p) => p - 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (!isRTL && currentIndex > 0) {
          setCurrentIndex((p) => p - 1);
        } else if (isRTL && answers[currentQuestion.id] && currentIndex < totalQuestions - 1) {
          setCurrentIndex((p) => p + 1);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [answers, currentIndex, currentQuestion.id, handleSelectChoice, isRTL, result, totalQuestions]);

  const handleCopySummary = useCallback(() => {
    if (!result) return;
    const text = generateShareText(result, lang);
    navigator.clipboard.writeText(text).then(() => {
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 2600);
    }).catch(() => {});
  }, [lang, result]);

  const handleRetake = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setResult(null);
    setAnswers({});
    setCurrentIndex(0);
    setShowConfirmRetake(false);
  }, []);

  const profile = result ? ARCHETYPES_16[result.mbtiCode] : null;

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="min-h-screen min-h-[100dvh] bg-[#050604] text-[#eef4df] flex flex-col font-sans relative overflow-x-hidden"
    >
      {/* Subtle Grid */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #eaff82 1px, transparent 1px), linear-gradient(to bottom, #eaff82 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <header className="sticky top-0 z-20 w-full border-b border-[#232a1e] bg-[#050604]/90 backdrop-blur-xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0e110c] hover:bg-[#171c13] border border-[#2d3527] hover:border-[#eaff82] text-xs font-medium text-[#cbd3be] hover:text-[#eaff82] cursor-pointer"
          >
            <ArrowLeft size={15} className={isRTL ? 'rotate-180' : ''} />
            <span className="hidden sm:inline">{isRTL ? 'المختبر' : 'LAB'}</span>
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-[#eaff82]/10 border border-[#eaff82]/35 text-[#eaff82] flex items-center justify-center shrink-0">
              <Compass size={17} />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-semibold text-[#eef4df] truncate">
                {isRTL ? 'بوصلة الشخصية' : 'Personality Compass'}
              </h1>
              <p className="hidden sm:block text-[10px] font-mono text-[#939c88]">
                {isRTL ? 'نموذج MBTI رباعي الأبعاد · 16 نمطاً' : '4-Axis MBTI Engine · 16 Archetypes'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center bg-[#0e110c] p-1 rounded-xl border border-[#2d3527] shrink-0">
          <button
            type="button"
            onClick={() => toggleLanguage('en')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
              lang === 'en' ? 'bg-[#eaff82] text-[#050604]' : 'text-[#939c88] hover:text-[#eef4df]'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => toggleLanguage('ar')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
              lang === 'ar' ? 'bg-[#eaff82] text-[#050604]' : 'text-[#939c88] hover:text-[#eef4df]'
            }`}
          >
            عربي
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-4xl w-full mx-auto px-4 py-8 sm:py-12 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {!result || !profile ? (
            <motion.div
              key={`q-${currentQuestion.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="w-full space-y-6"
            >
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-[#939c88]">
                  <span className="inline-flex items-center gap-1.5 text-[#eaff82]">
                    <Sparkles size={13} />
                    {isRTL
                      ? `السؤال ${currentIndex + 1} من ${totalQuestions}`
                      : `Question ${currentIndex + 1} of ${totalQuestions}`}
                  </span>
                  <span className="text-[#eef4df]">{progressPercent}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#151a12] border border-[#232a1e] overflow-hidden">
                  <motion.div
                    className="h-full bg-[#eaff82]"
                    initial={false}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.28 }}
                  />
                </div>
              </div>

              {/* Scenario Card */}
              <div className="bg-[#0e110c] border border-[#2d3527] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
                <div>
                  <span className="inline-block font-mono text-[10.5px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#eaff82]/10 text-[#eaff82] border border-[#eaff82]/25 mb-3">
                    {isRTL ? `سيناريو ${currentQuestion.id}` : `Scenario ${String(currentQuestion.id).padStart(2, '0')}`}
                  </span>
                  <h2 className="text-lg sm:text-2xl font-semibold text-[#eef4df] leading-relaxed">
                    {isRTL ? currentQuestion.scenario.ar : currentQuestion.scenario.en}
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {(['A', 'B', 'C', 'D'] as ChoiceKey[]).map((key, idx) => {
                    const option = currentQuestion.options[key];
                    const isSelected = answers[currentQuestion.id] === key || selectedPending === key;
                    const badge = isRTL ? { A: 'أ', B: 'ب', C: 'ج', D: 'د' }[key] : key;

                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleSelectChoice(key)}
                        className={`w-full text-start p-4 rounded-xl border flex items-start gap-3.5 transition-all cursor-pointer group ${
                          isSelected
                            ? 'bg-[#eaff82]/12 border-[#eaff82] text-[#eef4df]'
                            : 'bg-[#050604] border-[#232a1e] hover:border-[#3f4936] text-[#cbd3be]'
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                            isSelected ? 'bg-[#eaff82] text-[#050604]' : 'bg-[#141911] text-[#eaff82] border border-[#2d3527]'
                          }`}
                        >
                          {badge}
                        </span>
                        <span className="flex-1 text-sm sm:text-base leading-relaxed pt-0.5">
                          {isRTL ? option.ar : option.en}
                        </span>
                        <span className="hidden md:inline font-mono text-[10px] text-[#939c88] opacity-0 group-hover:opacity-100 pt-2">
                          [{idx + 1}]
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-[#232a1e] flex items-center justify-between">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex((p) => Math.max(0, p - 1))}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-[#cbd3be] hover:text-[#eaff82] disabled:opacity-35 cursor-pointer"
                  >
                    <ChevronLeft size={15} className={isRTL ? 'rotate-180' : ''} />
                    <span>{isRTL ? 'السابق' : 'Previous'}</span>
                  </button>

                  <span className="hidden sm:inline font-mono text-[10.5px] text-[#939c88]">
                    {isRTL ? 'استخدم المفاتيح 1–4 للاختيار السريع' : 'Press 1–4 or A–D for quick select'}
                  </span>

                  <button
                    type="button"
                    disabled={!answers[currentQuestion.id] || currentIndex === totalQuestions - 1}
                    onClick={() => setCurrentIndex((p) => Math.min(totalQuestions - 1, p + 1))}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-[#eaff82] disabled:opacity-35 cursor-pointer"
                  >
                    <span>{isRTL ? 'التالي' : 'Next'}</span>
                    <ChevronRight size={15} className={isRTL ? 'rotate-180' : ''} />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result-screen"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="w-full space-y-6 pb-12"
            >
              {/* Result Hero */}
              <div
                className="rounded-3xl p-6 sm:p-9 bg-[#0e110c] border shadow-2xl space-y-6"
                style={{ borderColor: `${profile.accentColor}66` }}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <span className="inline-block font-mono text-[10.5px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#050604] border border-[#3f4936] text-[#eaff82]">
                      {isRTL ? 'نمط شخصيتك (MBTI)' : 'Your MBTI Archetype'}
                    </span>
                    <div className="flex items-baseline gap-3 flex-wrap">
                      <span
                        className="text-4xl sm:text-6xl font-black font-mono tracking-tight"
                        style={{ color: profile.accentColor }}
                      >
                        {result.mbtiCode}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-semibold text-[#eef4df]">
                        {isRTL ? profile.title.ar : profile.title.en}
                      </h2>
                    </div>
                    <p className="text-sm sm:text-base text-[#cbd3be]">
                      {isRTL ? profile.tagline.ar : profile.tagline.en}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => downloadResultCardPng(result, lang)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#eaff82] text-[#050604] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      <Download size={15} />
                      <span>{isRTL ? 'تحميل بطاقة PNG' : 'Download Card (PNG)'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#050604] border border-[#3f4936] hover:border-[#eaff82] text-[#eef4df] text-xs font-semibold cursor-pointer"
                    >
                      {isCopied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                      <span>{isCopied ? (isRTL ? 'تم النسخ' : 'Copied') : isRTL ? 'نسخ الملخص' : 'Copy Summary'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowConfirmRetake(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#050604] border border-[#2d3527] hover:border-rose-400 text-[#939c88] hover:text-rose-300 text-xs font-medium cursor-pointer"
                    >
                      <RotateCcw size={14} />
                      <span>{isRTL ? 'إعادة' : 'Retake'}</span>
                    </button>
                  </div>
                </div>

                <p className="text-sm text-[#cbd3be] leading-relaxed border-t border-[#232a1e] pt-5">
                  {isRTL ? profile.summary.ar : profile.summary.en}
                </p>
              </div>

              {/* 4 Trait Axis Bars */}
              <div className="bg-[#0e110c] border border-[#2d3527] rounded-2xl p-6 space-y-5">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#eaff82]">
                  {isRTL ? 'توزيع الأبعاد الأربعة' : '4-Axis Trait Breakdown'}
                </h3>
                <div className="space-y-4">
                  {result.axes.map((axis) => (
                    <div key={axis.axis} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className={axis.winner === axis.leftCode ? 'text-[#eaff82]' : 'text-[#939c88]'}>
                          {isRTL ? axis.leftLabel.ar : axis.leftLabel.en} · {axis.leftPercent}%
                        </span>
                        <span className={axis.winner === axis.rightCode ? 'text-[#eef4df]' : 'text-[#939c88]'}>
                          {axis.rightPercent}% · {isRTL ? axis.rightLabel.ar : axis.rightLabel.en}
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-[#1a2016] overflow-hidden flex">
                        <div
                          className="h-full transition-all"
                          style={{
                            width: `${axis.leftPercent}%`,
                            backgroundColor: axis.winner === axis.leftCode ? '#eaff82' : '#3f4936',
                          }}
                        />
                        <div
                          className="h-full transition-all"
                          style={{
                            width: `${axis.rightPercent}%`,
                            backgroundColor: axis.winner === axis.rightCode ? profile.accentColor : '#252b20',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths, Blind Spots & Decision Style */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#0e110c] border border-[#2d3527] rounded-2xl p-5 space-y-3">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                    {isRTL ? 'نقاط القوة' : 'Strengths'}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#cbd3be]">
                    {(isRTL ? profile.strengths.ar : profile.strengths.en).map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <span className="text-emerald-400">▸</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#0e110c] border border-[#2d3527] rounded-2xl p-5 space-y-3">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-amber-300">
                    {isRTL ? 'نقاط تستحق الانتباه' : 'Blind Spots'}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#cbd3be]">
                    {(isRTL ? profile.blindSpots.ar : profile.blindSpots.en).map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <AlertTriangle size={13} className="text-amber-400 shrink-0 mt-1" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#0e110c] border border-[#2d3527] rounded-2xl p-5 space-y-3">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#eaff82]">
                    {isRTL ? 'أسلوب اتخاذ القرار' : 'Decision Style'}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#cbd3be] leading-relaxed">
                    {isRTL ? profile.decisionStyle.ar : profile.decisionStyle.en}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {showConfirmRetake && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0e110c] border border-[#3f4936] rounded-2xl p-6 max-w-sm w-full text-center space-y-4"
            >
              <h4 className="text-base font-semibold text-[#eef4df]">
                {isRTL ? 'إعادة الاختبار؟' : 'Retake Assessment?'}
              </h4>
              <p className="text-xs text-[#939c88]">
                {isRTL
                  ? 'سيتم مسح النتيجة الحالية والبدء من السؤال الأول.'
                  : 'This clears your saved result and restarts from Question 1.'}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowConfirmRetake(false)}
                  className="flex-1 py-2.5 rounded-xl bg-[#050604] border border-[#3f4936] text-xs text-[#cbd3be] cursor-pointer"
                >
                  {isRTL ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="flex-1 py-2.5 rounded-xl bg-[#eaff82] text-[#050604] text-xs font-bold cursor-pointer"
                >
                  {isRTL ? 'نعم، إعادة' : 'Yes, Restart'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PersonalityQuizApp;
