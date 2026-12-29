import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, Compass, Sparkles } from 'lucide-react';
import type { ChoiceKey, Language, QuizResult } from './types';
import { ARCHETYPES_16, QUIZ_QUESTIONS } from './quizData';
import { calculateQuizResult, generateFullReportText, generateShareText } from './scoring';
import { QuizResultReport } from './QuizResultReport';

const STORAGE_KEY = 'yashoo_personality_compass_v2';
const LANG_STORAGE_KEY = 'yashoo_personality_compass_lang';

interface PersonalityQuizAppProps {
  onBack: () => void;
}

const STAR_DOTS = [
  { x: '8%', y: '14%', s: 2, o: 0.45 },
  { x: '22%', y: '28%', s: 1.5, o: 0.3 },
  { x: '41%', y: '12%', s: 2.5, o: 0.5 },
  { x: '68%', y: '19%', s: 1.5, o: 0.35 },
  { x: '84%', y: '11%', s: 2, o: 0.45 },
  { x: '91%', y: '44%', s: 2, o: 0.35 },
  { x: '13%', y: '72%', s: 2, o: 0.4 },
  { x: '34%', y: '86%', s: 1.5, o: 0.3 },
  { x: '77%', y: '78%', s: 2.5, o: 0.45 },
  { x: '58%', y: '91%', s: 1.5, o: 0.35 },
];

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
  const [isFullCopied, setIsFullCopied] = useState(false);
  const [isShortCopied, setIsShortCopied] = useState(false);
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

  const handleCopyFull = useCallback(() => {
    if (!result) return;
    const text = generateFullReportText(result, lang);
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setIsFullCopied(true);
        window.setTimeout(() => setIsFullCopied(false), 2600);
      })
      .catch(() => {});
  }, [lang, result]);

  const handleCopyShort = useCallback(() => {
    if (!result) return;
    const text = generateShareText(result, lang);
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setIsShortCopied(true);
        window.setTimeout(() => setIsShortCopied(false), 2200);
      })
      .catch(() => {});
  }, [lang, result]);

  const handleRetake = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setResult(null);
    setAnswers({});
    setCurrentIndex(0);
    setShowConfirmRetake(false);
  }, []);

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{
        fontFamily: isRTL ? '"Cairo", "Tajawal", sans-serif' : 'system-ui, -apple-system, sans-serif',
        background: 'linear-gradient(160deg, #110B22 0%, #1E123D 52%, #0F091F 100%)',
      }}
      className="min-h-screen min-h-[100dvh] text-[#F5F3FF] flex flex-col relative overflow-x-hidden"
    >
      {/* Drifting Aurora Glow Orbs (GPU transform-only) */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 36, -18, 0], y: [0, -24, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="fixed -top-24 -left-24 w-[460px] h-[460px] rounded-full pointer-events-none blur-[110px] opacity-30"
        style={{ background: 'radial-gradient(circle, #F472B6 0%, transparent 70%)' }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -32, 22, 0], y: [0, 28, -16, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="fixed -bottom-24 -right-24 w-[480px] h-[480px] rounded-full pointer-events-none blur-[120px] opacity-25"
        style={{ background: 'radial-gradient(circle, #FBBF24 0%, transparent 70%)' }}
      />

      {/* Subtle Observatory Starfield */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        {STAR_DOTS.map((st, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#FDE68A]"
            style={{
              left: st.x,
              top: st.y,
              width: st.s,
              height: st.s,
              opacity: st.o,
              boxShadow: '0 0 8px rgba(251,191,36,0.7)',
            }}
          />
        ))}
      </div>

      <header className="sticky top-0 z-20 w-full border-b border-white/10 bg-[#110B22]/78 backdrop-blur-xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-[#F472B6]/60 text-xs font-semibold text-[#EDE9FE] hover:text-[#F9A8D4] cursor-pointer transition-colors"
          >
            <ArrowLeft size={14} className={isRTL ? 'rotate-180' : ''} />
            <span className="hidden sm:inline">{isRTL ? 'المختبر' : 'Back to LAB'}</span>
          </button>

          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F472B6] to-[#FBBF24] text-[#110B22] flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(244,114,182,0.4)]">
              <Compass size={19} strokeWidth={2.4} />
            </div>
            <div className="min-w-0">
              <h1
                className="text-sm sm:text-base font-bold text-[#FDF2F8] truncate"
                style={{ fontFamily: isRTL ? '"Cairo", sans-serif' : '"Playfair Display", Georgia, serif' }}
              >
                {isRTL ? 'بوصلة الشخصية' : 'Personality Compass'}
              </h1>
              <p className="hidden sm:block text-[10.5px] text-[#C4B5FD]">
                {isRTL ? 'مرصد MBTI رباعي الأبعاد · 16 نمطاً عميقاً' : 'Psychological Observatory · 4-Axis MBTI'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center bg-white/[0.06] p-1 rounded-xl border border-white/15 shrink-0">
          <button
            type="button"
            onClick={() => toggleLanguage('en')}
            className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
              lang === 'en' ? 'bg-[#F472B6] text-[#110B22] shadow-sm' : 'text-[#C4B5FD] hover:text-white'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => toggleLanguage('ar')}
            className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
              lang === 'ar' ? 'bg-[#F472B6] text-[#110B22] shadow-sm' : 'text-[#C4B5FD] hover:text-white'
            }`}
          >
            عربي
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-4xl w-full mx-auto px-4 py-8 sm:py-12 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key={`q-${currentQuestion.id}`}
              initial={{ opacity: 0, x: isRTL ? -24 : 24, scale: 0.985 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: isRTL ? 24 : -24, scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className="w-full space-y-6"
            >
              {/* Constellation Progress Bar */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#C4B5FD]">
                  <span className="inline-flex items-center gap-1.5 text-[#FBBF24] font-bold">
                    <Sparkles size={13} />
                    {isRTL
                      ? `السؤال ${currentIndex + 1} من ${totalQuestions}`
                      : `Question ${currentIndex + 1} of ${totalQuestions}`}
                  </span>
                  <span className="font-mono font-bold text-[#FDF2F8] tabular-nums">{progressPercent}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/[0.08] border border-white/10 overflow-hidden p-[2px]">
                  <motion.div
                    className="h-full rounded-full shadow-[0_0_16px_rgba(244,114,182,0.65)]"
                    style={{ background: 'linear-gradient(90deg, #F472B6 0%, #FBBF24 100%)' }}
                    initial={false}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  />
                </div>
              </div>

              {/* Glassmorphic Scenario Card */}
              <div className="bg-[#1B1436]/75 backdrop-blur-2xl border border-white/15 rounded-3xl p-6 sm:p-9 shadow-[0_28px_70px_rgba(8,4,20,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] space-y-6">
                <div>
                  <span className="inline-block text-[11px] uppercase tracking-wider font-bold px-3 py-1 rounded-full bg-[#FBBF24]/15 text-[#FDE68A] border border-[#FBBF24]/35 mb-3">
                    {isRTL ? `سيناريو ${currentQuestion.id}` : `Scenario ${String(currentQuestion.id).padStart(2, '0')}`}
                  </span>
                  <h2
                    className="text-xl sm:text-2xl font-bold text-[#FDF2F8] leading-relaxed"
                    style={{ fontFamily: isRTL ? '"Cairo", sans-serif' : '"Playfair Display", Georgia, serif' }}
                  >
                    {isRTL ? currentQuestion.scenario.ar : currentQuestion.scenario.en}
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {(['A', 'B', 'C', 'D'] as ChoiceKey[]).map((key, idx) => {
                    const option = currentQuestion.options[key];
                    const isSelected = answers[currentQuestion.id] === key || selectedPending === key;
                    const badge = isRTL ? { A: 'أ', B: 'ب', C: 'ج', D: 'د' }[key] : key;

                    return (
                      <motion.button
                        key={key}
                        whileHover={{ scale: 1.012, x: isRTL ? -3 : 3 }}
                        whileTap={{ scale: 0.985 }}
                        type="button"
                        onClick={() => handleSelectChoice(key)}
                        className={`w-full text-start p-4 rounded-2xl border flex items-start gap-3.5 transition-colors cursor-pointer group ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#F472B6]/25 to-[#FBBF24]/15 border-[#F472B6] text-white shadow-[0_0_24px_rgba(244,114,182,0.28)]'
                            : 'bg-[#110B22]/70 border-white/10 hover:border-[#FBBF24]/60 hover:bg-[#231845]/80 text-[#EDE9FE]'
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold shrink-0 transition-all ${
                            isSelected
                              ? 'bg-[#F472B6] text-[#110B22] shadow-[0_0_12px_rgba(244,114,182,0.65)]'
                              : 'bg-[#1E123D] text-[#FBBF24] border border-[#FBBF24]/30 group-hover:bg-[#FBBF24] group-hover:text-[#110B22]'
                          }`}
                        >
                          {badge}
                        </span>
                        <span className="flex-1 text-sm sm:text-base leading-relaxed pt-0.5">
                          {isRTL ? option.ar : option.en}
                        </span>
                        <span className="hidden md:inline font-mono text-[10px] text-[#C4B5FD] opacity-0 group-hover:opacity-100 pt-2">
                          [{idx + 1}]
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex((p) => Math.max(0, p - 1))}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#C4B5FD] hover:text-[#FBBF24] disabled:opacity-35 cursor-pointer"
                  >
                    <ChevronLeft size={15} className={isRTL ? 'rotate-180' : ''} />
                    <span>{isRTL ? 'السابق' : 'Previous'}</span>
                  </button>

                  <span className="hidden sm:inline text-[11px] text-[#C4B5FD]">
                    {isRTL ? 'استخدم المفاتيح 1–4 للاختيار السريع' : 'Press 1–4 or A–D for quick select'}
                  </span>

                  <button
                    type="button"
                    disabled={!answers[currentQuestion.id] || currentIndex === totalQuestions - 1}
                    onClick={() => setCurrentIndex((p) => Math.min(totalQuestions - 1, p + 1))}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#FBBF24] disabled:opacity-35 cursor-pointer"
                  >
                    <span>{isRTL ? 'التالي' : 'Next'}</span>
                    <ChevronRight size={15} className={isRTL ? 'rotate-180' : ''} />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <QuizResultReport
              result={result}
              lang={lang}
              isFullCopied={isFullCopied}
              isShortCopied={isShortCopied}
              onCopyFull={handleCopyFull}
              onCopyShort={handleCopyShort}
              onRequestRetake={() => setShowConfirmRetake(true)}
            />
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {showConfirmRetake && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="bg-[#1B1436] border border-[#F472B6]/40 rounded-2xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl"
            >
              <h4 className="text-base font-bold text-[#FDF2F8]">
                {isRTL ? 'إعادة الاختبار؟' : 'Retake Assessment?'}
              </h4>
              <p className="text-xs text-[#C4B5FD]">
                {isRTL
                  ? 'سيتم مسح النتيجة الحالية والبدء من السؤال الأول.'
                  : 'This clears your saved report and restarts from Question 1.'}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowConfirmRetake(false)}
                  className="flex-1 py-2.5 rounded-xl bg-[#110B22] border border-white/15 text-xs text-[#DDD6FE] cursor-pointer"
                >
                  {isRTL ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#F472B6] to-[#FBBF24] text-[#110B22] text-xs font-bold cursor-pointer"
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
