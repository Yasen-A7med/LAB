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
      }, 200);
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
      style={{ fontFamily: isRTL ? '"Cairo", "Tajawal", sans-serif' : 'system-ui, -apple-system, sans-serif' }}
      className="min-h-screen min-h-[100dvh] bg-[#120D24] text-[#F5F3FF] flex flex-col relative overflow-x-hidden"
    >
      {/* Twilight Observatory Ambient Nebula */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 15% 10%, rgba(244,114,182,0.14), transparent 65%), radial-gradient(ellipse 55% 45% at 88% 85%, rgba(251,191,36,0.11), transparent 65%), radial-gradient(ellipse 50% 40% at 50% 50%, rgba(139,92,246,0.08), transparent 70%)',
        }}
      />

      <header className="sticky top-0 z-20 w-full border-b border-[#2F2558] bg-[#120D24]/88 backdrop-blur-xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1B1436] hover:bg-[#241B46] border border-[#3B2E6B] hover:border-[#F472B6]/60 text-xs font-semibold text-[#DDD6FE] hover:text-[#F472B6] cursor-pointer transition-colors"
          >
            <ArrowLeft size={14} className={isRTL ? 'rotate-180' : ''} />
            <span className="hidden sm:inline">{isRTL ? 'المختبر' : 'Back to LAB'}</span>
          </button>

          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-[#F472B6]/15 border border-[#F472B6]/40 text-[#F472B6] flex items-center justify-center shrink-0">
              <Compass size={17} />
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

        <div className="flex items-center bg-[#1B1436] p-1 rounded-xl border border-[#3B2E6B] shrink-0">
          <button
            type="button"
            onClick={() => toggleLanguage('en')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              lang === 'en' ? 'bg-[#F472B6] text-[#120D24]' : 'text-[#C4B5FD] hover:text-white'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => toggleLanguage('ar')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              lang === 'ar' ? 'bg-[#F472B6] text-[#120D24]' : 'text-[#C4B5FD] hover:text-white'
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
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="w-full space-y-6"
            >
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[#C4B5FD]">
                  <span className="inline-flex items-center gap-1.5 text-[#FBBF24] font-semibold">
                    <Sparkles size={13} />
                    {isRTL
                      ? `السؤال ${currentIndex + 1} من ${totalQuestions}`
                      : `Question ${currentIndex + 1} of ${totalQuestions}`}
                  </span>
                  <span className="font-mono font-semibold text-[#FDF2F8] tabular-nums">{progressPercent}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#1B1436] border border-[#2F2558] overflow-hidden">
                  <motion.div
                    className="h-full"
                    style={{ background: 'linear-gradient(90deg, #F472B6, #FBBF24)' }}
                    initial={false}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.28 }}
                  />
                </div>
              </div>

              {/* Scenario Card */}
              <div className="bg-[#1B1436]/92 border border-[#3B2E6B] rounded-3xl p-6 sm:p-9 shadow-[0_24px_60px_rgba(8,4,20,0.5)] space-y-6">
                <div>
                  <span className="inline-block text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-full bg-[#FBBF24]/12 text-[#FBBF24] border border-[#FBBF24]/30 mb-3">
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
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleSelectChoice(key)}
                        className={`w-full text-start p-4 rounded-2xl border flex items-start gap-3.5 transition-all cursor-pointer group ${
                          isSelected
                            ? 'bg-[#F472B6]/15 border-[#F472B6] text-[#FDF2F8]'
                            : 'bg-[#120D24]/85 border-[#2F2558] hover:border-[#FBBF24]/60 text-[#EDE9FE]'
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                            isSelected
                              ? 'bg-[#F472B6] text-[#120D24]'
                              : 'bg-[#1B1436] text-[#FBBF24] border border-[#3B2E6B]'
                          }`}
                        >
                          {badge}
                        </span>
                        <span className="flex-1 text-sm sm:text-base leading-relaxed pt-0.5">
                          {isRTL ? option.ar : option.en}
                        </span>
                        <span className="hidden md:inline font-mono text-[10px] text-[#A78BFA] opacity-0 group-hover:opacity-100 pt-2">
                          [{idx + 1}]
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-[#2F2558] flex items-center justify-between">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex((p) => Math.max(0, p - 1))}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-[#C4B5FD] hover:text-[#FBBF24] disabled:opacity-35 cursor-pointer"
                  >
                    <ChevronLeft size={15} className={isRTL ? 'rotate-180' : ''} />
                    <span>{isRTL ? 'السابق' : 'Previous'}</span>
                  </button>

                  <span className="hidden sm:inline text-[11px] text-[#A78BFA]">
                    {isRTL ? 'استخدم المفاتيح 1–4 للاختيار السريع' : 'Press 1–4 or A–D for quick select'}
                  </span>

                  <button
                    type="button"
                    disabled={!answers[currentQuestion.id] || currentIndex === totalQuestions - 1}
                    onClick={() => setCurrentIndex((p) => Math.min(totalQuestions - 1, p + 1))}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-[#FBBF24] disabled:opacity-35 cursor-pointer"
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
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#1B1436] border border-[#3B2E6B] rounded-2xl p-6 max-w-sm w-full text-center space-y-4"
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
                  className="flex-1 py-2.5 rounded-xl bg-[#120D24] border border-[#3B2E6B] text-xs text-[#DDD6FE] cursor-pointer"
                >
                  {isRTL ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="flex-1 py-2.5 rounded-xl bg-[#F472B6] text-[#120D24] text-xs font-bold cursor-pointer"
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
