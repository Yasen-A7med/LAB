import type { Record4, SearchOptions, StudentRankStats } from '../../workers/thanawyaWorker';

export type { Record4, SearchOptions, StudentRankStats };

export interface ThanawyaProps {
  onBack: () => void;
}

export interface WorkerResultItem {
  rec: Record4;
  score: number;
  rankStats: StudentRankStats | null;
}

export type ThanawyaSortOption = 'rel' | 'score_desc' | 'score_asc' | 'seat_asc' | 'name_asc';

export interface ScoreRangePreset {
  id: string;
  label: string;
  minScore: number | null;
  maxScore: number | null;
}

export const SCORE_RANGE_PRESETS: ScoreRangePreset[] = [
  { id: 'all', label: 'الكل', minScore: null, maxScore: null },
  { id: '90plus', label: '90%+', minScore: 288, maxScore: null },
  { id: '85plus', label: '85%+', minScore: 272, maxScore: null },
  { id: '75plus', label: '75%+', minScore: 240, maxScore: null },
  { id: '50plus', label: '50%+', minScore: 160, maxScore: null },
  { id: 'lt50', label: 'أقل من 50%', minScore: null, maxScore: 159.5 },
];
