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
      className="min-h-screen bg-[#FBFBFD] text-[#0F172A] font-['Cairo',sans-serif] selection:bg-[#1D4ED8]/15 relative overflow-x-hidden"
      dir="rtl"
    >
      {/* Scholarly Academic Top Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-[#E2E8F0] shadow-[0_1px_8px_rgba(15,23,42,0.03)]">
        <div className="max-w-4xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onBack}
              className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-[#334155] hover:text-[#1D4ED8] hover:border-[#1D4ED8] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
              title="رجوع للمختبر"
            >
              <ArrowRight size={18} />
            </motion.button>
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#1D4ED8] flex items-center justify-center shadow-sm">
                <GraduationCap size={21} className="text-white" />
              </div>
              <div>
                <h1 className="font-bold text-sm sm:text-base md:text-lg text-[#0F172A]">
                  أرشيف نتائج الثانوية العامة
                </h1>
                <p className="hidden sm:block text-[11px] text-[#64748B]">
                  السجل الأكاديمي المصري للدفعات
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center bg-[#F1F5F9] p-1 rounded-xl border border-[#E2E8F0] shrink-0">
            {THANAWYA_COHORTS.map((cohort) => (
              <button
                key={cohort.year}
                type="button"
                onClick={() => setSelectedYear(cohort.year)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedYear === cohort.year
                    ? 'bg-[#1D4ED8] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {cohort.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-3xl mx-auto px-4 pt-6 pb-16 space-y-5">
        {!selectedCohort.available ? (
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center space-y-4 shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center mx-auto">
              <GraduationCap size={30} />
            </div>
            <h2 className="text-lg font-bold text-[#0F172A]">{selectedCohort.title}</h2>
            <p className="text-xs sm:text-sm text-[#64748B] max-w-md mx-auto">
              {selectedCohort.upcomingNote}
            </p>
            <button
              type="button"
              onClick={() => setSelectedYear('2026')}
              className="px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-bold cursor-pointer"
            >
              العودة لأرشيف 2026
            </button>
          </div>
        ) : null}

        <AnimatePresence mode="wait">
          {selectedCohort.available && !isReady && !errorMsg && (
            <motion.div
              key="loading-progress"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={SPRING_TRANSITION}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 text-center space-y-5 shadow-sm"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[#334155]">
                <span className="flex items-center gap-2">
                  <Sparkles size={14} className="text-[#1D4ED8] animate-pulse" />
                  {loadMsg}
                </span>
                <span className="text-[#1D4ED8] font-extrabold text-sm tabular-nums">{progressPct}%</span>
              </div>

              <div className="w-full bg-[#F1F5F9] rounded-full h-3 overflow-hidden border border-[#E2E8F0]">
                <motion.div
                  className="bg-[#1D4ED8] h-full rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
              </div>

              <p className="text-[#64748B] text-xs">تجهيز مؤقت مرة واحدة للاستعلام الفوري</p>
            </motion.div>
          )}
        </AnimatePresence>

        {errorMsg && (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center text-rose-700">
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
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-[#E2E8F0] rounded-2xl p-3.5 shadow-xs">
                  <div className="text-xs text-[#475569] font-semibold">
                    تم العثور على{' '}
                    <strong className="text-[#1D4ED8] font-extrabold text-sm">
                      {totalMatches.toLocaleString('ar-EG')}
                    </strong>{' '}
                    نتيجة
                  </div>

                  {totalMatches > 1 && (
                    <div className="flex items-center gap-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl px-3 py-1.5 flex-1 max-w-full sm:max-w-[300px]">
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
                      className="grid grid-cols-1 md:grid-cols-2 gap-3"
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

                        <span className="text-xs text-[#475569] font-semibold px-2">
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
                  <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center text-[#64748B] text-xs">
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
