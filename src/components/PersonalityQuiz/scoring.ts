import type { AxisKey, AxisScore, ChoiceKey, Language, MBTICode, QuizResult } from './types';
import { ARCHETYPES_16, QUIZ_QUESTIONS } from './quizData';
import { DEEP_PROFILES_16 } from './deepProfiles';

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

export function getAxisInterpretation(axis: AxisScore, lang: Language): string {
  const isAr = lang === 'ar';
  const winnerPct = axis.winner === axis.leftCode ? axis.leftPercent : axis.rightPercent;
  const isBalanced = winnerPct <= 55;
  const isStrong = winnerPct >= 70;

  const strengthWord = isAr
    ? isStrong
      ? 'ميل واضح وقوي'
      : isBalanced
        ? 'توازن مرن بين القطبين'
        : 'ميل متوسط وواضح'
    : isStrong
      ? 'Strong lean'
      : isBalanced
        ? 'Balanced blend'
        : 'Clear preference';

  const copy: Record<AxisScore['winner'], { en: string; ar: string }> = {
    E: {
      en: isBalanced
        ? 'You recharge with people yet handle solo focus comfortably when deadlines demand it.'
        : 'Talking ideas out with others fuels your energy.',
      ar: isBalanced
        ? 'تستمد طاقتك من التفاعل مع الآخرين، وتبقى قادراً على التركيز الفردي وقت الحاجة.'
        : 'مشاركة الأفكار والعمل المباشر مع الآخرين يمنحانك طاقة ووضوحاً أكبر.',
    },
    I: {
      en: isBalanced
        ? 'Quiet processing comes first, though you step comfortably into group energy when a project needs it.'
        : 'Deep uninterrupted focus and a few trusted people restore your clarity far faster than crowds.',
      ar: isBalanced
        ? 'تفضّل التفكير الهادئ أولاً، لكنك تندمج بسهولة في العمل الجماعي حين يتطلب الموقف.'
        : 'التركيز العميق والمساحات الهادئة والدوائر المحدودة الموثوقة تعيد إليك وضوحك أسرع من الزحام.',
    },
    S: {
      en: isBalanced
        ? 'Real facts anchor your choices, while you stay open to broader possibilities ahead.'
        : 'Concrete evidence, practical steps, and testable details come first for you.',
      ar: isBalanced
        ? 'ترتكز على الحقائق الملموسة مع انفتاح واضح على الاحتمالات المستقبلية.'
        : 'تثق بالأدلة الواضحة والخطوات العملية والتفاصيل القابلة للاختبار المباشر.',
    },
    N: {
      en: isBalanced
        ? 'Big-picture patterns matter, anchored by practical ground limits.'
        : 'Patterns, hidden meaning, and long-horizon options jump out before the fine print.',
      ar: isBalanced
        ? 'تربط الأنماط الكبرى بالواقع دون أن تغفل التفاصيل العملية على الأرض.'
        : 'يلتقط ذهنك الأنماط والمعاني البعيدة والاحتمالات المستقبلية قبل الدخول في التفاصيل.',
    },
    T: {
      en: isBalanced
        ? 'Logic and human impact both get a seat when you weigh a tough decision.'
        : 'Fairness and honest evidence guide your calls, even in tense conversations.',
      ar: isBalanced
        ? 'توازن بين المنطق الموضوعي وأثر القرار على الناس من حولك.'
        : 'العدالة والاتساق والدليل الصريح تحكم قراراتك حتى حين تتوتر النقاشات.',
    },
    F: {
      en: isBalanced
        ? 'Values and people matter deeply alongside clear reasoning.'
        : 'Human dignity, emotional nuance, and personal integrity carry heavy weight whenever you evaluate options.',
      ar: isBalanced
        ? 'تراعي القيم والأثر الإنساني دون التخلي عن التحليل المنطقي الواضح.'
        : 'الكرامة الإنسانية وحساسية الموقف والنزاهة الشخصية تمثل وزناً أساسياً في تقييمك للخيارات.',
    },
    J: {
      en: isBalanced
        ? 'Clear checkpoints keep you calm, with room to adjust when better data shows up.'
        : 'Clear plans bring peace of mind.',
      ar: isBalanced
        ? 'تفضّل نقاط متابعة واضحة لكنك تحتفظ بمرونة للتعديل حين تظهر معطيات أفضل.'
        : 'القرارات المحسومة والمسؤوليات الواضحة وإنهاء الأساسيات مبكراً تمنحك راحة حقيقية.',
    },
    P: {
      en: isBalanced
        ? 'You stay flexible while exploring, then close loops cleanly once priorities lock.'
        : 'Open options, quick adjustments, and iterative discovery keep your best work moving.',
      ar: isBalanced
        ? 'تتحرك بمرونة أثناء الاستكشاف وتُغلق المهام بانضباط حين تثبت الأولويات.'
        : 'إبقاء الخيارات مفتوحة والتعديل السريع والاكتشاف التدريجي هي بيئتك الأفضل للإنتاج.',
    },
  };

  return `${strengthWord} (${winnerPct}%): ${isAr ? copy[axis.winner].ar : copy[axis.winner].en}`;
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
      const winnerLbl =
        a.winner === a.leftCode
          ? isAr
            ? a.leftLabel.ar
            : a.leftLabel.en
          : isAr
            ? a.rightLabel.ar
            : a.rightLabel.en;
      const winnerPct = a.winner === a.leftCode ? a.leftPercent : a.rightPercent;
      return `• ${winnerLbl}: ${winnerPct}%`;
    })
    .join('\n');

  return [header, tagline, '', axisLines, '', 'yashoo.me/quiz'].join('\n');
}

export function generateFullReportText(result: QuizResult, lang: Language): string {
  const profile = ARCHETYPES_16[result.mbtiCode];
  const deep = DEEP_PROFILES_16[result.mbtiCode];
  const isAr = lang === 'ar';

  const arBadge: Record<ChoiceKey, string> = { A: 'أ', B: 'ب', C: 'ج', D: 'د' };

  const axisSection = result.axes
    .map((axis) => {
      const leftLbl = isAr ? axis.leftLabel.ar : axis.leftLabel.en;
      const rightLbl = isAr ? axis.rightLabel.ar : axis.rightLabel.en;
      const interpretation = getAxisInterpretation(axis, lang);
      return `• ${leftLbl} ${axis.leftPercent}% ↔ ${axis.rightPercent}% ${rightLbl}\n  ${interpretation}`;
    })
    .join('\n');

  const strengthsList = (isAr ? deep.strengths.ar : deep.strengths.en)
    .map((s) => `- ${s}`)
    .join('\n');

  const blindSpotsList = (isAr ? deep.blindSpotsAndTriggers.ar : deep.blindSpotsAndTriggers.en)
    .map((b) => `- ${b}`)
    .join('\n');

  const roadmapList = (isAr ? deep.growthRoadmap.ar : deep.growthRoadmap.en)
    .map((g, i) => `${i + 1}. ${g}`)
    .join('\n');

  const answersLog = QUIZ_QUESTIONS.map((q) => {
    const key = result.answers[q.id];
    const opt = key ? q.options[key] : null;
    const label = key ? (isAr ? arBadge[key] : key) : '—';
    const qText = isAr ? q.scenario.ar : q.scenario.en;
    const aText = opt ? (isAr ? opt.ar : opt.en) : isAr ? 'غير مجاب' : 'Unanswered';
    return `Q${q.id}: ${qText}\n   -> [${label}] ${aText}`;
  }).join('\n\n');

  if (isAr) {
    return [
      `=== تقرير بوصلة الشخصية الشامل (MBTI) ===`,
      `النمط: ${result.mbtiCode} — ${profile.title.ar}`,
      `الشعار: ${profile.tagline.ar}`,
      `التاريخ: ${new Date(result.completedAt).toLocaleDateString('ar-EG')}`,
      '',
      `--- الصورة النفسية العامة ---`,
      profile.summary.ar,
      '',
      `--- توزيع الأبعاد الأربعة وتفسيرها ---`,
      axisSection,
      '',
      `--- كيف تفكر وتتخذ قراراتك ---`,
      deep.howYouThinkAndDecide.ar,
      '',
      `--- نقاط القوة والميزة الطبيعية ---`,
      strengthsList,
      '',
      `--- النقاط العمياء ومحفزات الضغط ---`,
      blindSpotsList,
      '',
      `--- التواصل والعلاقات والعمل الجماعي ---`,
      deep.communicationAndTeam.ar,
      '',
      `--- خارطة النمو العملية ---`,
      roadmapList,
      '',
      `=== سجل الإجابات الكامل (${QUIZ_QUESTIONS.length}/${QUIZ_QUESTIONS.length}) ===`,
      answersLog,
      '',
      `yashoo.me/quiz`,
    ].join('\n');
  }

  return [
    `=== Personality Compass Full Report (MBTI) ===`,
    `Archetype: ${result.mbtiCode} — ${profile.title.en}`,
    `Tagline: ${profile.tagline.en}`,
    `Completed: ${new Date(result.completedAt).toISOString().slice(0, 10)}`,
    '',
    `--- Core Portrait ---`,
    profile.summary.en,
    '',
    `--- 4-Axis Breakdown & Interpretation ---`,
    axisSection,
    '',
    `--- How You Think & Decide ---`,
    deep.howYouThinkAndDecide.en,
    '',
    `--- Core Strengths & Natural Edge ---`,
    strengthsList,
    '',
    `--- Blind Spots & Stress Triggers ---`,
    blindSpotsList,
    '',
    `--- Communication, Relationships & Team Dynamics ---`,
    deep.communicationAndTeam.en,
    '',
    `--- Practical Growth Roadmap ---`,
    roadmapList,
    '',
    `=== Complete Answers Log (${QUIZ_QUESTIONS.length}/${QUIZ_QUESTIONS.length}) ===`,
    answersLog,
    '',
    `yashoo.me/quiz`,
  ].join('\n');
}
