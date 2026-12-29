import React, { useState } from 'react';
import { motion, AnimatePresence, type Transition } from 'framer-motion';
import {
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  AlertCircle,
  Sparkles,
  Filter,
  Award,
} from 'lucide-react';
import type { ThanawyaProps, Record4 } from './Thanawya/types';
import { THANAWYA_COHORTS } from './Thanawya/cohorts';
import { useThanawyaWorker } from './Thanawya/hooks/useThanawyaWorker';
import { ThanawyaSearchBar } from './Thanawya/components/ThanawyaSearchBar';
import { StudentResultCard } from './Thanawya/components/StudentResultCard';

const SPRING_TRANSITION: Transition = { type: 'spring', stiffness: 380, damping: 32 };

export const Thanawya: React.FC<ThanawyaProps> = ({ onBack }) => {
  const [selectedYear, setSelectedYear] = useState<string>('2026');
  const selectedCohort =
    THANAWYA_COHORTS.find((c) => c.year === selectedYear) ?? THANAWYA_COHORTS[0];

  const {
    isReady,
    progressPct,
    loadMsg,
    casesList,
    errorMsg,
    query,
    setQuery,
    statusFilter,
    sortBy,
    subFilterText,
    searching,
    searched,
    results,
    totalMatches,
    page,
    setPage,
    totalPages,
    dispatchSearch,
    handleSubFilterChange,
    handleStatusFilterChange,
    handleSortByChange,
  } = useThanawyaWorker(selectedCohort);

  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyResult = (rec: Record4) => {
    const seat = rec[0];
    const name = rec[1];
    const score = rec[2];
    const caseName = casesList[rec[3]] || '';
    const perc = !isNaN(parseFloat(score)) ? ((parseFloat(score) / 320) * 100).toFixed(1) + '%' : '';

    const text = `🎓 نتيجة الطالب: ${name}\n🔢 رقم الجلوس: ${seat}\n📊 المجموع: ${score} (${perc})\n📌 الحالة: ${caseName}`;
    navigator.clipboard.writeText(text);
    setCopiedId(seat);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleShareResult = (rec: Record4) => {
    const seat = rec[0];
    const name = rec[1];
    const score = rec[2];
    const caseName = casesList[rec[3]] || '';
    const perc = !isNaN(parseFloat(score)) ? ((parseFloat(score) / 320) * 100).toFixed(1) + '%' : '';

    const text = `🎓 نتيجة الثانوية العامة 2026\n👤 ${name}\n🔢 رقم الجلوس: ${seat}\n📊 المجموع: ${score} (${perc})\n📌 الحالة: ${caseName}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div
      className="min-h-screen bg-[#F4F6FA] text-[#0F172A] font-['Cairo',sans-serif] selection:bg-[#1D4ED8]/15 relative overflow-x-hidden"
      dir="rtl"
    >
      {/* Nile Royal Blue Academic Honors Hero Header */}
      <div
        className="relative overflow-hidden text-white border-b-4 border-[#D97706] shadow-[0_14px_34px_rgba(30,58,138,0.22)]"
        style={{ background: 'linear-gradient(135deg, #0F235C 0%, #1E3A8A 55%, #2563EB 100%)' }}
      >
        {/* Subtle Geometric Lattice Pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.09]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L60 30 L30 60 L0 30 Z' fill='none' stroke='%23FDE68A' stroke-width='1.2'/%3E%3Ccircle cx='30' cy='30' r='8' fill='none' stroke='%23FFFFFF' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }}
        />

        <header className="relative z-10 max-w-4xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBack}
              className="p-2.5 rounded-xl bg-white/12 hover:bg-white/22 border border-white/20 text-white transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
              title="رجوع للمختبر"
            >
              <ArrowRight size={18} />
            </motion.button>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#D97706] flex items-center justify-center shadow-[0_6px_18px_rgba(217,119,6,0.4)]">
                <GraduationCap size={23} className="text-white" />
              </div>
              <div>
                <h1 className="font-extrabold text-sm sm:text-lg text-white">
                  أرشيف نتائج الثانوية العامة
                </h1>
                <p className="hidden sm:block text-[11px] text-blue-100">
                  بوابة السجل الأكاديمي المصري للدفعات
                </p>
              </div>
            </div>
          </div>

          {/* Spring-Animated Cohort Switcher */}
          <div className="flex items-center bg-[#0B1B46]/65 p-1 rounded-xl border border-white/20 shrink-0 backdrop-blur-sm">
            {THANAWYA_COHORTS.map((cohort) => {
              const active = selectedYear === cohort.year;
              return (
                <button
                  key={cohort.year}
                  type="button"
                  onClick={() => setSelectedYear(cohort.year)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    active ? 'text-[#0F235C]' : 'text-blue-100 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="thanawya-cohort-pill"
                      transition={SPRING_TRANSITION}
                      className="absolute inset-0 rounded-lg bg-[#FBBF24] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cohort.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        <div className="relative z-10 max-w-3xl mx-auto px-4 pt-3 pb-10 text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 border border-white/20 text-[#FDE68A] text-[11px] font-bold">
            <Award size={13} />
            <span>دفعة {selectedCohort.label} · استعلام فوري محلي</span>
          </div>
          <p className="text-xs sm:text-sm text-blue-100 max-w-lg mx-auto">
            ابحث بالاسم أو رقم الجلوس مع فرز سريع وفلاتر الحالة وحساب النسبة المئوية تلقائياً.
          </p>
        </div>
      </div>

      {/* Main Content Overlapping Hero */}
      <main className="relative z-20 max-w-3xl mx-auto px-4 -mt-5 pb-16 space-y-5">
        {!selectedCohort.available ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-[#CBD5E1] rounded-2xl p-8 sm:p-10 text-center space-y-4 shadow-[0_14px_34px_rgba(15,23,42,0.08)]"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center mx-auto">
              <GraduationCap size={32} />
            </div>
            <h2 className="text-xl font-extrabold text-[#0F172A]">{selectedCohort.title}</h2>
            <p className="text-xs sm:text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
              {selectedCohort.upcomingNote}
            </p>
            <button
              type="button"
              onClick={() => setSelectedYear('2026')}
              className="px-6 py-2.5 rounded-xl bg-[#1E3A8A] hover:bg-[#1D4ED8] text-white text-xs font-bold cursor-pointer shadow-sm"
            >
              العودة لأرشيف 2026
            </button>
          </motion.div>
        ) : null}

        <AnimatePresence mode="wait">
          {selectedCohort.available && !isReady && !errorMsg && (
            <motion.div
              key="loading-progress"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={SPRING_TRANSITION}
              className="bg-white border border-[#CBD5E1] rounded-2xl p-6 sm:p-8 text-center space-y-5 shadow-[0_14px_34px_rgba(15,23,42,0.08)]"
            >
              <div className="flex items-center justify-between text-xs font-bold text-[#1E3A8A]">
                <span className="flex items-center gap-2">
                  <Sparkles size={15} className="text-[#D97706] animate-pulse" />
                  {loadMsg}
                </span>
                <span className="text-[#1D4ED8] font-extrabold text-base tabular-nums">{progressPct}%</span>
              </div>

              <div className="w-full bg-[#E2E8F0] rounded-full h-3.5 overflow-hidden p-[2px]">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #2563EB 65%, #D97706 100%)' }}
                  initial={{ width: '0%' }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
              </div>

              <p className="text-[#64748B] text-xs font-medium">
                تجهيز مؤقت لمرة واحدة في المتصفح للاستعلام الفوري
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {errorMsg && (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center text-rose-700 shadow-sm">
            <AlertCircle size={32} className="mx-auto mb-2" />
            <p className="text-sm font-semibold">{errorMsg}</p>
          </div>
        )}

        {isReady && (
          <div className="space-y-4">
            <ThanawyaSearchBar
              query={query}
              onQueryChange={setQuery}
              onSearch={() => dispatchSearch({ page: 1 })}
              searching={searching}
              casesList={casesList}
              statusFilter={statusFilter}
              onStatusFilterChange={handleStatusFilterChange}
              sortBy={sortBy}
              onSortByChange={handleSortByChange}
              springTransition={SPRING_TRANSITION}
            />

            {searched && (
              <div className="space-y-4 pt-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-[#CBD5E1] rounded-2xl p-3.5 shadow-sm">
                  <div className="text-xs text-[#334155] font-bold flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] font-extrabold text-sm tabular-nums">
                      {totalMatches.toLocaleString('ar-EG')}
                    </span>
                    <span>نتيجة مطابقة</span>
                  </div>

                  {totalMatches > 1 && (
                    <div className="flex items-center gap-2 bg-[#F4F6FA] border border-[#CBD5E1] rounded-xl px-3 py-1.5 flex-1 max-w-full sm:max-w-[300px]">
                      <Filter size={14} className="text-[#1D4ED8] shrink-0" />
                      <input
                        type="text"
                        value={subFilterText}
                        onChange={(e) => handleSubFilterChange(e.target.value)}
                        placeholder="فلترة داخل النتائج..."
                        className="w-full bg-transparent border-none outline-none text-[#0F172A] text-xs py-1 placeholder:text-[#94A3B8]"
                        autoComplete="off"
                        spellCheck={false}
                      />
                      {subFilterText && (
                        <button onClick={() => handleSubFilterChange('')} className="text-[#64748B] hover:text-[#0F172A]">
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {results.length > 0 ? (
                  <>
                    <motion.div
                      className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
                      initial="hidden"
                      animate="visible"
                      variants={{
                        visible: { transition: { staggerChildren: 0.04 } },
                      }}
                    >
                      {results.map(({ rec }, i) => (
                        <StudentResultCard
                          key={i}
                          rec={rec}
                          casesList={casesList}
                          copiedId={copiedId}
                          onCopy={handleCopyResult}
                          onShare={handleShareResult}
                          springTransition={SPRING_TRANSITION}
                        />
                      ))}
                    </motion.div>

                    {totalPages > 1 && (
                      <div className="flex items-center justify-center gap-2 pt-4">
                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={() => {
                            const p = Math.max(1, page - 1);
                            setPage(p);
                            dispatchSearch({ page: p });
                          }}
                          disabled={page === 1}
                          className="p-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#334155] disabled:opacity-35 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                        >
                          <ChevronRight size={18} />
                        </motion.button>

                        <span className="text-xs text-[#334155] font-bold px-3">
                          صفحة {page} من {totalPages}
                        </span>

                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={() => {
                            const p = Math.min(totalPages, page + 1);
                            setPage(p);
                            dispatchSearch({ page: p });
                          }}
                          disabled={page === totalPages}
                          className="p-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#334155] disabled:opacity-35 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                        >
                          <ChevronLeft size={18} />
                        </motion.button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="bg-white border border-[#CBD5E1] rounded-2xl p-8 text-center text-[#64748B] text-xs font-medium">
                    لم يتم العثور على نتائج تطابق معلومات بحثك.
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Thanawya;
