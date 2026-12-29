import type { MBTIArchetype, MBTICode, QuestionItem } from './types';

export const ARCHETYPES_16: Record<MBTICode, MBTIArchetype> = {
  INTJ: {
    code: 'INTJ',
    title: { en: 'The Systems Strategist', ar: 'مهندس الاستراتيجيات' },
    tagline: { en: 'Maps the whole board three moves before anyone acts.', ar: 'يرى الصورة الكاملة قبل أن يتحرك الآخرون.' },
    summary: {
      en: 'You prefer quiet focus, clear models, and long-horizon plans. Noise and vague rules drain you. Clear structure helps you think.',
      ar: 'تفضّل التركيز الهادئ والخطط الواضحة طويلة المدى. تضايقك الفوضى والقرارات المبهمة، وترتاح حين ترى نظاماً محكماً.',
    },
    decisionStyle: {
      en: 'Test assumptions against logic, cut redundant steps, and commit once the structure holds.',
      ar: 'تختبر كل فرضية بالمنطق، وتحذف الخطوات الزائدة، وتحسم قرارك حين يثبت الأساس.',
    },
    strengths: {
      en: ['Spots hidden bottlenecks early', 'Works steadily without needing hype', 'Breaks hard goals into clear steps'],
      ar: ['يلتقط نقاط الضعف في الأنظمة مبكراً', 'ينجز بهدوء واستمرارية دون ضجيج', 'يحوّل الأهداف المعقدة إلى خطوات واضحة'],
    },
    blindSpots: {
      en: ['Can treat feelings like wasted time', 'Sometimes leaves teammates behind without enough context'],
      ar: ['قد يقلل من وزن المشاعر في النقاش', 'أحياناً يسبق فريقه دون شرح كافٍ'],
    },
    accentColor: '#9bf6ff',
  },
  INTP: {
    code: 'INTP',
    title: { en: 'The First-Principles Explorer', ar: 'المستكشف التحليلي' },
    tagline: { en: 'Takes ideas apart just to see what makes them tick.', ar: 'يفكك الأفكار ليفهم كيف تعمل من الداخل.' },
    summary: {
      en: 'You care about accuracy and enjoy puzzles with no fixed answer. Strict routines slow you down, and honest debate sharpens your ideas.',
      ar: 'تبحث عن الدقة وتستمتع بالأسئلة المفتوحة. تقيدك القوالب الجامدة، بينما يطور النقاش الصريح أفكارك.',
    },
    decisionStyle: {
      en: 'Collect patterns, hold off on judging, and pick the explanation with the fewest holes.',
      ar: 'تجمع المعطيات، وتؤجل الحكم حتى تكتمل الصورة، وتختار التفسير الأقل تناقضاً.',
    },
    strengths: {
      en: ['Spots logical flaws fast', 'Picks up unfamiliar tools quickly', 'Keeps asking smart questions under pressure'],
      ar: ['يكتشف الثغرات المنطقية بسرعة', 'يتعلم الأدوات الجديدة بمرونة', 'يحافظ على فضوله وقت الضغط'],
    },
    blindSpots: {
      en: ['Can stall while chasing small edge cases', 'Forgets to share rough drafts early'],
      ar: ['قد يتأخر بسبب التركيز على التفاصيل الصغيرة', 'ينسى أحياناً مشاركة المسودات مبكراً'],
    },
    accentColor: '#a0c4ff',
  },
  ENTJ: {
    code: 'ENTJ',
    title: { en: 'The Execution Lead', ar: 'قائد التنفيذ' },
    tagline: { en: 'Turns stalled meetings into real deadlines.', ar: 'يحوّل النقاشات المؤجلة إلى خطط منجزة.' },
    summary: {
      en: 'You think out loud, organize people fast, and judge ideas by what actually works in practice.',
      ar: 'تفكر بصوت واضح، وتنظم الفريق بسرعة، وتقيس نجاح الفكرة بما تحققه على أرض الواقع.',
    },
    decisionStyle: {
      en: 'Weigh trade-offs plainly, assign clear owners, and adjust once feedback comes back.',
      ar: 'توازن الخيارات بوضوح، وتوزع المسؤوليات، وتعدّل الخطة فوراً بناءً على النتائج.',
    },
    strengths: {
      en: ['Makes calls when teams stall', 'Sets clear ownership fast', 'Likes solving messy operational problems'],
      ar: ['حاسم وقت تردد الآخرين', 'يبني وضوحاً ومسؤولية داخل الفريق', 'تنشطه المشكلات العملية الصعبة'],
    },
    blindSpots: {
      en: ['Direct notes can land too hard', 'Struggles to slow down and rest'],
      ar: ['قد تبدو صراحته حادة على البعض', 'يواجه صعوبة في أخذ استراحة حقيقية'],
    },
    accentColor: '#eaff82',
  },
  ENTP: {
    code: 'ENTP',
    title: { en: 'The Fast Tester', ar: 'مبتكر التجارب السريعة' },
    tagline: { en: 'Tests three bold angles before the meeting wraps.', ar: 'يختبر ثلاث زوايا جريئة قبل نهاية الاجتماع.' },
    summary: {
      en: 'You like brainstorming, quick pivots, and pushing stale rules to see if they still hold up.',
      ar: 'ترتاح في العصف الذهني والحلول غير التقليدية، ولا تقبل القواعد القديمة دون سبب مقنع.',
    },
    decisionStyle: {
      en: 'Try both sides, test a quick draft, and stay flexible until real data shows up.',
      ar: 'تناقش كل الاحتمالات، وتجرّب نموذجاً سريعاً، وتبقي الخيارات مرنة حتى تظهر النتائج.',
    },
    strengths: {
      en: ['Finds fresh angles under tight limits', 'Reads a room quickly', 'Treats setbacks like quick tests'],
      ar: ['يولّد حلولاً مبتكرة تحت القيود', 'يلتقط إيقاع النقاش بسرعة', 'يحوّل العقبات إلى تجارب قابلة للتحسين'],
    },
    blindSpots: {
      en: ['Repetitive polish drains energy fast', 'Debating for fun can wear down focused peers'],
      ar: ['يمل من تفاصيل التشطيب الروتينية', 'الجدل المستمر قد يرهق من يريد الحسم السريع'],
    },
    accentColor: '#ffd166',
  },
  INFJ: {
    code: 'INFJ',
    title: { en: 'The Quiet Architect', ar: 'المعماري الهادئ' },
    tagline: { en: 'Connects human motives with long-term direction.', ar: 'يربط بين دوافع الناس والرؤية البعيدة.' },
    summary: {
      en: 'You listen closely, notice quiet tension in a room, and care about work that actually helps people.',
      ar: 'تستمع بانتباه، وتحس بالتوتر غير المعلن في المكان، وتهتم بأن يترك عملك أثراً حقيقياً في الناس.',
    },
    decisionStyle: {
      en: 'Weigh future impact against your core values, then commit quietly and stick to it.',
      ar: 'توازن بين الأثر المستقبلي وقيمك الأساسية، ثم تلتزم بقرارك بهدوء وثبات.',
    },
    strengths: {
      en: ['Picks up on quiet tension and group mood', 'Holds steady on personal principles', 'Plans around what people actually need'],
      ar: ['يفهم ما وراء الكلمات وحالة الفريق', 'يتمسك بمبادئه بهدوء', 'يخطط بما يراعي احتياجات الناس الفعلية'],
    },
    blindSpots: {
      en: ['Carries other people’s stress without saying so', 'Pulls back instead of raising problems early'],
      ar: ['يحمل ضغط الآخرين في صمت', 'قد ينسحب بدلاً من طرح المشكلة مبكراً'],
    },
    accentColor: '#caffbf',
  },
  INFP: {
    code: 'INFP',
    title: { en: 'The Reflective Maker', ar: 'الصانع المتأمل' },
    tagline: { en: 'Builds work that feels honest, not just loud.', ar: 'يبني أعمالاً صادقة تشبه قناعاته لا الضجيج.' },
    summary: {
      en: 'You care deeply about authenticity, creative freedom, and treating people with patience rather than rushing them.',
      ar: 'تعطي قيمة عالية للصدق والحرية الإبداعية والتعامل الصبور مع الآخرين دون تسرّع.',
    },
    decisionStyle: {
      en: 'Check whether a path aligns with your conscience first, then shape the practical details.',
      ar: 'تختبر توافق القرار مع قناعاتك أولاً، ثم ترتب تفاصيله العملية.',
    },
    strengths: {
      en: ['Brings real empathy and an original voice', 'Spots fake messaging right away', 'Backs up quiet teammates generously'],
      ar: ['يمنح العمل صوتاً إنسانياً صادقاً', 'يميز الكلام المصطنع فوراً', 'يدعم الأشخاص الهادئين بسخاء'],
    },
    blindSpots: {
      en: ['Hard deadlines can feel suffocating', 'Takes blunt criticism personally at first'],
      ar: ['المواعيد الصارمة قد تسبب له توتراً', 'يتأثر بالنقد الحاد في البداية'],
    },
    accentColor: '#bdb2ff',
  },
  ENFJ: {
    code: 'ENFJ',
    title: { en: 'The Team Connector', ar: 'جامع الفريق' },
    tagline: { en: 'Gets different personalities pulling in one direction.', ar: 'يجمع الطباع المختلفة في اتجاه واحد واضح.' },
    summary: {
      en: 'You bring energy to groups, rally people around a clear goal, and make sure quiet voices are heard.',
      ar: 'تمنح المجموعة طاقة حلوة، وتنظم الناس حول هدف مشترك، وتضمن أن يُسمع صوت الجميع.',
    },
    decisionStyle: {
      en: 'Check in with key people, balance group morale with progress, and call clear next steps.',
      ar: 'تستمع للآراء المؤثرة، وتوازن بين تماسك الفريق والتقدم، وتدفع نحو خطوات عملية واضحة.',
    },
    strengths: {
      en: ['Mentors and motivates naturally', 'Settles disagreements before they stall work', 'Explains the goal clearly'],
      ar: ['يشجع الفريق ويوجهه بطبيعته', 'يحل الخلافات قبل أن تتضخم', 'ينقل الرؤية بوضوح وحماس'],
    },
    blindSpots: {
      en: ['Says yes to too much trying to keep everyone happy', 'Forgets personal energy limits'],
      ar: ['يبالغ في الالتزامات لإرضاء الجميع', 'قد يهمل طاقته وحدوده الشخصية'],
    },
    accentColor: '#fdffb6',
  },
  ENFP: {
    code: 'ENFP',
    title: { en: 'The Momentum Spark', ar: 'شرارة الحماس' },
    tagline: { en: 'Finds possibility in places everyone else wrote off.', ar: 'يرى فرصة حقيقية حيث يئس الآخرون.' },
    summary: {
      en: 'You connect people, stories, and bold ideas effortlessly. You do your best work when allowed room to experiment.',
      ar: 'تربط بين الناس والأفكار بسهولة، وتقدم أفضل ما عندك عندما تُمنح مساحة حرة للتجربة.',
    },
    decisionStyle: {
      en: 'Follow energy and human impact, test quickly, and pivot if a better door opens.',
      ar: 'تتبع الأثر الإنساني والطاقة الصادقة، تجرّب بسرعة، وتتكيف لو ظهر طريق أفضل.',
    },
    strengths: {
      en: ['Quick with ideas and warm with people', 'Links different fields quickly', 'Keeps morale up during rough weeks'],
      ar: ['مرونة إبداعية ودفء في التواصل', 'يربط بين مجالات مختلفة بسرعة', 'يرفع روح الفريق في الأيام الصعبة'],
    },
    blindSpots: {
      en: ['Starts more exciting threads than time allows', 'Routine maintenance drops off fast'],
      ar: ['يبدأ مشاريع كثيرة تفوق وقته', 'يفقد حماسه أمام المتابعة الروتينية'],
    },
    accentColor: '#ffadad',
  },
  ISTJ: {
    code: 'ISTJ',
    title: { en: 'The Reliable Anchor', ar: 'الركيزة المنضبطة' },
    tagline: { en: 'Delivers exactly what was promised, on schedule.', ar: 'يسلّم ما وعد به بدقة وفي موعده.' },
    summary: {
      en: 'You trust verified facts, clean checklists, and steady habits. When stakes are high, people lean on you first.',
      ar: 'تثق في الحقائق الموثقة والقوائم الواضحة والانضباط اليومي، ويلجأ إليك الناس وقت الجد.',
    },
    decisionStyle: {
      en: 'Review past evidence, verify constraints, and lock in a repeatable process.',
      ar: 'تراجع التجارب السابقة، تتحقق من القيود، وتعتمد خطوات ثابتة يمكن تكرارها.',
    },
    strengths: {
      en: ['Consistent and accurate week after week', 'Remembers details others skip', 'Steady under heavy workloads'],
      ar: ['ثبات ودقة عالية في التنفيذ', 'ينتبه للتفاصيل التي يتجاوزها غيره', 'هادئ تحت ضغط العمل'],
    },
    blindSpots: {
      en: ['Skeptical of untested shortcuts', 'May resist sudden plan changes'],
      ar: ['يتحفظ تجاه الحلول غير المجربة', 'يضيق بالتغييرات المفاجئة في الخطة'],
    },
    accentColor: '#78e0ff',
  },
  ISFJ: {
    code: 'ISFJ',
    title: { en: 'The Practical Guardian', ar: 'الحارس العملي' },
    tagline: { en: 'Keeps track of what teams need day to day.', ar: 'ينتبه لما يحتاجه الفريق يوماً بيوم.' },
    summary: {
      en: 'You pair careful observation with steady care, keeping day-to-day work running quietly in the background.',
      ar: 'تجمع بين دقة الملاحظة والاهتمام العملي، وتبقي العمل ماشياً بهدوء ودون ضجيج.',
    },
    decisionStyle: {
      en: 'Protect what works, look out for the people affected, and handle logistics thoroughly.',
      ar: 'تحافظ على ما ينجح، وتراعي أثر القرار على الناس، وتُتقن التفاصيل التنظيمية.',
    },
    strengths: {
      en: ['Remembers what people promised', 'Keeps workspaces calm and orderly', 'Patient with first-time learners'],
      ar: ['يحفظ الالتزامات ويفي بها', 'يصنع بيئة عمل هادئة ومنظمة', 'صبور مع من يتعلم للمرة الأولى'],
    },
    blindSpots: {
      en: ['Hesitates to say no when overloaded', 'Downplays personal contributions'],
      ar: ['يتردد في قول لا عند زيادة العبء', 'يقلل من حجم مجهوده أمام الآخرين'],
    },
    accentColor: '#a8dadc',
  },
  ESTJ: {
    code: 'ESTJ',
    title: { en: 'The Operations Director', ar: 'مدير العمليات' },
    tagline: { en: 'Puts clear order and deadlines on messy work.', ar: 'يعيد النظام والإيقاع والمساءلة إلى الفوضى.' },
    summary: {
      en: 'You focus on clear roles, measurable outcomes, and direct talk that keeps projects moving.',
      ar: 'تركز على الأدوار الواضحة والنتائج القابلة للقياس والكلام المباشر الذي يحرك المشاريع.',
    },
    decisionStyle: {
      en: 'Compare concrete facts, pick the most dependable workflow, and follow through.',
      ar: 'تقارن الحقائق الملموسة، وتختار الطريقة الأضمن، وتتابع التنفيذ حتى النهاية.',
    },
    strengths: {
      en: ['Gets logistics done without fuss', 'Says plainly what needs doing', 'Spots wasted time quickly'],
      ar: ['تنفيذ تنظيمي قوي', 'يضع توقعات واضحة للجميع', 'يرصد إضاعة الوقت بسرعة'],
    },
    blindSpots: {
      en: ['Can sound overly firm during brainstorms', 'Sometimes misses how people feel about a push'],
      ar: ['قد يبدو حازماً زيادة أثناء العصف الذهني', 'قد تفوته مشاعر الفريق وسط الضغط'],
    },
    accentColor: '#f4a261',
  },
  ESFJ: {
    code: 'ESFJ',
    title: { en: 'The Community Organizer', ar: 'منظّم المجتمع' },
    tagline: { en: 'Turns loose crowds into welcoming teams.', ar: 'يحوّل التجمعات المتفرقة إلى فرق متماسكة.' },
    summary: {
      en: 'You thrive on tangible cooperation, remembering small details about people, and making events feel effortless.',
      ar: 'تنجح في العمل التعاوني الملموس، تتذكر التفاصيل الصغيرة عن الناس، وتجعل التنظيم مريحاً للجميع.',
    },
    decisionStyle: {
      en: 'Check practical needs, maintain harmony, and follow through visibly.',
      ar: 'تتحقق من الاحتياجات العملية، تحافظ على الانسجام، وتتابع التنفيذ بشكل ملموس.',
    },
    strengths: {
      en: ['Warm and quick to reply', 'Great at hosting and logistics', 'Builds trust fast'],
      ar: ['تواصل دافئ وسريع الاستجابة', 'بارع في التنظيم والاستقبال', 'يبني الثقة مع الناس بسرعة'],
    },
    blindSpots: {
      en: ['Takes team tension hard', 'Looks for reassurance during big shifts'],
      ar: ['يشعر بثقل الخلافات أكثر من اللازم', 'يحتاج أحياناً لطمأنة عند التغييرات الكبيرة'],
    },
    accentColor: '#ffccd5',
  },
  ISTP: {
    code: 'ISTP',
    title: { en: 'The Calm Troubleshooter', ar: 'حلال المشكلات الهادئ' },
    tagline: { en: 'Walks into a broken system and fixes the lever.', ar: 'يدخل إلى المشكلة مباشرة ويصلح العطل من جذوره.' },
    summary: {
      en: 'You learn by touching tools, testing reality, and cutting through theory when something needs fixing right now.',
      ar: 'تتعلم بالتجربة المباشرة للأدوات، وتتجاوز التنظير الطويل عندما يحتاج الموقف حلاً فورياً.',
    },
    decisionStyle: {
      en: 'Stay cool, isolate the root cause hands-on, and act with minimal wasted motion.',
      ar: 'تبقى هادئاً، تعزل السبب الحقيقي عملياً، وتتحرك بأقل جهد ضائع.',
    },
    strengths: {
      en: ['Steady when something breaks live', 'Fast mechanical and technical instinct', 'Short on small talk, fast with tools'],
      ar: ['هدوء لافت وقت الطوارئ', 'بديهة تقنية وعملية سريعة', 'يقتصد في الكلام والوقت'],
    },
    blindSpots: {
      en: ['Long meetings drain patience fast', 'Rarely explains thought process upfront'],
      ar: ['الاجتماعات الطويلة تستنزف صبره', 'نادراً ما يشرح خطوات تفكيره مسبقاً'],
    },
    accentColor: '#69f0e4',
  },
  ISFP: {
    code: 'ISFP',
    title: { en: 'The Craft-First Creator', ar: 'المبدع الحرفي' },
    tagline: { en: 'Lets taste, pacing, and quiet detail speak.', ar: 'يترك الذوق والإيقاع والتفاصيل الهادئة تتحدث.' },
    summary: {
      en: 'You notice mood, visuals, and authenticity right away. You prefer making something concrete over talking about it.',
      ar: 'تلتقط التفاصيل البصرية وصدق الإحساس فوراً، وتفضّل صناعة عمل ملموس على كثرة الكلام.',
    },
    decisionStyle: {
      en: 'Respond to what feels true in the moment, adjusting shape and tone hands-on.',
      ar: 'تتبع ما يبدو صادقاً في اللحظة وتعدّل التفاصيل عملياً بيديك.',
    },
    strengths: {
      en: ['Sharp eye for taste and usability', 'Adaptable and easy to work alongside', 'Notices small flaws others ignore'],
      ar: ['حس بصري وجمالي متقدم', 'مرن ومريح في العمل المشترك', 'يلاحظ عيوباً دقيقة يغفل عنها غيره'],
    },
    blindSpots: {
      en: ['Avoids rigid long-range schedules', 'Keeps quiet when something bugs them to avoid a fight'],
      ar: ['يتجنب الجداول الصارمة بعيدة المدى', 'يؤجل إبداء النقد حفاظاً على الهدوء'],
    },
    accentColor: '#f8ad9d',
  },
  ESTP: {
    code: 'ESTP',
    title: { en: 'The On-Your-Feet Fixer', ar: 'منفّذ اللحظة' },
    tagline: { en: 'Reads the crowd and moves before momentum cools.', ar: 'يقرأ الموقف ويتحرك قبل أن تبرد الفرصة.' },
    summary: {
      en: 'You stay sharp in live rooms, like immediate feedback, and solve problems best on your feet.',
      ar: 'تظل يقظاً في المواقف الحية، وتتحمس للتفاعل السريع، وتحل المشكلات ببراعة أثناء الحركة.',
    },
    decisionStyle: {
      en: 'Scan facts on the ground, make a bold call, and steer as results come back.',
      ar: 'تقرأ الواقع المباشر، وتتخذ قراراً جريئاً، وتصحح المسار أثناء التنفيذ.',
    },
    strengths: {
      en: ['Reads what is happening right away', 'Bold under live constraints', 'Wakes up a sluggish room'],
      ar: ['وعي سريع بتفاصيل الموقف', 'جرأة عملية تحت الضغط', 'يُنعش الأجواء البطيئة بسرعة'],
    },
    blindSpots: {
      en: ['May skip documentation after winning', 'Gets restless with long prep cycles'],
      ar: ['قد يتجاوز التوثيق بعد النجاح', 'يتذمر من مراحل التحضير الطويلة'],
    },
    accentColor: '#ffd166',
  },
  ESFP: {
    code: 'ESFP',
    title: { en: 'The Energy Host', ar: 'صانع الأجواء' },
    tagline: { en: 'Turns technical ideas into moments people remember.', ar: 'يحوّل الأفكار الجافة إلى لحظات لا تُنسى.' },
    summary: {
      en: 'You bring warmth, humor, and energy to any room. People open up around you and enjoy showing up.',
      ar: 'تضيف دفئاً وخفة ظل وحضوراً حياً في أي مكان، فيرتاح الناس لك ويحبون المشاركة معك.',
    },
    decisionStyle: {
      en: 'Focus on the immediate experience and how people actually feel using it.',
      ar: 'تركز على التجربة المباشرة وشعور الناس الحقيقي أثناء التفاعل معها.',
    },
    strengths: {
      en: ['Natural presenter and connector', 'Quickly lifts room tension', 'Practical and observant in real time'],
      ar: ['حضور طبيعي وقدرة على الربط بين الناس', 'يخفف التوتر بسرعة', 'عملي وسريع الملاحظة في اللحظة'],
    },
    blindSpots: {
      en: ['Long solo spreadsheets feel tedious', 'Sometimes postpones hard conversations'],
      ar: ['الأعمال الفردية الروتينية تشعره بالملل', 'يؤجل أحياناً المحادثات الصعبة'],
    },
    accentColor: '#ffb703',
  },
};

export const QUIZ_QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    axisFocus: 'ei',
    scenario: {
      en: 'You just finished a draining week and have Friday evening completely free.',
      ar: 'أنهيت أسبوعاً مرهقاً ولديك مساء الجمعة خالٍ تماماً.',
    },
    options: {
      A: { en: 'Meet a lively group of friends to reset your mood.', ar: 'تخرج مع مجموعة كبيرة من الأصدقاء لتغيير الجو.', weights: { ei: 2, jp: -1 } },
      B: { en: 'Grab coffee with one close person and talk openly.', ar: 'تلتقي بصديق واحد مقرب في جلسة هادئة.', weights: { ei: -1, tf: -1 } },
      C: { en: 'Stay home with a personal project or game.', ar: 'تبقى في البيت مع مشروع شخصي أو لعبة تحبها.', weights: { ei: -2, sn: -1 } },
      D: { en: 'Host a small organized game night at your place.', ar: 'تنظم سهرة صغيرة ومرتبة في مكانك.', weights: { ei: 1, jp: 1 } },
    },
  },
  {
    id: 2,
    axisFocus: 'sn',
    scenario: {
      en: 'A teammate pitches a new app idea with no mockups yet.',
      ar: 'يقترح أحد زملائك فكرة تطبيق جديدة بدون أي تصميم مبدئي.',
    },
    options: {
      A: { en: 'Ask who uses it today and what step happens first.', ar: 'تسأل من سيستخدمه الآن وما الخطوة العملية الأولى.', weights: { sn: 2, jp: 1 } },
      B: { en: 'Picture how it could evolve over the next two years.', ar: 'تتخيل كيف يمكن أن يتطور خلال العامين القادمين.', weights: { sn: -2 } },
      C: { en: 'Test a quick list of risks and edge cases.', ar: 'تحصر سريعاً المخاطر والثغرات المحتملة.', weights: { sn: 1, tf: 1 } },
      D: { en: 'Connect it to three other trends you noticed recently.', ar: 'تربطها بثلاثة اتجاهات أخرى لاحظتها مؤخراً.', weights: { sn: -2, ei: 1 } },
    },
  },
  {
    id: 3,
    axisFocus: 'tf',
    scenario: {
      en: 'Two close friends argue over a missed deadline in your team.',
      ar: 'يختلف صديقان مقربان بسبب تأخير تسليم داخل فريقكم.',
    },
    options: {
      A: { en: 'Check the timeline and identify where the process broke.', ar: 'تراجع الجدول الزمني لتعرف أين تعثّرت الخطوات.', weights: { tf: 2, sn: 1 } },
      B: { en: 'Hear both sides privately so nobody feels ambushed.', ar: 'تسمع من كل طرف على حدة حتى لا يشعر أحد بالإحراج.', weights: { tf: -2, ei: -1 } },
      C: { en: 'Propose a fair compromise that protects the friendship.', ar: 'تقترح حلاً وسطاً يحفظ العلاقة بينهما.', weights: { tf: -1, ei: 1 } },
      D: { en: 'Reset clear rules for future handoffs right away.', ar: 'تضع قواعد واضحة للتسليمات القادمة فوراً.', weights: { tf: 2, jp: 1 } },
    },
  },
  {
    id: 4,
    axisFocus: 'jp',
    scenario: {
      en: 'You are planning a three-day trip to a new city.',
      ar: 'تخطط لرحلة لمدة ثلاثة أيام إلى مدينة جديدة.',
    },
    options: {
      A: { en: 'Map out morning-to-night stops with backup slots.', ar: 'ترتب برنامجاً واضحاً لكل يوم مع خطة بديلة.', weights: { jp: 2, sn: 1 } },
      B: { en: 'Book the stay and improvise each day on the ground.', ar: 'تحجز الإقامة فقط وتترك اليوم للظروف والاكتشاف.', weights: { jp: -2 } },
      C: { en: 'Pick one anchor highlight per day and leave gaps open.', ar: 'تحدد محطة أساسية واحدة يومياً وتترك الباقي مرناً.', weights: { jp: -1, sn: -1 } },
      D: { en: 'Share a neat checklist so everyone knows the budget.', ar: 'تشارك قائمة مرتبة تشمل الميزانية والمواعيد.', weights: { jp: 2, tf: 1 } },
    },
  },
  {
    id: 5,
    axisFocus: 'ei',
    scenario: {
      en: 'You walk into a workshop where you know nobody.',
      ar: 'تدخل ورشة عمل لا تعرف فيها أي شخص.',
    },
    options: {
      A: { en: 'Introduce yourself to the nearest table immediately.', ar: 'تبدأ بالتعارف على أقرب طاولة مباشرة.', weights: { ei: 2 } },
      B: { en: 'Observe the room first, then join one good conversation.', ar: 'تراقب الجو أولاً ثم تدخل في حوار واحد مناسب.', weights: { ei: -2, sn: -1 } },
      C: { en: 'Sit near the front to focus on the speaker.', ar: 'تجلس في الأمام لتركز مع المتحدث.', weights: { ei: -1, jp: 1 } },
      D: { en: 'Offer to help the organizer hand out badges or materials.', ar: 'تعرض مساعدة المنظمين لتندمج طبيعياً.', weights: { ei: 1, tf: -1 } },
    },
  },
  {
    id: 6,
    axisFocus: 'sn',
    scenario: {
      en: 'When learning a brand-new software tool, what works fastest for you?',
      ar: 'عند تعلم أداة برمجية جديدة، ما أسرع طريقة تناسبك؟',
    },
    options: {
      A: { en: 'Follow a step-by-step quickstart example.', ar: 'تطبيق دليل عملي خطوة بخطوة.', weights: { sn: 2, jp: 1 } },
      B: { en: 'Read the high-level architecture diagram first.', ar: 'فهم المخطط العام والفكرة الأساسية أولاً.', weights: { sn: -2 } },
      C: { en: 'Break a real sample task by poking buttons.', ar: 'التجربة المباشرة وتفكيك مثال حقيقي.', weights: { sn: 1, jp: -1 } },
      D: { en: 'Imagine what custom shortcuts you could build with it.', ar: 'تتخيل الاختصارات أو الأفكار التي يمكنك بناؤها بها.', weights: { sn: -2, jp: -1 } },
    },
  },
  {
    id: 7,
    axisFocus: 'tf',
    scenario: {
      en: 'A friend asks for honest feedback on a presentation slide deck.',
      ar: 'يطلب منك صديق رأيك الصريح في عرض تقديمي أعدّه.',
    },
    options: {
      A: { en: 'Highlight the weakest slides first with direct fixes.', ar: 'تبدأ بأضعف الشرائح مع تعديلات مباشرة واضحة.', weights: { tf: 2 } },
      B: { en: 'Lead with what feels strong, then gently flag edits.', ar: 'تبدأ بما أعجبك ثم تقترح التعديلات بلطف.', weights: { tf: -2 } },
      C: { en: 'Rewrite two slides together so they feel supported.', ar: 'تعيد صياغة شريحتين معه ليشعر بالدعم.', weights: { tf: -1, ei: 1 } },
      D: { en: 'Score each slide against clarity, pacing, and proof.', ar: 'تقيّم كل شريحة وفق الوضوح والإيقاع والدليل.', weights: { tf: 2, jp: 1 } },
    },
  },
  {
    id: 8,
    axisFocus: 'jp',
    scenario: {
      en: 'Your desk or workspace mid-project usually looks like:',
      ar: 'مكتبك أو مساحة عملك في منتصف المشروع عادة ما تبدو:',
    },
    options: {
      A: { en: 'Tidy folders and clear tabs for each milestone.', ar: 'مجلدات مرتبة وعلامات تبويب واضحة لكل مرحلة.', weights: { jp: 2, sn: 1 } },
      B: { en: 'Organized chaos, where you still know where each note lives.', ar: 'فوضى منظمة، ومع ذلك تعرف مكان كل ملاحظة.', weights: { jp: -2 } },
      C: { en: 'Clean surface, chaotic brain full of open sketches.', ar: 'سطح مرتب لكن مليء بالأفكار والمسودات المفتوحة.', weights: { jp: -1, sn: -1 } },
      D: { en: 'Tracked by a crisp priority board updated every evening.', ar: 'تُدار بلوحة أولويات محدّثة كل مساء.', weights: { jp: 2, tf: 1 } },
    },
  },
  {
    id: 9,
    axisFocus: 'ei',
    scenario: {
      en: 'How do you usually untangle a tough problem?',
      ar: 'كيف تفكك عادةً مشكلة صعبة؟',
    },
    options: {
      A: { en: 'Think out loud with someone on a quick call.', ar: 'تفكر بصوت عالٍ مع شخص آخر في مكالمة سريعة.', weights: { ei: 2 } },
      B: { en: 'Go quiet for an hour with a blank page.', ar: 'تختلي بنفسك ساعة مع ورقة بيضاء.', weights: { ei: -2 } },
      C: { en: 'Pace around the room testing ideas in your head.', ar: 'تتحرك في الغرفة وأنت ترتب الأفكار في ذهنك.', weights: { ei: -1, sn: -1 } },
      D: { en: 'Sketch it on a whiteboard for the team to poke at.', ar: 'ترسمها على سبورة ليناقشها الفريق فوراً.', weights: { ei: 2, jp: 1 } },
    },
  },
  {
    id: 10,
    axisFocus: 'sn',
    scenario: {
      en: 'Which compliment feels most accurate to you?',
      ar: 'أي مجاملة تشعر أنها الأدق في وصفك؟',
    },
    options: {
      A: { en: '“Nothing practical ever slips past you.”', ar: '«لا تفوتك أي تفصيلة عملية.»', weights: { sn: 2 } },
      B: { en: '“You spotted the pattern before the rest of us.”', ar: '«رأيت الصورة قبل الجميع.»', weights: { sn: -2 } },
      C: { en: '“Somehow you make complicated ideas easy to picture right away.”', ar: '«تجعل الأفكار المعقدة قابلة للتطبيق فوراً.»', weights: { sn: 1, tf: 1 } },
      D: { en: '“Always finding another angle nobody thought of.”', ar: '«تجد دائماً احتمالات جديدة غير متوقعة.»', weights: { sn: -2, jp: -1 } },
    },
  },
  {
    id: 11,
    axisFocus: 'tf',
    scenario: {
      en: 'When choosing between two university clubs or offers:',
      ar: 'عند المفاضلة بين فرصتين أو فريقين مختلفين:',
    },
    options: {
      A: { en: 'Build a pros/cons table weighted by real outcomes.', ar: 'تصنع جدول مزايا وعيوب مبني على النتائج الفعلية.', weights: { tf: 2, jp: 1 } },
      B: { en: 'Pick the team where people treat you with real respect.', ar: 'تختار المكان الذي تشعر فيه براحة واحترام حقيقي.', weights: { tf: -2 } },
      C: { en: 'Follow the mentor whose values match yours.', ar: 'تتبع الموجه الذي تشبه قيمه قناعاتك.', weights: { tf: -1, sn: -1 } },
      D: { en: 'Pick whichever builds stronger skills faster.', ar: 'تختار الخيار الذي يضيف أكبر قيمة ومهارة في وقت أسرع.', weights: { tf: 2 } },
    },
  },
  {
    id: 12,
    axisFocus: 'jp',
    scenario: {
      en: 'A deadline gets moved up by two full days.',
      ar: 'تم تقديم موعد التسليم يومين كاملين فجأة.',
    },
    options: {
      A: { en: 'Annoyed at first, then rebuild a strict hourly plan.', ar: 'تنزعج قليلاً ثم تعيد بناء جدول صارم بالساعة.', weights: { jp: 2 } },
      B: { en: 'Kick into adrenaline mode and cut straight to essentials.', ar: 'تتحمس للضغط وتدخل مباشرة في صلب المهمة.', weights: { jp: -2 } },
      C: { en: 'Protect the quality bar and delegate cleanly.', ar: 'تحافظ على الجودة وتوزع المهام بوضوح.', weights: { jp: 1, ei: 1 } },
      D: { en: 'Improvise a leaner version that ships on time.', ar: 'ترتجل نسخة أخف وأسرع تفي بالموعد.', weights: { jp: -2, sn: 1 } },
    },
  },
  {
    id: 13,
    axisFocus: 'ei',
    scenario: {
      en: 'During a group chat debate, you typically:',
      ar: 'أثناء نقاش نشط في مجموعة عمل على واتساب، عادةً ما:',
    },
    options: {
      A: { en: 'Jump in early with rapid ideas and questions.', ar: 'تشارك مبكراً بأفكار وأسئلة متتالية.', weights: { ei: 2, jp: -1 } },
      B: { en: 'Read quietly and send one crisp message at the end.', ar: 'تقرأ بصمت ثم ترسل رسالة واحدة مركّزة.', weights: { ei: -2, tf: 1 } },
      C: { en: 'React with short checks to keep the tone friendly.', ar: 'تتفاعل بإيجاز للحفاظ على روح ودية.', weights: { ei: 1, tf: -1 } },
      D: { en: 'Follow up directly with one person in private.', ar: 'تكمل النقاش بشكل خاص مع شخص واحد.', weights: { ei: -1, tf: -1 } },
    },
  },
  {
    id: 14,
    axisFocus: 'sn',
    scenario: {
      en: 'What frustrates you more in a lecture or meeting?',
      ar: 'ما الذي يزعجك أكثر في محاضرة أو اجتماع؟',
    },
    options: {
      A: { en: 'Big abstract buzzwords with zero real examples.', ar: 'كلام نظري كبير دون أي مثال عملي.', weights: { sn: 2 } },
      B: { en: 'Reading bullet lists line by line with no big picture.', ar: 'قراءة النقاط سطراً بسطر دون رؤية شاملة.', weights: { sn: -2 } },
      C: { en: 'Skipping verified numbers in favor of guesswork.', ar: 'تجاهل الأرقام الدقيقة لصالح التخمين.', weights: { sn: 2, tf: 1 } },
      D: { en: 'Refusing to question an outdated way of doing things.', ar: 'رفض مراجعة طريقة قديمة لمجرد التعود عليها.', weights: { sn: -2, tf: 1 } },
    },
  },
  {
    id: 15,
    axisFocus: 'tf',
    scenario: {
      en: 'Someone sends a stressed, rambling message before an event.',
      ar: 'يرسل لك شخص رسالة طويلة ومضغوطة قبل فعالية مهمة.',
    },
    options: {
      A: { en: 'Reply with a numbered 3-step fix list.', ar: 'ترد بقائمة مرقّمة من ثلاث خطوات للحل.', weights: { tf: 2, jp: 1 } },
      B: { en: 'Calm them down first before diving into logistics.', ar: 'تهدّئه أولاً قبل الدخول في التفاصيل.', weights: { tf: -2 } },
      C: { en: 'Call briefly so they hear a calm steady voice.', ar: 'تتصل سريعاً ليسمع نبرة هادئة مطمئنة.', weights: { tf: -1, ei: 1 } },
      D: { en: 'Ask one sharp question to find the real blocker.', ar: 'تسأل سؤالاً واحداً دقيقاً يكشف أصل المشكلة.', weights: { tf: 2 } },
    },
  },
  {
    id: 16,
    axisFocus: 'jp',
    scenario: {
      en: 'When starting a big personal goal:',
      ar: 'عند بدء هدف شخصي كبير:',
    },
    options: {
      A: { en: 'Define milestones and calendar blocks before day one.', ar: 'تحدد المراحل والمواعيد على التقويم قبل البداية.', weights: { jp: 2 } },
      B: { en: 'Start experimenting immediately and refine later.', ar: 'تبدأ بالتجربة فوراً وتعدّل الطريق أثناء السير.', weights: { jp: -2 } },
      C: { en: 'Set a rough compass and follow curiosity.', ar: 'تضع اتجاهاً عاماً وتتحرك بدافع الفضول.', weights: { jp: -2, sn: -1 } },
      D: { en: 'Write a finish line and check off progress weekly.', ar: 'تكتب معيار النهاية وتراجع التقدم أسبوعياً.', weights: { jp: 2, sn: 1 } },
    },
  },
  {
    id: 17,
    axisFocus: 'ei',
    scenario: {
      en: 'Your ideal role inside a fast-moving project is:',
      ar: 'دورك المثالي داخل مشروع سريع الحركة هو:',
    },
    options: {
      A: { en: 'Pitching, coordinating people, and driving energy.', ar: 'التقديم وتنسيق الفريق وتحريك الأجواء.', weights: { ei: 2, tf: -1 } },
      B: { en: 'Deep solo build time designing the core engine.', ar: 'العمل الفردي العميق على بناء النظام الأساسي.', weights: { ei: -2, tf: 1 } },
      C: { en: 'Connecting different sub-teams to align updates.', ar: 'ربط الفرق الفرعية لتوحيد الصورة.', weights: { ei: 1, jp: 1 } },
      D: { en: 'Quietly polishing details until everything clicks.', ar: 'صقل التفاصيل بهدوء حتى تتكامل كل الأجزاء.', weights: { ei: -1, sn: 1 } },
    },
  },
  {
    id: 18,
    axisFocus: 'sn',
    scenario: {
      en: 'You read a fascinating case study. What sticks with you tomorrow?',
      ar: 'قرأت دراسة حالة ملهمة، ما الذي يبقى في ذهنك غداً؟',
    },
    options: {
      A: { en: 'Exact numbers, dates, and steps.', ar: 'الأرقام الدقيقة والتواريخ والخطوات المستخدمة.', weights: { sn: 2 } },
      B: { en: 'The surprising analogy or what it could mean five years out.', ar: 'الفكرة الكبيرة وما تعنيه للمستقبل.', weights: { sn: -2 } },
      C: { en: 'What forced them into a clever workaround.', ar: 'العقبة التي فرضت حلاً ذكياً.', weights: { sn: -1, tf: 1 } },
      D: { en: 'One tactic you can copy this week.', ar: 'كيف أكرر إحدى خطواتها عملياً هذا الأسبوع.', weights: { sn: 2, jp: 1 } },
    },
  },
  {
    id: 19,
    axisFocus: 'tf',
    scenario: {
      en: 'In disagreements, you respect someone most when they:',
      ar: 'أثناء الخلاف، أكثر ما يجعلك تحترم الشخص المقابل هو:',
    },
    options: {
      A: { en: 'Stay logical and admit when data beats opinion.', ar: 'التمسك بالمنطق والاعتراف حين تحسم الأدلة.', weights: { tf: 2 } },
      B: { en: 'Keep kindness intact even while disagreeing.', ar: 'الحفاظ على الاحترام واللطف رغم الاختلاف.', weights: { tf: -2 } },
      C: { en: 'Explain their real personal stakes honestly.', ar: 'توضيح دوافعه ومشاعره بصدق.', weights: { tf: -2, ei: -1 } },
      D: { en: 'Separate the problem from the person cleanly.', ar: 'الفصل الواضح بين المشكلة والشخص.', weights: { tf: 2, jp: 1 } },
    },
  },
  {
    id: 20,
    axisFocus: 'jp',
    scenario: {
      en: 'Which statement feels closer to your daily rhythm?',
      ar: 'أي عبارة أقرب لإيقاع يومك الحقيقي؟',
    },
    options: {
      A: { en: '“Decided beats perfect, so lock the plan.”', ar: '«القرار الواضح أفضل من التردد، فلنحسم الخطة.»', weights: { jp: 2 } },
      B: { en: '“Keep it open in case something better shows up.”', ar: '«دعها مرنة، ربما نجد خياراً أفضل.»', weights: { jp: -2 } },
      C: { en: '“Finish essentials early, then explore freely.”', ar: '«أنهي الأساسيات مبكراً ثم استكشف بحرية.»', weights: { jp: 1 } },
      D: { en: '“Structure helps when it serves momentum, not cages it.”', ar: '«النظام مفيد ما دام يخدم الحركة لا يقيدها.»', weights: { jp: -1 } },
    },
  },
  {
    id: 21,
    axisFocus: 'ei',
    scenario: {
      en: 'After hosting or attending a loud conference day:',
      ar: 'بعد يوم كامل في مؤتمر مزدحم:',
    },
    options: {
      A: { en: 'Still wired and eager to grab dinner with new contacts.', ar: 'ما زلت مفعماً بالطاقة ومستعداً لعشاء مع معارف جدد.', weights: { ei: 2 } },
      B: { en: 'Need total silence and headphones on the ride home.', ar: 'تحتاج هدوءاً تاماً وسماعات في طريق العودة.', weights: { ei: -2 } },
      C: { en: 'Happy to debrief with one teammate for 10 minutes.', ar: 'ترتاح لمراجعة سريعة مع زميل واحد فقط.', weights: { ei: -1 } },
      D: { en: 'Post takeaways quickly while the buzz is fresh.', ar: 'تشارك الخلاصة سريعاً والحماس لا يزال حياً.', weights: { ei: 2, jp: 1 } },
    },
  },
  {
    id: 22,
    axisFocus: 'sn',
    scenario: {
      en: 'When imagining your next five years:',
      ar: 'عندما تفكر في السنوات الخمس القادمة:',
    },
    options: {
      A: { en: 'Focus on concrete skills, savings, and clear next steps.', ar: 'تركز على مهارات محددة وخطوات واقعية قريبة.', weights: { sn: 2, jp: 1 } },
      B: { en: 'Hold a vivid big-picture vision even if paths vary.', ar: 'تحمل رؤية كبرى واضحة حتى لو تغيّرت الطرق.', weights: { sn: -2 } },
      C: { en: 'Follow proven mentors who built what you admire.', ar: 'تسترشد بتجارب عملية لأشخاص سبقوك.', weights: { sn: 1 } },
      D: { en: 'Expect surprises and plan to reinvent once or twice.', ar: 'تتوقع المفاجآت وتستعد لتجديد مسارك أكثر من مرة.', weights: { sn: -2, jp: -1 } },
    },
  },
  {
    id: 23,
    axisFocus: 'tf',
    scenario: {
      en: 'Which failure bothers you more?',
      ar: 'أي نوع من الأخطاء يضايقك أكثر؟',
    },
    options: {
      A: { en: 'Shipping a sloppy system with obvious logical bugs.', ar: 'إطلاق نظام مليء بالأخطاء المنطقية الواضحة.', weights: { tf: 2 } },
      B: { en: 'Hurting a good teammate with harsh delivery.', ar: 'جرح زميل جيد بأسلوب حاد أو قاسٍ.', weights: { tf: -2 } },
      C: { en: 'Missing an unfair treatment nobody spoke up about.', ar: 'الصمت عن معاملة غير عادلة لم يعترض عليها أحد.', weights: { tf: -2, sn: -1 } },
      D: { en: 'Wasting weeks on work without measurable impact.', ar: 'إضاعة أسابيع في عمل بلا أثر ملموس.', weights: { tf: 2, sn: 1 } },
    },
  },
  {
    id: 24,
    axisFocus: 'jp',
    scenario: {
      en: 'Your browser tabs right now probably show:',
      ar: 'علامات التبويب المفتوحة في متصفحك الآن غالباً:',
    },
    options: {
      A: { en: 'Fewer than 8 clean, grouped tabs.', ar: 'أقل من 8 تبويبات مرتبة ومصنفة.', weights: { jp: 2 } },
      B: { en: '25+ open tabs you swear you will read tonight.', ar: 'أكثر من 25 تبويباً تقنع نفسك أنك ستقرؤها الليلة.', weights: { jp: -2 } },
      C: { en: 'One focused window per task, closed when done.', ar: 'نافذة واحدة لكل مهمة تُغلق فور انتهائها.', weights: { jp: 2, tf: 1 } },
      D: { en: 'A wild mix of tutorials, ideas, and half-built demos.', ar: 'مزيج مفتوح من الشروحات والأفكار والتجارب.', weights: { jp: -2, sn: -1 } },
    },
  },
  {
    id: 25,
    axisFocus: 'ei',
    scenario: {
      en: 'When you finish a milestone you are proud of:',
      ar: 'عندما تنجز خطوة تفخر بها:',
    },
    options: {
      A: { en: 'Share it openly and celebrate with the team.', ar: 'تشاركها علناً وتحتفل مع الفريق.', weights: { ei: 2, tf: -1 } },
      B: { en: 'Pause quietly, enjoy the win, then prep the next step.', ar: 'تتوقف بهدوء، تستمتع بالنتيجة، ثم تجهّز للخطوة التالية.', weights: { ei: -2, jp: 1 } },
      C: { en: 'Send it to two trusted people whose opinions matter.', ar: 'تشاركها مع شخصين تثق برأيهما.', weights: { ei: -1 } },
      D: { en: 'Turn the lesson into a quick story or demo others can use.', ar: 'تحوّل التجربة إلى مثال سريع يفيد الآخرين.', weights: { ei: 1, sn: -1 } },
    },
  },
];
