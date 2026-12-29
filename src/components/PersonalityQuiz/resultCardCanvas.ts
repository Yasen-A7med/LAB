import type { Language, QuizResult } from './types';
import { ARCHETYPES_16 } from './quizData';
import { DEEP_PROFILES_16 } from './deepProfiles';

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
  const deep = DEEP_PROFILES_16[result.mbtiCode];
  const isAr = lang === 'ar';
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Twilight Observatory Background
  const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
  bg.addColorStop(0, '#120D24');
  bg.addColorStop(0.5, '#1B1436');
  bg.addColorStop(1, '#0F0A1F');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1350);

  // Soft Aurora Glows
  const glow1 = ctx.createRadialGradient(240, 220, 10, 240, 220, 420);
  glow1.addColorStop(0, 'rgba(244,114,182,0.18)');
  glow1.addColorStop(1, 'rgba(244,114,182,0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, 1080, 1350);

  const glow2 = ctx.createRadialGradient(840, 1080, 10, 840, 1080, 420);
  glow2.addColorStop(0, 'rgba(251,191,36,0.14)');
  glow2.addColorStop(1, 'rgba(251,191,36,0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, 1080, 1350);

  // Outer Frame
  ctx.strokeStyle = 'rgba(251,191,36,0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(56, 56, 968, 1238);
  ctx.strokeStyle = 'rgba(244,114,182,0.22)';
  ctx.lineWidth = 1;
  ctx.strokeRect(72, 72, 936, 1206);

  // Header Label
  ctx.fillStyle = '#FBBF24';
  ctx.font = '600 22px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(
    isAr ? 'بوصلة الشخصية  •  مرصد التحليل' : 'PERSONALITY COMPASS  •  OBSERVATORY',
    540,
    136
  );

  // Big 4-letter MBTI code
  ctx.fillStyle = '#F472B6';
  ctx.font = '700 132px Georgia, "Cairo", serif';
  ctx.fillText(result.mbtiCode, 540, 294);

  // Archetype Title
  ctx.fillStyle = '#FDF2F8';
  ctx.font = '700 44px Georgia, "Cairo", serif';
  ctx.fillText(isAr ? profile.title.ar : profile.title.en, 540, 364);

  // Tagline
  ctx.fillStyle = '#C4B5FD';
  ctx.font = '500 25px "Cairo", "Inter", sans-serif';
  const tagLines = wrapLines(ctx, isAr ? profile.tagline.ar : profile.tagline.en, 820);
  tagLines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, 540, 420 + i * 36));

  // 4 Axis Bars
  let barY = 532;
  for (const axis of result.axes) {
    const leftTxt = `${axis.leftCode} ${axis.leftPercent}%`;
    const rightTxt = `${axis.rightPercent}% ${axis.rightCode}`;

    ctx.fillStyle = axis.winner === axis.leftCode ? '#FBBF24' : '#9486C2';
    ctx.font = '700 23px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(leftTxt, 120, barY);

    ctx.fillStyle = axis.winner === axis.rightCode ? '#F472B6' : '#9486C2';
    ctx.textAlign = 'right';
    ctx.fillText(rightTxt, 960, barY);

    const trackY = barY + 18;
    ctx.fillStyle = '#2A2050';
    ctx.fillRect(120, trackY, 840, 20);

    ctx.fillStyle = axis.winner === axis.leftCode ? '#FBBF24' : '#F472B6';
    const fillW = Math.round((axis.leftPercent / 100) * 840);
    ctx.fillRect(120, trackY, fillW, 20);

    barY += 98;
  }

  // Strengths
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FBBF24';
  ctx.font = '700 22px ui-monospace, Menlo, monospace';
  ctx.fillText(isAr ? 'أبرز نقاط القوة' : 'NATURAL STRENGTHS', 540, 960);

  const strengths = isAr ? deep.strengths.ar : deep.strengths.en;
  ctx.fillStyle = '#F5F3FF';
  ctx.font = '500 24px "Cairo", "Inter", sans-serif';
  strengths.slice(0, 3).forEach((s, i) => {
    const wrapped = wrapLines(ctx, `✦ ${s}`, 820);
    ctx.fillText(wrapped[0], 540, 1018 + i * 48);
  });

  // Footer
  ctx.fillStyle = '#A78BFA';
  ctx.font = '600 22px ui-monospace, Menlo, monospace';
  ctx.fillText('yashoo.me/quiz', 540, 1236);

  const url = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = `personality-compass-${result.mbtiCode.toLowerCase()}.png`;
  a.click();
}
