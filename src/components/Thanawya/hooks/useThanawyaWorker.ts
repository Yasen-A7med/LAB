import { useState, useEffect, useRef, useCallback } from 'react';
import type { SearchOptions, WorkerResultItem, ThanawyaSortOption } from '../types';
import type { ThanawyaCohort } from '../cohorts';

export const PER_PAGE = 20;

interface SearchStateSnapshot {
  query: string;
  subQuery: string;
  statusFilter: string;
  minScore: number | null;
  maxScore: number | null;
  sortBy: ThanawyaSortOption;
  page: number;
  isReady: boolean;
}

export function useThanawyaWorker(selectedCohort: ThanawyaCohort) {
  const workerRef = useRef<Worker | null>(null);
  const reqSeqRef = useRef(0);
  const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const subFilterDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isReady, setIsReady] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [loadMsg, setLoadMsg] = useState('جاري بدء النظام...');
  const [loadTimeMs, setLoadTimeMs] = useState<number | null>(null);
  const [fromCache, setFromCache] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [casesList, setCasesList] = useState<string[]>([]);
  const [caseCounts, setCaseCounts] = useState<number[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Search & Filter State
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [minScore, setMinScore] = useState<number | null>(null);
  const [maxScore, setMaxScore] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<ThanawyaSortOption>('rel');
  const [subFilterText, setSubFilterText] = useState('');

  // Results State
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const [results, setResults] = useState<WorkerResultItem[]>([]);
  const [totalMatches, setTotalMatches] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [searchTimeMs, setSearchTimeMs] = useState<number | null>(null);
  const [fuzzyFallback, setFuzzyFallback] = useState(false);

  // Keep latest state in a ref so dispatchSearch is 100% stable (prevents pagination snap-back!)
  const stateRef = useRef<SearchStateSnapshot>({
    query: '',
    subQuery: '',
    statusFilter: 'all',
    minScore: null,
    maxScore: null,
    sortBy: 'rel',
    page: 1,
    isReady: false,
  });

  stateRef.current = {
    query,
    subQuery: subFilterText,
    statusFilter,
    minScore,
    maxScore,
    sortBy,
    page,
    isReady,
  };

  // Initialize Web Worker whenever the selected cohort changes
  useEffect(() => {
    setIsReady(false);
    setProgressPct(0);
    setErrorMsg(null);
    setSearched(false);
    setResults([]);
    setTotalMatches(0);
    setPage(1);
    setTotalPages(0);
    setQuery('');
    setSubFilterText('');
    setStatusFilter('all');
    setMinScore(null);
    setMaxScore(null);
    setSortBy('rel');
    setSearchTimeMs(null);
    setFuzzyFallback(false);
    setCaseCounts([]);
    setTotalRecords(0);
    setLoadTimeMs(null);
    setFromCache(false);
    reqSeqRef.current += 1;

    if (!selectedCohort.available || !selectedCohort.dataUrl) {
      workerRef.current = null;
      return;
    }

    setLoadMsg(`جاري تحميل أرشيف ${selectedCohort.year}...`);
    const worker = new Worker(new URL('../../../workers/thanawyaWorker.ts', import.meta.url), {
      type: 'module',
    });
    workerRef.current = worker;

    worker.onmessage = (e: MessageEvent) => {
      const data = e.data;
      if (data.type === 'PROGRESS') {
        setProgressPct(data.percent);
        setLoadMsg(data.message);
      } else if (data.type === 'READY') {
        setProgressPct(100);
        setIsReady(true);
        setCasesList(data.cases);
        setCaseCounts(data.caseCounts || []);
        setTotalRecords(data.totalRecords || 0);
        setLoadTimeMs(typeof data.loadTimeMs === 'number' ? data.loadTimeMs : null);
        setFromCache(Boolean(data.fromCache));
      } else if (data.type === 'SEARCH_RESULTS') {
        // Ignore stale out-of-order responses
        if (typeof data.requestId === 'number' && data.requestId !== reqSeqRef.current) {
          return;
        }
        setResults(data.records);
        setTotalMatches(data.totalMatches);
        setPage(data.page);
        setTotalPages(data.totalPages);
        setSearchTimeMs(typeof data.timeMs === 'number' ? data.timeMs : null);
        setFuzzyFallback(Boolean(data.fuzzyFallback));
        setSearching(false);
        setSearched(true);
      } else if (data.type === 'ERROR') {
        setErrorMsg(data.error);
        setSearching(false);
      }
    };

    worker.postMessage({
      type: 'INIT',
      url: selectedCohort.dataUrl,
      cohortYear: selectedCohort.year,
    });

    return () => {
      if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
      if (subFilterDebounceRef.current) clearTimeout(subFilterDebounceRef.current);
      worker.terminate();
      workerRef.current = null;
    };
  }, [selectedCohort]);

  // Stable search dispatcher that never re-triggers debounce effects on page changes
  const dispatchSearch = useCallback((overrideOpts?: Partial<SearchOptions>) => {
    const snap = stateRef.current;
    if (!workerRef.current || !snap.isReady) return;

    const nextQuery = overrideOpts?.query !== undefined ? overrideOpts.query : snap.query;
    const nextSubQuery = overrideOpts?.subQuery !== undefined ? overrideOpts.subQuery : snap.subQuery;
    const nextStatus = overrideOpts?.statusFilter !== undefined ? overrideOpts.statusFilter : snap.statusFilter;
    const nextMin = overrideOpts?.minScore !== undefined ? overrideOpts.minScore : snap.minScore;
    const nextMax = overrideOpts?.maxScore !== undefined ? overrideOpts.maxScore : snap.maxScore;
    const nextSort = overrideOpts?.sortBy !== undefined ? overrideOpts.sortBy : snap.sortBy;
    const nextPage = overrideOpts?.page !== undefined ? overrideOpts.page : snap.page;

    const hasActiveConstraint =
      nextQuery.trim() !== '' ||
      nextSubQuery.trim() !== '' ||
      nextStatus !== 'all' ||
      nextMin !== null ||
      nextMax !== null;

    if (!hasActiveConstraint) {
      reqSeqRef.current += 1;
      setSearching(false);
      setSearched(false);
      setResults([]);
      setTotalMatches(0);
      setTotalPages(0);
      setPage(1);
      setSearchTimeMs(null);
      setFuzzyFallback(false);
      return;
    }

    const requestId = ++reqSeqRef.current;
    const opts: SearchOptions = {
      query: nextQuery,
      subQuery: nextSubQuery,
      statusFilter: nextStatus,
      minScore: nextMin,
      maxScore: nextMax,
      sortBy: nextSort,
      matchMode: 'smart',
      page: nextPage,
      perPage: PER_PAGE,
      requestId,
    };

    setSearching(true);
    workerRef.current.postMessage({ type: 'SEARCH', options: opts });
  }, []);

  // Desktop auto-search ONLY when `query` changes (mobile waits for Search tap or Enter)
  const isFirstReadyRef = useRef(true);
  useEffect(() => {
    if (!isReady) {
      isFirstReadyRef.current = true;
      return;
    }
    if (isFirstReadyRef.current) {
      isFirstReadyRef.current = false;
      return;
    }

    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    if (isMobile) return;

    searchDebounceRef.current = setTimeout(() => {
      dispatchSearch({ query, page: 1 });
    }, 140);

    return () => {
      if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    };
  }, [query, isReady, dispatchSearch]);

  const handleClearQuery = useCallback(() => {
    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    if (subFilterDebounceRef.current) clearTimeout(subFilterDebounceRef.current);
    setQuery('');
    setSubFilterText('');
    dispatchSearch({ query: '', subQuery: '', page: 1 });
  }, [dispatchSearch]);

  const handleSubFilterChange = useCallback(
    (val: string) => {
      setSubFilterText(val);
      if (subFilterDebounceRef.current) clearTimeout(subFilterDebounceRef.current);
      subFilterDebounceRef.current = setTimeout(() => {
        dispatchSearch({ subQuery: val, page: 1 });
      }, 100);
    },
    [dispatchSearch]
  );

  const handleStatusFilterChange = useCallback(
    (status: string) => {
      setStatusFilter(status);
      dispatchSearch({ statusFilter: status, page: 1 });
    },
    [dispatchSearch]
  );

  const handleScoreRangeChange = useCallback(
    (nextMin: number | null, nextMax: number | null) => {
      setMinScore(nextMin);
      setMaxScore(nextMax);
      dispatchSearch({ minScore: nextMin, maxScore: nextMax, page: 1 });
    },
    [dispatchSearch]
  );

  const handleSortByChange = useCallback(
    (sort: ThanawyaSortOption) => {
      setSortBy(sort);
      dispatchSearch({ sortBy: sort, page: 1 });
    },
    [dispatchSearch]
  );

  const handlePageChange = useCallback(
    (nextPage: number) => {
      setPage(nextPage);
      dispatchSearch({ page: nextPage });
    },
    [dispatchSearch]
  );

  return {
    isReady,
    progressPct,
    loadMsg,
    loadTimeMs,
    fromCache,
    totalRecords,
    casesList,
    caseCounts,
    errorMsg,
    query,
    setQuery,
    statusFilter,
    minScore,
    maxScore,
    sortBy,
    subFilterText,
    searching,
    searched,
    results,
    totalMatches,
    page,
    totalPages,
    searchTimeMs,
    fuzzyFallback,
    dispatchSearch,
    handleClearQuery,
    handleSubFilterChange,
    handleStatusFilterChange,
    handleScoreRangeChange,
    handleSortByChange,
    handlePageChange,
  };
}
