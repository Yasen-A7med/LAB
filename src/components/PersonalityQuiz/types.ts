export type Language = 'en' | 'ar';
export type ChoiceKey = 'A' | 'B' | 'C' | 'D';

export type AxisKey = 'ei' | 'sn' | 'tf' | 'jp';

export interface AxisDelta {
  ei?: number; // positive = E, negative = I
  sn?: number; // positive = S, negative = N
  tf?: number; // positive = T, negative = F
  jp?: number; // positive = J, negative = P
}

export interface QuizOption {
  en: string;
  ar: string;
  weights: AxisDelta;
}

export interface QuestionItem {
  id: number;
  axisFocus: AxisKey;
  scenario: {
    en: string;
    ar: string;
  };
  options: Record<ChoiceKey, QuizOption>;
}

export type MBTICode =
  | 'INTJ' | 'INTP' | 'ENTJ' | 'ENTP'
  | 'INFJ' | 'INFP' | 'ENFJ' | 'ENFP'
  | 'ISTJ' | 'ISFJ' | 'ESTJ' | 'ESFJ'
  | 'ISTP' | 'ISFP' | 'ESTP' | 'ESFP';

export interface MBTIArchetype {
  code: MBTICode;
  title: { en: string; ar: string };
  tagline: { en: string; ar: string };
  summary: { en: string; ar: string };
  decisionStyle: { en: string; ar: string };
  strengths: { en: string[]; ar: string[] };
  blindSpots: { en: string[]; ar: string[] };
  accentColor: string;
}

export interface DeepArchetypeProfile {
  howYouThinkAndDecide: { en: string; ar: string };
  strengths: { en: string[]; ar: string[] };
  blindSpotsAndTriggers: { en: string[]; ar: string[] };
  communicationAndTeam: { en: string; ar: string };
  growthRoadmap: { en: string[]; ar: string[] };
}

export interface AxisScore {
  axis: AxisKey;
  leftCode: 'E' | 'S' | 'T' | 'J';
  rightCode: 'I' | 'N' | 'F' | 'P';
  leftLabel: { en: string; ar: string };
  rightLabel: { en: string; ar: string };
  leftPercent: number;
  rightPercent: number;
  winner: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
}

export interface QuizResult {
  version: 2;
  mbtiCode: MBTICode;
  axes: AxisScore[];
  answers: Record<number, ChoiceKey>;
  completedAt: string;
}
