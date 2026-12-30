export interface ThanawyaCohort {
  year: string;
  label: string;
  title: string;
  dataUrl: string | null;
  available: boolean;
  upcomingNote?: string;
}

export const THANAWYA_COHORTS: ThanawyaCohort[] = [
  {
    year: '2026',
    label: '2026',
    title: 'نتيجة الثانوية العامة 2026',
    dataUrl: '/thanawya/archive-2026.gz',
    available: true,
  },
  {
    year: '2027',
    label: '2027',
    title: 'نتيجة الثانوية العامة 2027',
    dataUrl: null,
    available: false,
    upcomingNote: 'سيتم إضافة أرشيف دفعة 2027 فور صدور النتائج الرسمية بإذن الله.',
  },
];
