import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, type Transition } from 'framer-motion';
import { Search, X, Loader2, SlidersHorizontal } from 'lucide-react';
import { SCORE_RANGE_PRESETS, type ThanawyaSortOption } from '../types';

interface ThanawyaSearchBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  onClearQuery: () => void;
  onSearch: () => void;
  searching: boolean;
  totalRecords: number;
  casesList: string[];
  caseCounts: number[];
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
  minScore: number | null;
  maxScore: number | null;
  onScoreRangeChange: (minScore: number | null, maxScore: number | null) => void;
  sortBy: ThanawyaSortOption;
  onSortByChange: (sort: ThanawyaSortOption) => void;
  springTransition: Transition;
}

export const ThanawyaSearchBar: React.FC<ThanawyaSearchBarProps> = ({
  query,
  onQueryChange,
  onClearQuery,
  onSearch,
  searching,
  totalRecords,
  casesList,
  caseCounts,
  statusFilter,
  onStatusFilterChange,
  minScore,
  maxScore,
  onScoreRangeChange,
  sortBy,
  onSortByChange,
  springTransition,
}) => {
  const [showOptions, setShowOptions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasAdvancedFilter =
    statusFilter !== 'all' || sortBy !== 'rel' || minScore !== null || maxScore !== null;

  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#CBD5E1] rounded-2xl p-3 sm:p-4 shadow-sm space-y-3 focus-within:border-[#1D4ED8] focus-within:ring-2 focus-within:ring-[#1D4ED8]/15 transition-all">
        <div className="flex items-center gap-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3.5 py-1">
          <Search size={20} className="text-[#1D4ED8] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSearch()}
            placeholder={
              totalRecords > 0
                ? `ابحث في ${totalRecords.toLocaleString('ar-EG')} سجل بالاسم أو رقم الجلوس...`
                : 'اكتب الاسم أو رقم الجلوس...'
            }
            className="w-full bg-transparent border-none outline-none text-[#0F172A] text-base py-2.5 placeholder:text-[#94A3B8] leading-normal"
            autoComplete="off"
            spellCheck={false}
          />
          {query && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                onClearQuery();
                inputRef.current?.focus();
              }}
              className="p-2 rounded-lg bg-[#E2E8F0] text-[#475569] hover:text-[#0F172A] min-w-[38px] min-h-[38px] flex items-center justify-center shrink-0 cursor-pointer"
              title="مسح النص"
            >
              <X size={16} />
            </motion.button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onSearch}
            disabled={searching}
            className="flex-1 py-3 px-6 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-sm rounded-xl transition-all disabled:opacity-50 min-h-[44px] flex items-center justify-center gap-2 cursor-pointer"
          >
            {searching ? <Loader2 size={18} className="animate-spin" /> : <span>بحث في السجل</span>}
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowOptions(!showOptions)}
            className={`py-3 px-4 rounded-xl border text-sm font-bold transition-all min-h-[44px] flex items-center gap-2 shrink-0 cursor-pointer ${
              showOptions || hasAdvancedFilter
                ? 'bg-[#EFF6FF] text-[#1D4ED8] border-[#1D4ED8]'
                : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#334155] hover:bg-[#F1F5F9]'
            }`}
            title="خيارات الترتيب والفلاتر"
          >
            <SlidersHorizontal size={17} />
            <span className="text-xs">الترتيب والفلاتر</span>
          </motion.button>
        </div>
      </div>

      {/* Status Filter Chips with Real Cohort Counts */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <button
          type="button"
          onClick={() => onStatusFilterChange('all')}
          className={`px-3.5 py-2 rounded-xl border font-semibold shrink-0 transition-all min-h-[38px] flex items-center gap-1.5 cursor-pointer ${
            statusFilter === 'all'
              ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
              : 'bg-white border-[#CBD5E1] text-[#475569] hover:border-[#1D4ED8]'
          }`}
        >
          <span>الكل</span>
          {totalRecords > 0 && (
            <span
              className={`text-[10px] font-bold tabular-nums px-1.5 py-0.5 rounded-md ${
                statusFilter === 'all' ? 'bg-white/20 text-white' : 'bg-[#F1F5F9] text-[#64748B]'
              }`}
            >
              {totalRecords.toLocaleString('ar-EG')}
            </span>
          )}
        </button>

        {casesList.map((c, i) => {
          const active = statusFilter === c;
          const cnt = caseCounts[i];
          return (
            <button
              key={c}
              type="button"
              onClick={() => onStatusFilterChange(c)}
              className={`px-3.5 py-2 rounded-xl border font-semibold shrink-0 transition-all min-h-[38px] flex items-center gap-1.5 cursor-pointer ${
                active
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-white border-[#CBD5E1] text-[#475569] hover:border-[#1D4ED8]'
              }`}
            >
              <span>{c}</span>
              {typeof cnt === 'number' && cnt > 0 && (
                <span
                  className={`text-[10px] font-bold tabular-nums px-1.5 py-0.5 rounded-md ${
                    active ? 'bg-white/20 text-white' : 'bg-[#F1F5F9] text-[#64748B]'
                  }`}
                >
                  {cnt.toLocaleString('ar-EG')}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Collapsible Sort & Score Range Filter Panel */}
      <AnimatePresence>
        {showOptions && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={springTransition}
            className="bg-white border border-[#E2E8F0] rounded-2xl p-4 space-y-4 text-xs overflow-hidden shadow-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-[#475569] font-semibold">ترتيب النتائج حسب</span>
              <select
                value={sortBy}
                onChange={(e) => onSortByChange(e.target.value as ThanawyaSortOption)}
                className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-3 py-2 text-[#0F172A] font-semibold outline-none focus:border-[#1D4ED8] text-xs"
              >
                <option value="rel">الأكثر صلة وتطابقاً</option>
                <option value="score_desc">الأعلى مجموعاً</option>
                <option value="score_asc">الأقل مجموعاً (الرقمية أولاً)</option>
                <option value="seat_asc">رقم الجلوس</option>
                <option value="name_asc">أبجدي بالاسم</option>
              </select>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#F1F5F9]">
              <span className="text-[#475569] font-semibold block">نطاق المجموع (من 320)</span>
              <div className="flex flex-wrap items-center gap-2">
                {SCORE_RANGE_PRESETS.map((preset) => {
                  const active = minScore === preset.minScore && maxScore === preset.maxScore;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onScoreRangeChange(preset.minScore, preset.maxScore)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                          : 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1] hover:border-[#1D4ED8]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
