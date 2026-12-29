import type { CertificateElement, CertificateTemplate, SheetData } from '../types';

export const BILINGUAL_SAMPLE_TEMPLATE_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="%23FFFDF9" />
      <stop offset="50%" stop-color="%23F8F6F0" />
      <stop offset="100%" stop-color="%23F2EFE6" />
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="%234F46E5" />
      <stop offset="50%" stop-color="%23D97706" />
      <stop offset="100%" stop-color="%234F46E5" />
    </linearGradient>
  </defs>
  <rect width="1920" height="1080" fill="url(%23bg)" />
  <rect x="44" y="44" width="1832" height="992" rx="18" fill="none" stroke="url(%23accent)" stroke-width="5" opacity="0.88" />
  <rect x="70" y="70" width="1780" height="940" rx="10" fill="none" stroke="%23D97706" stroke-width="1.5" opacity="0.45" />
  <path d="M108,108 L208,108 M108,108 L108,208" fill="none" stroke="%234F46E5" stroke-width="6" />
  <path d="M1812,108 L1712,108 M1812,108 L1812,208" fill="none" stroke="%234F46E5" stroke-width="6" />
  <path d="M108,972 L208,972 M108,972 L108,872" fill="none" stroke="%234F46E5" stroke-width="6" />
  <path d="M1812,972 L1712,972 M1812,972 L1812,872" fill="none" stroke="%234F46E5" stroke-width="6" />
  <circle cx="960" cy="145" r="24" fill="%234F46E5" opacity="0.1" />
  <circle cx="960" cy="145" r="10" fill="%23D97706" />
  <text x="960" y="218" font-family="Georgia, serif" font-size="24" font-weight="600" letter-spacing="7" fill="%234F46E5" text-anchor="middle">CERTIFICATE OF EXCELLENCE  •  شهادة تقدير</text>
  <text x="960" y="290" font-family="Georgia, serif" font-size="54" font-weight="700" fill="%231E1B4B" text-anchor="middle">AWARD OF RECOGNITION</text>
  <line x1="680" y1="326" x2="1240" y2="326" stroke="url(%23accent)" stroke-width="2.5" opacity="0.85" />
  <text x="960" y="388" font-family="sans-serif" font-size="22" fill="%2364748B" text-anchor="middle">PROUDLY PRESENTED TO  |  تُمنح هذه الشهادة بكل فخر إلى</text>
  <line x1="420" y1="628" x2="1500" y2="628" stroke="%23CBD5E1" stroke-width="2" />
  <line x1="250" y1="900" x2="620" y2="900" stroke="%2394A3B8" stroke-width="2" />
  <text x="435" y="942" font-family="sans-serif" font-size="18" fill="%2364748B" text-anchor="middle">DATE  •  التاريخ</text>
  <line x1="1300" y1="900" x2="1670" y2="900" stroke="%2394A3B8" stroke-width="2" />
  <text x="1485" y="942" font-family="sans-serif" font-size="18" fill="%2364748B" text-anchor="middle">ORGANIZATION  •  الجهة المانحة</text>
</svg>`;

export function getSampleTemplate(): CertificateTemplate {
  return {
    name: 'Bilingual_Print_Studio_Sample.svg',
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
      color: '#1E1B4B',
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
      color: '#4F46E5',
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
      fontWeight: '600',
      fontStyle: 'normal',
      color: '#334155',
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
      color: '#334155',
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
      fontWeight: '600',
      fontStyle: 'normal',
      color: '#D97706',
      align: 'center',
      direction: 'ltr',
      lineHeight: 1.2,
      letterSpacing: 1,
      sampleText: 'YL-2026-001',
    },
  ];
}
