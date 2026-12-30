import type { Record4 } from '../types';

export const THANAWYA_MAX_SCORE = 320;
export const THANAWYA_PASS_THRESHOLD = 160;
export const THANAWYA_HONOR_PCT = 85;

export type ThanawyaStatusKind = 'passed' | 'second_round' | 'failed' | 'absent' | 'other';

export interface AnalyzedStudentRecord {
  seat: string;
  name: string;
  caseName: string;
  statusKind: ThanawyaStatusKind;
  hasScore: boolean;
  scoreNum: number | null;
  scoreDisplay: string;
  isPartialTrack: boolean;
  isFullTrackScore: boolean;
  percNum: number | null;
  percFormatted: string | null;
  isHonor: boolean;
  deltaFromPass: number | null;
  statusExplanation: string | null;
  shortNote: string | null;
}

export function cleanStudentName(raw: string): string {
  if (!raw) return '';
  return raw.includes('_x000D_') ? raw.replace(/_x000D_/g, '').trim() : raw;
}

export function getStatusKind(caseName: string): ThanawyaStatusKind {
  if (caseName.includes('ناجح')) return 'passed';
  if (caseName.includes('دور ثان')) return 'second_round';
  if (caseName.includes('راسب') || caseName.includes('رسب')) return 'failed';
  if (caseName.includes('غياب')) return 'absent';
  return 'other';
}

export function analyzeStudentRecord(rec: Record4, casesList: string[]): AnalyzedStudentRecord {
  const seat = rec[0];
  const name = cleanStudentName(rec[1]);
  const rawScore = (rec[2] || '').trim();
  const caseName = casesList[rec[3]] || '';
  const statusKind = getStatusKind(caseName);

  const parsed = rawScore !== '' ? parseFloat(rawScore) : NaN;
  const hasScore = rawScore !== '' && !Number.isNaN(parsed);
  const scoreNum = hasScore ? parsed : null;

  const isPartialTrack = statusKind === 'passed' && hasScore && scoreNum! < THANAWYA_PASS_THRESHOLD;
  const isFullTrackScore = hasScore && !isPartialTrack;

  const percNum = isFullTrackScore
    ? Math.min(100, Math.max(0, (scoreNum! / THANAWYA_MAX_SCORE) * 100))
    : null;
  const percFormatted = percNum !== null ? percNum.toFixed(2) : null;
  const isHonor =
    statusKind === 'passed' &&
    isFullTrackScore &&
    percNum !== null &&
    percNum >= THANAWYA_HONOR_PCT;

  const deltaFromPass = isFullTrackScore ? Math.round((scoreNum! - THANAWYA_PASS_THRESHOLD) * 10) / 10 : null;

  let scoreDisplay: string;
  if (hasScore) {
    scoreDisplay = rawScore;
  } else if (statusKind === 'absent') {
    scoreDisplay = 'غياب كلي';
  } else {
    scoreDisplay = 'غير مسجل';
  }

  let statusExplanation: string | null = null;
  let shortNote: string | null = null;

  if (statusKind === 'second_round' && hasScore && scoreNum! >= THANAWYA_PASS_THRESHOLD) {
    statusExplanation =
      'حصل الطالب على مجموع يتجاوز الحد الأدنى للنجاح (160 من 320)، لكنه مُصنَّف رسمياً «دور ثانٍ» بسبب رسوب أو غياب في مادة أو مادتين (قد تكون من المواد غير المضافة للمجموع مثل التربية الدينية أو الوطنية أو اللغة الثانية)، لذا لا تُمنح له شارة التفوق الأكاديمي في الدور الأول.';
    shortNote = 'مادة/مادتان غير مجتازة';
  } else if (statusKind === 'failed' && hasScore && scoreNum! >= THANAWYA_PASS_THRESHOLD) {
    statusExplanation =
      'رغم تجاوز المجموع المسجل 160 درجة من 320، فإن التصنيف الرسمي هو «راسب دور أول» نتيجة عدم اجتياز أكثر من مادتين أو حالة غياب/إلغاء امتحان في مواد أساسية أو غير مضافة للمجموع.';
    shortNote = 'عدم اجتياز مواد';
  } else if (isPartialTrack) {
    statusExplanation =
      'سجل نجاح بمجموع أقل من 160: يُشير هذا النمط في بيانات 2026 إلى طلاب النظام الجزئي أو المواد القومية (مثل طلاب المدارس الدولية الممتحنين في مواد محددة فقط)، لذلك لا يُحسب المجموع كنسبة من 320 حتى لا تظهر نسبة مضللة.';
    shortNote = 'مواد قومية / نظام جزئي';
  } else if (statusKind === 'absent') {
    statusExplanation = 'تم تسجيل حالة غياب كلي عن امتحانات الدور الأول في الأرشيف الرسمي، ولا توجد درجة إجمالية مسجلة.';
  } else if (!hasScore) {
    statusExplanation =
      'لم تُدرج درجة رقمية لهذا السجل في الملف الرسمي المنشور لدفعة 2026، رغم وجود حالة القيد الرسمية المسجلة أعلاه.';
  }

  return {
    seat,
    name,
    caseName,
    statusKind,
    hasScore,
    scoreNum,
    scoreDisplay,
    isPartialTrack,
    isFullTrackScore,
    percNum,
    percFormatted,
    isHonor,
    deltaFromPass,
    statusExplanation,
    shortNote,
  };
}

export function formatCopyText(rec: Record4, casesList: string[], year: string): string {
  const meta = analyzeStudentRecord(rec, casesList);
  let scoreLine: string;
  if (meta.isFullTrackScore && meta.percFormatted) {
    scoreLine = `${meta.scoreDisplay} / ${THANAWYA_MAX_SCORE} (${meta.percFormatted}%)`;
  } else if (meta.isPartialTrack) {
    scoreLine = `${meta.scoreDisplay} (مواد قومية / نظام جزئي)`;
  } else {
    scoreLine = meta.scoreDisplay;
  }

  return `🎓 نتيجة الثانوية العامة ${year}\n👤 الطالب: ${meta.name}\n🔢 رقم الجلوس: ${meta.seat}\n📊 المجموع: ${scoreLine}\n📌 الحالة: ${meta.caseName}`;
}

export function formatShareText(rec: Record4, casesList: string[], year: string): string {
  return formatCopyText(rec, casesList, year);
}
