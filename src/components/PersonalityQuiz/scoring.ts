import type { AxisKey, AxisScore, ChoiceKey, Language, MBTICode, QuizResult } from './types';
import { ARCHETYPES_16, QUIZ_QUESTIONS } from './quizData';

const AXIS_META: Record<
  AxisKey,
  {
    leftCode: 'E' | 'S' | 'T' | 'J';
    rightCode: 'I' | 'N' | 'F' | 'P';
    leftLabel: { en: string; ar: string };
    rightLabel: { en: string; ar: string };
  }
> = {
  ei: {
    leftCode: 'E',
    rightCode: 'I',
    leftLabel: { en: 'Extraversion (E)', ar: 'الانبساط (E)' },
    rightLabel: { en: 'Introversion (I)', ar: 'الانطواء (I)' },
  },
  sn: {
    leftCode: 'S',
    rightCode: 'N',
    leftLabel: { en: 'Sensing (S)', ar: 'الحس والواقع (S)' },
    rightLabel: { en: 'Intuition (N)', ar: 'الحدس والرؤية (N)' },
  },
  tf: {
    leftCode: 'T',
    rightCode: 'F',
    leftLabel: { en: 'Thinking (T)', ar: 'التفكير المنطقي (T)' },
    rightLabel: { en: 'Feeling (F)', ar: 'القيم والمشاعر (F)' },
  },
  jp: {
    leftCode: 'J',
    rightCode: 'P',
    leftLabel: { en: 'Judging (J)', ar: 'الحسم والتنظيم (J)' },
    rightLabel: { en: 'Perceiving (P)', ar: 'المرونة والاستكشاف (P)' },
  },
};

export function calculateQuizResult(answers: Record<number, ChoiceKey>): QuizResult {
  const totals: Record<AxisKey, { left: number; right: number }> = {
    ei: { left: 0, right: 0 },
    sn: { left: 0, right: 0 },
    tf: { left: 0, right: 0 },
    jp: { left: 0, right: 0 },
  };

  for (const question of QUIZ_QUESTIONS) {
    const choice = answers[question.id];
    if (!choice) continue;
    const weights = question.options[choice]?.weights;
    if (!weights) continue;

    (['ei', 'sn', 'tf', 'jp'] as AxisKey[]).forEach((axis) => {
      const delta = weights[axis] ?? 0;
      if (delta > 0) totals[axis].left += delta;
      else if (delta < 0) totals[axis].right += Math.abs(delta);
    });
  }

  const axes: AxisScore[] = (['ei', 'sn', 'tf', 'jp'] as AxisKey[]).map((axis) => {
    const meta = AXIS_META[axis];
    const sum = totals[axis].left + totals[axis].right;
    const rawLeft = sum > 0 ? Math.round((totals[axis].left / sum) * 100) : 50;
    const leftPercent = Math.min(96, Math.max(4, rawLeft));
    const rightPercent = 100 - leftPercent;
    const winner = totals[axis].left >= totals[axis].right ? meta.leftCode : meta.rightCode;

    return {
      axis,
      leftCode: meta.leftCode,
      rightCode: meta.rightCode,
      leftLabel: meta.leftLabel,
      rightLabel: meta.rightLabel,
      leftPercent,
      rightPercent,
      winner,
    };
  });

  const mbtiCode = axes.map((a) => a.winner).join('') as MBTICode;

  return {
    version: 2,
    mbtiCode,
    axes,
    answers,
    completedAt: new Date().toISOString(),
  };
}

export function generateShareText(result: QuizResult, lang: Language): string {
  const profile = ARCHETYPES_16[result.mbtiCode];
  const isAr = lang === 'ar';

  const header = isAr
    ? `بوصلة الشخصية — ${result.mbtiCode} | ${profile.title.ar}`
    : `Personality Compass — ${result.mbtiCode} | ${profile.title.en}`;

  const tagline = isAr ? profile.tagline.ar : profile.tagline.en;

  const axisLines = result.axes
    .map((a) => {
      const winnerLbl = a.winner === a.leftCode ? (isAr ? a.leftLabel.ar : a.leftLabel.en) : (isAr ? a.rightLabel.ar : a.rightLabel.en);
      const winnerPct = a.winner === a.leftCode ? a.leftPercent : a.rightPercent;
      return `• ${winnerLbl}: ${winnerPct}%`;
    })
    .join('\n');

  const strengths = (isAr ? profile.strengths.ar : profile.strengths.en)
    .map((s) => `  - ${s}`)
    .join('\n');

  return [
    header,
    tagline,
    '',
    isAr ? 'توزيع الأبعاد:' : 'Trait Axes:',
    axisLines,
    '',
    isAr ? 'أبرز نقاط القوة:' : 'Top Strengths:',
    strengths,
    '',
    'yashoo.me/quiz',
  ].join('\n');
}
