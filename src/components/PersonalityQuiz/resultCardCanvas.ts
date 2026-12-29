import type { Language, QuizResult } from './types';
import { ARCHETYPES_16 } from './quizData';

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function downloadResultCardPng(result: QuizResult, lang: Language): void {
  const profile = ARCHETYPES_16[result.mbtiCode];
  const isAr = lang === 'ar';
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Obsidian background
  ctx.fillStyle = '#050604';
  ctx.fillRect(0, 0, 1080, 1350);

  // Subtle grid
  ctx.strokeStyle = 'rgba(234,255,130,0.05)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1080; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1350);
    ctx.stroke();
  }
  for (let y = 0; y <= 1350; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1080, y);
    ctx.stroke();
  }

  // Outer card frame
  ctx.strokeStyle = profile.accentColor;
  ctx.lineWidth = 4;
  ctx.strokeRect(56, 56, 968, 1238);

  // Header label
  ctx.fillStyle = '#eaff82';
  ctx.font = '600 24px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(isAr ? 'بوصلة الشخصية // YASHOO LAB' : 'PERSONALITY COMPASS // YASHOO LAB', 540, 132);

  // Big 4-letter MBTI code
  ctx.fillStyle = profile.accentColor;
  ctx.font = '800 132px "Cairo", "Inter", sans-serif';
  ctx.fillText(result.mbtiCode, 540, 290);

  // Archetype Title
  ctx.fillStyle = '#eef4df';
  ctx.font = '700 44px "Cairo", "Inter", sans-serif';
  ctx.fillText(isAr ? profile.title.ar : profile.title.en, 540, 360);

  // Tagline
  ctx.fillStyle = '#939c88';
  ctx.font = '500 26px "Cairo", "Inter", sans-serif';
  const tagLines = wrapLines(ctx, isAr ? profile.tagline.ar : profile.tagline.en, 820);
  tagLines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, 540, 415 + i * 36));

  // 4 Axis Bars
  let barY = 530;
  ctx.textAlign = 'left';
  for (const axis of result.axes) {
    const leftTxt = `${axis.leftCode} ${axis.leftPercent}%`;
    const rightTxt = `${axis.rightPercent}% ${axis.rightCode}`;

    ctx.fillStyle = axis.winner === axis.leftCode ? '#eaff82' : '#939c88';
    ctx.font = '700 24px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(leftTxt, 120, barY);

    ctx.fillStyle = axis.winner === axis.rightCode ? profile.accentColor : '#939c88';
    ctx.textAlign = 'right';
    ctx.fillText(rightTxt, 960, barY);

    // Track
    const trackY = barY + 18;
    ctx.fillStyle = '#1b2217';
    ctx.fillRect(120, trackY, 840, 22);

    // Fill left
    ctx.fillStyle = axis.winner === axis.leftCode ? '#eaff82' : profile.accentColor;
    const fillW = Math.round((axis.leftPercent / 100) * 840);
    ctx.fillRect(120, trackY, fillW, 22);

    barY += 100;
  }

  // Strengths
  ctx.textAlign = 'center';
  ctx.fillStyle = '#eaff82';
  ctx.font = '700 24px ui-monospace, Menlo, monospace';
  ctx.fillText(isAr ? 'أبرز نقاط القوة' : 'TOP STRENGTHS', 540, 965);

  const strengths = isAr ? profile.strengths.ar : profile.strengths.en;
  ctx.fillStyle = '#eef4df';
  ctx.font = '500 26px "Cairo", "Inter", sans-serif';
  strengths.slice(0, 3).forEach((s, i) => {
    ctx.fillText(`• ${s}`, 540, 1020 + i * 48);
  });

  // Footer
  ctx.fillStyle = '#939c88';
  ctx.font = '600 22px ui-monospace, Menlo, monospace';
  ctx.fillText('yashoo.me/quiz', 540, 1245);

  const url = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = `personality-compass-${result.mbtiCode.toLowerCase()}.png`;
  a.click();
}
