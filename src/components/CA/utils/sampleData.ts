import type { CertificateElement, CertificateTemplate, SheetData } from '../types';

export const BILINGUAL_SAMPLE_TEMPLATE_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="%23090d08" />
      <stop offset="50%" stop-color="%23121810" />
      <stop offset="100%" stop-color="%23060805" />
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="%23eaff82" />
      <stop offset="50%" stop-color="%23fbbf24" />
      <stop offset="100%" stop-color="%23eaff82" />
    </linearGradient>
  </defs>
  <rect width="1920" height="1080" fill="url(%23bg)" />
  <rect x="44" y="44" width="1832" height="992" rx="22" fill="none" stroke="url(%23accent)" stroke-width="4" opacity="0.72" />
  <rect x="68" y="68" width="1784" height="944" rx="14" fill="none" stroke="%23eaff82" stroke-width="1" opacity="0.22" />
  <path d="M112,112 L212,112 L212,212" fill="none" stroke="%23eaff82" stroke-width="6" />
  <path d="M1808,112 L1708,112 L1708,212" fill="none" stroke="%23eaff82" stroke-width="6" />
  <path d="M112,968 L212,968 L212,868" fill="none" stroke="%23eaff82" stroke-width="6" />
  <path d="M1808,968 L1708,968 L1708,868" fill="none" stroke="%23eaff82" stroke-width="6" />
  <text x="960" y="185" font-family="sans-serif" font-size="24" font-weight="600" letter-spacing="8" fill="%23eaff82" text-anchor="middle">CERTIFICATE OF EXCELLENCE  •  شهادة تقدير</text>
  <text x="960" y="255" font-family="sans-serif" font-size="52" font-weight="700" fill="%23eef4df" text-anchor="middle">AWARD OF RECOGNITION</text>
  <line x1="680" y1="292" x2="1240" y2="292" stroke="url(%23accent)" stroke-width="2.5" opacity="0.85" />
  <text x="960" y="365" font-family="sans-serif" font-size="22" fill="%23939c88" text-anchor="middle">PROUDLY PRESENTED TO  |  تُمنح هذه الشهادة بكل فخر إلى</text>
  <line x1="420" y1="620" x2="1500" y2="620" stroke="%233f4936" stroke-width="1.5" />
  <line x1="250" y1="900" x2="620" y2="900" stroke="%233f4936" stroke-width="2" />
  <text x="435" y="942" font-family="sans-serif" font-size="18" fill="%23939c88" text-anchor="middle">DATE  •  التاريخ</text>
  <line x1="1300" y1="900" x2="1670" y2="900" stroke="%233f4936" stroke-width="2" />
  <text x="1485" y="942" font-family="sans-serif" font-size="18" fill="%23939c88" text-anchor="middle">ORGANIZATION  •  الجهة المانحة</text>
</svg>`;

export function getSampleTemplate(): CertificateTemplate {
  return {
    name: 'Bilingual_Yashoo_Sample.svg',
    src: BILINGUAL_SAMPLE_TEMPLATE_SVG,
    width: 1920,
    height: 1080,
    aspectRatio: 1920 / 1080,
  };
}

export function getSampleSheetData(): SheetData {
  const rows: Record<string, string>[] = [
    {
      A: 'سلمى محمود | Salma Mahmoud',
      B: 'AI Systems Track Lead',
      C: '2026-12-29',
      D: 'Yashoo Engineering LAB',
      E: 'YL-2026-001',
    },
    {
      A: 'Tariq Hassan',
      B: 'Full-Stack Architect',
      C: '2026-12-29',
      D: 'Yashoo Engineering LAB',
      E: 'YL-2026-002',
    },
    {
      A: 'نور إبراهيم | Nour Ibrahim',
      B: 'Embedded Robotics Fellow',
      C: '2026-12-29',
      D: 'Yashoo Engineering LAB',
      E: 'YL-2026-003',
    },
    {
      A: 'Karim Adel',
      B: 'Product Design Specialist',
      C: '2026-12-29',
      D: 'Yashoo Engineering LAB',
      E: 'YL-2026-004',
    },
    {
      A: 'مريم طارق | Mariam Tarek',
      B: 'Cloud Operations Engineer',
      C: '2026-12-29',
      D: 'Yashoo Engineering LAB',
      E: 'YL-2026-005',
    },
  ];

  return {
    fileName: 'Sample_Bilingual_5_Recipients.csv',
    columns: [
      { letter: 'A', index: 0, headerName: 'Full Name', sampleValues: rows.slice(0, 3).map((r) => r.A) },
      { letter: 'B', index: 1, headerName: 'Role / Title', sampleValues: rows.slice(0, 3).map((r) => r.B) },
      { letter: 'C', index: 2, headerName: 'Date', sampleValues: rows.slice(0, 3).map((r) => r.C) },
      { letter: 'D', index: 3, headerName: 'Organization', sampleValues: rows.slice(0, 3).map((r) => r.D) },
      { letter: 'E', index: 4, headerName: 'Certificate ID', sampleValues: rows.slice(0, 3).map((r) => r.E) },
    ],
    rows,
    totalRows: rows.length,
  };
}

export function getDefaultSampleElements(): CertificateElement[] {
  return [
    {
      id: 'el-name',
      type: 'text',
      columnLetter: 'A',
      label: 'Full Name',
      x: 10,
      y: 41,
      width: 80,
      height: 12,
      fontFamily: 'Cairo',
      fontSize: 54,
      fontWeight: '700',
      fontStyle: 'normal',
      color: '#eaff82',
      align: 'center',
      direction: 'auto',
      lineHeight: 1.2,
      letterSpacing: 0,
      sampleText: 'سلمى محمود | Salma Mahmoud',
    },
    {
      id: 'el-role',
      type: 'text',
      columnLetter: 'B',
      label: 'Role / Title',
      x: 20,
      y: 62,
      width: 60,
      height: 7,
      fontFamily: 'Inter',
      fontSize: 30,
      fontWeight: '600',
      fontStyle: 'normal',
      color: '#eef4df',
      align: 'center',
      direction: 'auto',
      lineHeight: 1.2,
      letterSpacing: 0,
      sampleText: 'AI Systems Track Lead',
    },
    {
      id: 'el-date',
      type: 'text',
      columnLetter: 'C',
      label: 'Date',
      x: 13,
      y: 77,
      width: 20,
      height: 6,
      fontFamily: 'Inter',
      fontSize: 22,
      fontWeight: '500',
      fontStyle: 'normal',
      color: '#cbd3be',
      align: 'center',
      direction: 'ltr',
      lineHeight: 1.2,
      letterSpacing: 0,
      sampleText: '2026-12-29',
    },
    {
      id: 'el-org',
      type: 'text',
      columnLetter: 'D',
      label: 'Organization',
      x: 66,
      y: 77,
      width: 22,
      height: 6,
      fontFamily: 'Inter',
      fontSize: 22,
      fontWeight: '600',
      fontStyle: 'normal',
      color: '#cbd3be',
      align: 'center',
      direction: 'auto',
      lineHeight: 1.2,
      letterSpacing: 0,
      sampleText: 'Yashoo Engineering LAB',
    },
    {
      id: 'el-id',
      type: 'text',
      columnLetter: 'E',
      label: 'Certificate ID',
      x: 40,
      y: 88,
      width: 20,
      height: 5,
      fontFamily: 'Inter',
      fontSize: 18,
      fontWeight: '500',
      fontStyle: 'normal',
      color: '#939c88',
      align: 'center',
      direction: 'ltr',
      lineHeight: 1.2,
      letterSpacing: 1,
      sampleText: 'YL-2026-001',
    },
  ];
}
