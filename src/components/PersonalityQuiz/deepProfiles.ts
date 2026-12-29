import type { DeepArchetypeProfile, MBTICode } from './types';

export const DEEP_PROFILES_16: Record<MBTICode, DeepArchetypeProfile> = {
  INTJ: {
    howYouThinkAndDecide: {
      en: 'You build mental models before speaking. Under pressure, you strip away noise, isolate the single constraint holding everything back, and commit to the cleanest long-term path. You rarely chase quick wins when the foundation looks weak.',
      ar: 'تبني نموذجاً ذهنياً واضحاً قبل أن تتكلم. تحت الضغط تعزل الضوضاء، وتحدد نقطة الاختناق التي تعطل الصورة كاملة، ثم تحسم المسار الأنظف على المدى الطويل دون أن تغريك مكاسب سريعة غير مضمونة.',
    },
    strengths: {
      en: [
        'Spots structural flaws months before they break',
        'Holds steady focus without needing external applause',
        'Turns vague goals into concrete, ordered milestones',
        'Separates ego from critique when logic is sound',
      ],
      ar: [
        'تكتشف الخلل الهيكلي قبل أن يتحول لأزمة',
        'تحافظ على تركيزك العميق دون انتظار تشجيع خارجي',
        'تحوّل الأهداف العامة إلى خطوات دقيقة ومرتبة',
        'تفصل بين شخصك والنقد ما دامت الحجة منطقية',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Unplanned meetings and vague ownership drain you fast',
        'Can dismiss emotional friction as irrational instead of real data',
        'Skips context when explaining plans, leaving teammates behind',
        'Over-optimizes systems before shipping a rough first draft',
      ],
      ar: [
        'الاجتماعات غير المخططة والمسؤوليات الضبابية تستنزفك سريعاً',
        'قد تتعامل مع المشاعر كعائق بدلاً من اعتبارها معطى حقيقياً',
        'أحياناً تختصر السياق عند الشرح فيتأخر الفريق في اللحاق بك',
        'تميل لإعادة هندسة التفاصيل قبل اختبار نسخة أولى بسيطة',
      ],
    },
    communicationAndTeam: {
      en: 'Direct, prepared collaborators suit you best. In relationships and teams, loyalty shows up through practical reliability rather than constant warmth. Share your reasoning early so silence does not read as coldness.',
      ar: 'تنسجم مع الأشخاص المباشرين الذين يجهزون أفكارهم قبل النقاش. في علاقاتك وداخل الفريق، يظهر وفاؤك عبر الاعتمادية العملية لا المجاملات المتكررة. شارك منطقك مبكراً حتى لا يُفهم هدوؤك كبرود.',
    },
    growthRoadmap: {
      en: [
        'Name the emotional stakes once before jumping straight to fixes',
        'Ship version 0.7 on purpose to collect real feedback sooner',
        'Schedule one open-ended conversation a week with no agenda',
      ],
      ar: [
        'اعترف بأثر الموقف على مشاعر من أمامك قبل طرح الحل',
        'أطلق نسخة أولية مقصودة مبكراً لتجمع ملاحظات واقعية',
        'خصّص حواراً مفتوحاً واحداً أسبوعياً بلا جدول مهام',
      ],
    },
  },
  INTP: {
    howYouThinkAndDecide: {
      en: 'You dissect claims down to first principles and stay skeptical until every contradiction clears. When forced to decide quickly, you still run rapid internal simulations to check edge cases and hidden assumptions.',
      ar: 'تفكك الأفكار إلى جذورها الأولى وتبقى متريثاً حتى تختفي التناقضات. وحتى حين تضطر لقرار سريع، تختبر داخلياً الحالات الطرفية والافتراضات الخفية قبل أن تقتنع.',
    },
    strengths: {
      en: [
        'Catches subtle logical gaps others gloss over',
        'Learns unfamiliar tools and concepts at high speed',
        'Stays curious and calm inside ambiguous problems',
        'Generates clean mental shortcuts and original frameworks',
      ],
      ar: [
        'تلتقط الثغرات المنطقية الدقيقة التي يمر عليها الآخرون',
        'تستوعب الأدوات والمفاهيم الجديدة بسرعة لافتة',
        'تبقى هادئاً وفضولياً وسط المسائل المفتوحة والمعقدة',
        'تبتكر أُطراً ذهنية جديدة تختصر التعقيد',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Rigid micromanagement kills your momentum immediately',
        'Delays decisions while waiting for one more data point',
        'Can vanish into research rabbit holes and forget updates',
        'Downplays follow-through once the puzzle feels solved mentally',
      ],
      ar: [
        'الرقابة التفصيلية والروتين الصارم يطفئان طاقتك فوراً',
        'تؤجل القرار انتظاراً لمعلومة إضافية قد لا تكون حاسمة',
        'قد تنغمس في البحث وتنسى إبلاغ الفريق بموقعك الحالي',
        'يخفت حماسك للتنفيذ النهائي بمجرد أن تحل اللغز في ذهنك',
      ],
    },
    communicationAndTeam: {
      en: 'Honest intellectual sparring energizes you, though not everyone debates purely for clarity. Clarify whether a comment is a brainstorm or a hard objection so teammates stay engaged.',
      ar: 'النقاش الفكري الصريح ينعشك، لكن ليس كل من حولك يجادل بدافع الفضول وحده. وضّح حين تكون فكرتك مجرد طرح للتفكير حتى لا يظن الآخرون أنك تعترض على مجهودهم.',
    },
    growthRoadmap: {
      en: [
        'Set a firm decision timer for low-risk choices and move on',
        'Share messy rough notes halfway through instead of waiting for perfection',
        'Pair with someone who enjoys turning concepts into weekly checklists',
      ],
      ar: [
        'ضع مؤقتاً زمنياً للقرارات منخفضة المخاطر ثم تحرّك',
        'شارك مسوداتك غير المكتملة في منتصف الطريق ولا تنتظر الكمال',
        'تعاون مع شخص يستمتع بتحويل الأفكار إلى خطوات تنفيذ أسبوعية',
      ],
    },
  },
  ENTJ: {
    howYouThinkAndDecide: {
      en: 'You process strategy out loud and sort options by leverage and speed. Pressure brings out your focus. When a room hesitates, you frame the trade-offs, pick a direction, and assign clear owners so progress restarts.',
      ar: 'تفكر استراتيجياً بصوت واضح وترتّب الخيارات حسب أثرها وسرعتها. الضغط يزيدك تركيزاً؛ حين يتردد الآخرون، تطرح المفاضلات وتختار الاتجاه وتوزع المسؤوليات ليعود العمل للحركة.',
    },
    strengths: {
      en: [
        'Brings decisive order to stalled or messy teams',
        'Connects bold targets directly to daily execution',
        'Stays candid under pressure without hiding bad news',
        'Energizes around tough operational turnarounds',
      ],
      ar: [
        'تعيد النظام والحسم للفرق المترددة أو المشتتة',
        'تربط الأهداف الطموحة بالتنفيذ اليومي المباشر',
        'تواجه الأخبار الصعبة بوضوح ودون مراوغة',
        'تتألق في المهام الصعبة التي يتجنبها غيرك',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Slow consensus and circular debates test your patience',
        'Blunt feedback can land harsher than you intend',
        'Treats rest as earned only after the next milestone',
        'May steamroll quieter teammates holding critical warnings',
      ],
      ar: [
        'النقاشات الدائرية والبطء في الحسم يستفزان صبرك',
        'ملاحظاتك المباشرة قد تصل بحدة أكبر مما تقصد',
        'تؤجل الراحة وكأنها مكافأة لا تُمنح إلا بعد الهدف التالي',
        'قد تتجاوز الأصوات الهادئة التي تحمل تحذيرات مهمة',
      ],
    },
    communicationAndTeam: {
      en: 'You rally teams through momentum and high standards. People trust your clarity when they also feel heard. Pause after stating your call and ask the quietest person what risk they see.',
      ar: 'تحرك الفريق بالوضوح ورفع سقف الطموح. يثق الناس في قيادتك حين يشعرون أنك تسمعهم أيضاً. توقف لحظة بعد طرح قرارك واسأل أكثر شخص هدوءاً عمّا يراه من مخاطر.',
    },
    growthRoadmap: {
      en: [
        'Ask two genuine questions before presenting your solution',
        'Block real recovery time like a non-negotiable meeting',
        'Recognize effort and process publicly, not only finished results',
      ],
      ar: [
        'اطرح سؤالين حقيقيين قبل إعلان الحل الذي جهّزته',
        'احجز وقت راحة حقيقي في جدولك كموعد ثابت لا يُلغى',
        'قدّر الجهد والتطور علناً لا النتائج النهائية وحدها',
      ],
    },
  },
  ENTP: {
    howYouThinkAndDecide: {
      en: 'You map possibilities faster than most people finish reading the prompt. You love flipping stale assumptions, testing quick prototypes, and pivoting once real-world feedback arrives.',
      ar: 'تستكشف الاحتمالات بسرعة قبل أن يكمل الآخرون قراءة المشكلة. تحب قلب الافتراضات الجامدة، وتجربة نماذج سريعة، وتعديل المسار فوراً حين تصل استجابة الواقع.',
    },
    strengths: {
      en: [
        'Sparks creative workarounds under tight constraints',
        'Reads room dynamics and shifts angle smoothly',
        'Reframes setbacks as cheap experiments',
        'Connects unrelated disciplines into fresh ideas',
      ],
      ar: [
        'تبتكر بدائل ذكية حين تضيق الخيارات والموارد',
        'تقرأ إيقاع النقاش وتعدّل زاويتك بمرونة',
        'تحوّل الإخفاقات إلى تجارب تعليمية سريعة',
        'تربط بين مجالات مختلفة لتوليد أفكار أصلية',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Repetitive maintenance drains focus quickly',
        'Leaves three promising prototypes half-finished',
        'Playing devil’s advocate can exhaust stressed teammates',
        'Chases novelty even when the current plan just needs polish',
      ],
      ar: [
        'المهام الروتينية المتكررة تسحب تركيزك بسرعة',
        'قد تترك عدة أفكار ممتازة في منتصف الطريق',
        'تمثيل دور المعارض في النقاش قد يرهق من يبحث عن الاستقرار',
        'تنشد الجديد أحياناً بينما يحتاج المشروع الحالي إلى تشطيب وصبر',
      ],
    },
    communicationAndTeam: {
      en: 'Your curiosity makes conversations lively and inventive. Pair your ideation with clear ownership so partners know which ideas are serious commitments versus passing sparks.',
      ar: 'فضولك يجعل أي نقاش حياً ومليئاً بالأفكار. فقط ميّز أمام فريقك بين الفكرة العابرة للعصف الذهني والالتزام الذي تنوي تنفيذه فعلاً.',
    },
    growthRoadmap: {
      en: [
        'Cap active side projects at two until one ships completely',
        'Check whether someone wants brainstorming or support before debating',
        'Build a simple finish-line ritual for the final 20% of tasks',
      ],
      ar: [
        'اقتصر على مشروعين جانبيين كحد أقصى حتى تُتم أحدهما بالكامل',
        'اسأل إن كان الطرف الآخر يريد نقاشاً أم دعماً قبل الجدال',
        'اصنع طقساً بسيطاً لإنهاء آخر 20% من كل مهمة',
      ],
    },
  },
  INFJ: {
    howYouThinkAndDecide: {
      en: 'You read beneath surface words to catch quiet motives and long-term patterns. Decisions blend foresight with personal integrity: you rarely move on impulse, yet once convinced, your commitment runs deep.',
      ar: 'تقرأ ما بين السطور وتلتقط الدوافع الهادئة والأنماط الممتدة. قراراتك تمزج بين الاستبصار والمبدأ؛ لا تندفع، لكن حين تقتنع يكون التزامك عميقاً وثابتاً.',
    },
    strengths: {
      en: [
        'Senses unspoken tension and team morale early',
        'Holds steady moral clarity under social pressure',
        'Designs plans around real human impact, not vanity metrics',
        'Writes and communicates with calm depth',
      ],
      ar: [
        'تلتقط التوتر غير المعلن وحالة الفريق مبكراً',
        'تتمسك بوصلتك الأخلاقية بهدوء وسط الضغوط',
        'تبني الخطط حول الأثر الإنساني الحقيقي لا الأرقام الشكلية',
        'تعبّر عن أفكارك بوضوح وهدوء مؤثرين',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Absorbs other people’s stress until burnout sneaks in',
        'Delays direct confrontation to keep short-term peace',
        'Holds unreachable inner standards for yourself and projects',
        'Withdraws quietly when feeling misunderstood',
      ],
      ar: [
        'تمتص ضغط الآخرين في صمت حتى يتسلل إليك الإرهاق',
        'تؤجل المواجهة المباشرة حفاظاً على هدوء مؤقت',
        'تضع لنفسك ولمشاريعك معايير مثالية مرهقة',
        'تنسحب بهدوء حين تشعر أن من أمامك لم يفهمك',
      ],
    },
    communicationAndTeam: {
      en: 'You bring quiet trust and thoughtful listening to any group. Practice stating your needs plainly rather than hoping others read the clues automatically.',
      ar: 'تمنح أي فريق مساحة ثقة واستماع صادقة. تدرّب على إعلان احتياجاتك بوضوح بدلاً من توقع أن يقرأها الآخرون تلقائياً.',
    },
    growthRoadmap: {
      en: [
        'Raise small friction points within 48 hours before they stack up',
        'Separate what is yours to carry from what belongs to others',
        'Test big visions with tiny weekly experiments',
      ],
      ar: [
        'اطرح الملاحظات الصغيرة خلال يومين قبل أن تتراكم',
        'افصل بين مسؤوليتك الشخصية وما يخص غيرك',
        'اختبر الرؤى الكبيرة عبر خطوات أسبوعية صغيرة',
      ],
    },
  },
  INFP: {
    howYouThinkAndDecide: {
      en: 'Choices go through a filter of inner honesty and human meaning. Even when you explore many creative possibilities, you refuse paths that feel fake or cut against your quiet compass.',
      ar: 'تزن كل خيار بمقياس الصدق الداخلي والمعنى الإنساني. وحتى مع تعدد الأفكار أمامك، ترفض المسارات التي تشعر أنها مصطنعة أو تخالف قناعاتك.',
    },
    strengths: {
      en: [
        'Brings clear authenticity to creative work',
        'Listens with rare patience and zero rush to judge',
        'Spots quiet potential in people and overlooked ideas',
        'Stays fiercely loyal to causes that actually matter',
      ],
      ar: [
        'تمنح أعمالك الإبداعية صدقاً واضحاً يشبهك',
        'تستمع بصبر نادر ودون تسرع في الحكم',
        'ترى الإمكانات الخفية في الناس والأفكار المنسية',
        'تخلص بعمق للقضايا التي تؤمن بها حقاً',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Harsh, impersonal criticism cuts deeper than you show',
        'Avoids messy logistics and firm deadlines when uninspired',
        'Idealizes early plans then stalls at mundane execution',
        'Holds hurt privately instead of naming boundaries early',
      ],
      ar: [
        'النقد القاسي أو الجاف يترك أثراً أعمق مما تُظهر',
        'تتهرب من الجداول الصارمة والتفاصيل اللوجستية حين يغيب الشغف',
        'تتحمس لبداية الفكرة ثم تتباطأ عند التنفيذ اليومي العادي',
        'تحتفظ بالضيق داخلك بدلاً من وضع حدود واضحة مبكراً',
      ],
    },
    communicationAndTeam: {
      en: 'You flourish in supportive teams that value originality and respect quiet thinking time. Pair your creative voice with short concrete deadlines to keep momentum alive.',
      ar: 'تزدهر في بيئة تحترم الأصالة وتمنحك مساحة للتفكير الهادئ. اربط إبداعك بمواعيد تسليم قصيرة وواضحة ليظل الإيقاع حياً.',
    },
    growthRoadmap: {
      en: [
        'Break meaningful projects into 30-minute daily blocks',
        'Treat constructive feedback as craft tuning, not a personal verdict',
        'Say no early when a commitment drains your real priorities',
      ],
      ar: [
        'قسّم المشاريع القريبة لقلبك إلى جلسات يومية من 30 دقيقة',
        'تعامل مع الملاحظات العملية كتطوير للعمل لا كحكم عليك شخصياً',
        'قل «لا» مبكراً حين يستنزف طلب ما أولوياتك الحقيقية',
      ],
    },
  },
  ENFJ: {
    howYouThinkAndDecide: {
      en: 'You naturally track how decisions affect every person in the room. Under pressure, you step in to unite scattered voices, restore clarity, and keep morale moving toward a shared goal.',
      ar: 'تقرأ تلقائياً كيف سيؤثر أي قرار في كل شخص داخل المكان. وتحت الضغط تتقدم لتقريب وجهات النظر، وإعادة الوضوح، وحفظ معنويات الفريق باتجاه هدف مشترك.',
    },
    strengths: {
      en: [
        'Coaches teammates into confidence and real ownership',
        'Turns abstract goals into shared stories people back',
        'Reads emotional shifts fast and responds tactfully',
        'Balances warmth with organized follow-through',
      ],
      ar: [
        'تدفع من حولك نحو الثقة وتحمل المسؤولية',
        'تحوّل الأهداف المجردة إلى رؤية مشتركة يتبناها الجميع',
        'تلتقط تغيرات المزاج بسرعة وتتعامل معها بلباقة',
        'تجمع بين الدفء الإنساني والتنظيم العملي',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Over-functions for teammates instead of letting them struggle briefly',
        'Takes group conflict personally and overthinks reactions',
        'Neglects your own recovery while putting everyone first',
        'Smooths over tension that actually needs honest air',
      ],
      ar: [
        'تحمل مهام الآخرين عنهم بدلاً من منحهم فرصة للتعلم',
        'تأخذ خلافات الفريق على محمل شخصي وتعيد تحليلها طويلاً',
        'تؤجل راحتك الخاصة وتضع احتياجات الجميع أولاً',
        'تهدّئ توتراً يحتاج أحياناً لمواجهة صريحة كي يُحل',
      ],
    },
    communicationAndTeam: {
      en: 'People naturally open up around you because your energy feels safe and purposeful. Leave room for others to solve problems their way without rescuing too early.',
      ar: 'يرتاح الناس لمشاركتك أفكارهم لأن حضورك دافئ وهادف. اترك للآخرين مساحة لحل مشكلاتهم بطريقتهم دون تدخل إنقاذي مبكر.',
    },
    growthRoadmap: {
      en: [
        'Schedule weekly solo quiet time before taking on new favors',
        'Let one clear boundary stand without over-explaining it',
        'Ask “How do you want to handle this?” before jumping in',
      ],
      ar: [
        'خصّص وقت هدوء فردياً أسبوعياً قبل قبول التزامات جديدة',
        'تمسك بحد واضح دون تبرير مطوّل',
        'اسأل «كيف ترى أن تتعامل مع الموقف؟» قبل التدخل الفوري',
      ],
    },
  },
  ENFP: {
    howYouThinkAndDecide: {
      en: 'Sparks of meaning and fresh options catch your eye everywhere. Decisions click when an idea aligns with your values and excites real people, leaving room to adapt as you learn.',
      ar: 'ترى الإمكانات والأفكار المُلهمة في كل زاوية. تكون قراراتك الأقوى حين تلتقي الفكرة بقيمك وتلامس الناس، مع إبقاء هامش مرن للتعديل أثناء الطريق.',
    },
    strengths: {
      en: [
        'Brings lively energy and optimism to new launches',
        'Connects people and ideas across different circles',
        'Rebounds quickly from rejection with fresh framing',
        'Spotlights human stories inside dry technical work',
      ],
      ar: [
        'تضفي طاقة إيجابية معدية على البدايات الجديدة',
        'تصل بين أشخاص وأفكار من دوائر مختلفة',
        'تتجاوز الرفض بسرعة بزاوية جديدة',
        'تبرز البُعد الإنساني حتى داخل العمل التقني الجاف',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Boredom and strict repetition make focus scatter fast',
        'Over-commits out of excitement, then scrambles',
        'Avoids boring admin tasks until deadlines bite',
        'Mistakes intensity of feeling for certainty of plan',
      ],
      ar: [
        'الملل والتكرار الصارم يشتتان تركيزك بسرعة',
        'تعد بالكثير بدافع الحماس الصادق ثم تضيق بك الأوقات',
        'تؤجل التفاصيل الإدارية المملة حتى تقترب المواعيد الحرجة',
        'قد تخلط بين قوة الحماس ووضوح الخطة التنفيذية',
      ],
    },
    communicationAndTeam: {
      en: 'Your warmth and imagination make teams feel alive. Anchor your biggest bursts of creativity with one simple tracking list so great sparks become finished artifacts.',
      ar: 'حرارتك وخيالك يمنحان الفريق حياة. ثبّت أفكارك المتدفقة في قائمة متابعة واحدة بسيطة حتى تتحول الشرارات الجميلة إلى إنجازات مكتملة.',
    },
    growthRoadmap: {
      en: [
        'Wait 24 hours before saying yes to any exciting new commitment',
        'Batch dull admin work into one short sprint with music',
        'Celebrate finishing one thing fully before starting the next',
      ],
      ar: [
        'انتظر 24 ساعة قبل الموافقة على أي التزام جديد حماسي',
        'اجمع المهام الروتينية في جلسة قصيرة واحدة مع موسيقى مفضلة',
        'احتفل بإتمام مشروع واحد بالكامل قبل فتح مشروع جديد',
      ],
    },
  },
  ISTJ: {
    howYouThinkAndDecide: {
      en: 'You rely on verified facts, precedent, and step-by-step accuracy. When pressure spikes, you stay steady. Check the list, fix the broken piece, and deliver on time.',
      ar: 'تعتمد على الحقائق الموثقة والخبرة المجربة والدقة خطوة بخطوة. وحين يرتفع الضغط تبقى ثابتاً؛ تراجع القائمة، تصلح العطل الفعلي، وتسلم في الموعد.',
    },
    strengths: {
      en: [
        'Rock-solid reliability once you give your word',
        'Notices tiny data mismatches and missed steps',
        'Builds repeatable systems that stay calm under load',
        'Stays fair, steady, and low-drama during crises',
      ],
      ar: [
        'موثوقية عالية جداً بمجرد أن تعطي كلمتك',
        'تلتقط الأخطاء الصغيرة والتفاصيل المفقودة في البيانات',
        'تبني أنظمة قابلة للتكرار تتحمل الضغط بهدوء',
        'تحافظ على العدالة والثبات بعيداً عن التوتر الدرامي',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Sudden last-minute changes without reason frustrate you',
        'Can resist unproven ideas even when old rules bend',
        'Carries heavy responsibility quietly without delegating',
        'Direct tone can sound strict when under tight deadlines',
      ],
      ar: [
        'التغييرات المفاجئة في اللحظة الأخيرة بلا مبرر تزعجك بشدة',
        'قد تتردد أمام الأفكار الجديدة حتى حين تضعف القواعد القديمة',
        'تحمل مسؤوليات كبيرة بصمت بدلاً من تفويض جزء منها',
        'قد تبدو نبرتك صارمة تحت ضغط المواعيد النهائية',
      ],
    },
    communicationAndTeam: {
      en: 'Teams rely on you to keep promises. Invite one experimental idea per project so dependability stays paired with adaptability.',
      ar: 'يعتمد عليك الفريق كمرساة تحوّل الوعود إلى واقع. اترك مساحة لتجربة فكرة جديدة واحدة في كل مشروع حتى تقترن الدقة بالمرونة.',
    },
    growthRoadmap: {
      en: [
        'Leave a 10% buffer in plans specifically for surprises',
        'Ask “What if we tried a smaller test first?” before rejecting change',
        'Share credit and warm appreciation out loud with teammates',
      ],
      ar: [
        'اترك هامش 10% في خططك مخصصاً للمفاجآت غير المتوقعة',
        'اسأل «ماذا لو جرّبنا اختباراً صغيراً أولاً؟» قبل رفض التغيير',
        'أعلن تقديرك وامتنانك لجهود زملائك بصوت مسموع',
      ],
    },
  },
  ISFJ: {
    howYouThinkAndDecide: {
      en: 'You notice practical details and remember how people actually felt last time something went wrong. Your decisions favor steady care, reliability, and protecting what works well.',
      ar: 'تلاحظ التفاصيل العملية وتتذكر بدقة كيف شعر الناس في المواقف السابقة. قراراتك تميل للرعاية الثابتة، والاعتمادية، وحماية ما ينجح فعلاً.',
    },
    strengths: {
      en: [
        'Remembers small details that make people feel valued',
        'Follows through steadily on unglamorous essential work',
        'Creates calm, welcoming environments in stressful moments',
        'Balances empathy with grounded practical judgment',
      ],
      ar: [
        'تتذكر التفاصيل الصغيرة التي تشعر الناس بالتقدير الحقيقي',
        'تنفذ المهام الأساسية بهدوء وثبات حتى لو لم تكن لامعة',
        'تصنع أجواءً مريحة وهادئة وقت الأزمات',
        'تجمع بين التعاطف والحكم العملي الواقعي',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Says yes too often and quietly runs out of battery',
        'Avoids upsetting anyone even when rules are unfair',
        'Downplays your own achievements when others take spotlight',
        'Dislikes abrupt conflict or loud unpredictable environments',
      ],
      ar: [
        'تقول «نعم» أكثر من اللازم حتى تنفد طاقتك في صمت',
        'تتجنب إغضاب الآخرين حتى حين تكون القواعد غير عادلة',
        'تقلل من حجم إنجازاتك حين يتصدر غيرك الواجهة',
        'تنفر من الصدام المفاجئ والأجواء الصاخبة غير المستقرة',
      ],
    },
    communicationAndTeam: {
      en: 'Quiet consistency keeps your teams steady. Remember that honest boundaries protect the relationships you care about most.',
      ar: 'تحفظ تماسك الفريق باستقرارك الهادئ ولطفك العملي. تذكر أن الحدود الواضحة هي التي تحمي العلاقات التي تهمك على المدى الطويل.',
    },
    growthRoadmap: {
      en: [
        'Practice declining one low-priority favor per week politely',
        'Document your invisible work so teammates appreciate its scope',
        'Speak up early when workloads drift out of balance',
      ],
      ar: [
        'تدرّب على الاعتذار بلطف عن طلب واحد منخفض الأولوية أسبوعياً',
        'وثّق المجهود غير المرئي الذي تبذله ليقدّر الفريق حجمه',
        'تكلم مبكراً حين يختل توازن توزيع المهام',
      ],
    },
  },
  ESTJ: {
    howYouThinkAndDecide: {
      en: 'You turn chaos into clear checklists, roles, and timelines almost automatically. Decisions rest on practical results, clear rules, and accountability everyone can see.',
      ar: 'تحوّل الفوضى إلى قوائم مهام وأدوار وجداول زمنية واضحة بسلاسة. قراراتك تقوم على النتائج العملية والقواعد الصريحة والمسؤولية الواضحة أمام الجميع.',
    },
    strengths: {
      en: [
        'Executes large group efforts cleanly and on schedule',
        'Protects clear standards so quality stays predictable',
        'Speaks plainly without wasting time in vague hints',
        'Steps up willingly to manage tough logistics',
      ],
      ar: [
        'تنفذ الأعمال الجماعية الكبيرة بانضباط وفي مواعيدها',
        'تحافظ على معايير جودة ثابتة وواضحة للجميع',
        'تعبر بوضوح ومباشرة دون تلميحات مضيعة للوقت',
        'تتقدم بطواعية لإدارة الجوانب التنظيمية الصعبة',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Disorganized peers and missed commitments spark quick impatience',
        'May dismiss slower reflective thinking as hesitation',
        'Sticks to proven procedures even after conditions shift',
        'Can sound commanding during casual low-stakes chats',
      ],
      ar: [
        'الفوضى وعدم الالتزام بالمواعيد يثيران نفاد صبرك سريعاً',
        'قد تفسّر التفكير الهادئ المتأني على أنه تردد',
        'تتمسك بالإجراءات المعتادة حتى بعد تغير المعطيات',
        'قد تبدو نبرتك حازمة أكثر من اللازم في النقاشات العادية',
      ],
    },
    communicationAndTeam: {
      en: 'People count on your steadiness. Softening your entry with curiosity unlocks far better ideas from creative and introverted peers.',
      ar: 'يعتمد عليك الجميع لإبقاء المشاريع واقعية ومنضبطة. بداية النقاش بنبرة فضولية تفتح أمامك أفكاراً رائعة من الزملاء الأكثر هدوءاً أو إبداعاً.',
    },
    growthRoadmap: {
      en: [
        'Separate urgent deadlines from everyday preferences',
        'Give creative teammates brief exploration windows before locking scope',
        'Check in on how people feel, not only whether tasks are green',
      ],
      ar: [
        'افصل بين المواعيد الحرجة فعلاً وتفضيلاتك الشخصية اليومية',
        'امنح المبدعين نافذة قصيرة للاستكشاف قبل إغلاق نطاق العمل',
        'اسأل الناس عن حالهم لا عن حالة المهام وحدها',
      ],
    },
  },
  ESFJ: {
    howYouThinkAndDecide: {
      en: 'Harmony, practical fairness, and keeping everyone included sit at the center of your decisions. Under pressure, you organize real help quickly and check in so nobody gets left behind.',
      ar: 'تهتم بالانسجام والعدالة العملية وإشراك الجميع. وتحت الضغط ترتّب الدعم الملموس بسرعة وتتفقد كل شخص حتى لا يُترك أحد خلف الآخرين.',
    },
    strengths: {
      en: [
        'Builds warm, cooperative teams where newcomers feel safe',
        'Organizes events and group schedules smoothly',
        'Turns empathy into concrete practical action',
        'Stays dependable and responsive in day-to-day follow-through',
      ],
      ar: [
        'تبني فرقاً دافئة ومتعاونة يشعر فيها الجديد بالأمان',
        'تنظم الفعاليات والجداول الجماعية بسلاسة عالية',
        'تحوّل التعاطف إلى مساعدة عملية ملموسة',
        'تبقى حاضراً وموثوقاً في المتابعة اليومية',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Tension or feeling unappreciated hits morale hard',
        'Over-adapts to keep everyone smiling at personal cost',
        'Struggles to stay detached when making unpopular calls',
        'Can read neutral brevity as someone being upset',
      ],
      ar: [
        'التوتر أو الشعور بغياب التقدير يؤثران في معنوياتك سريعاً',
        'تتأقلم أكثر من اللازم لإرضاء الجميع على حساب نفسك',
        'تجد صعوبة في الانفصال العاطفي عند القرارات غير الشعبية',
        'قد تفسّر الرسائل المختصرة المحايدة كعلامة ضيق أو غضب',
      ],
    },
    communicationAndTeam: {
      en: 'Your warmth makes collaboration effortless. Balance caring for the group with trusting that healthy disagreement actually strengthens good teams.',
      ar: 'دفء حضورك يجعل العمل الجماعي سلساً ومريحاً. وازن بين حرصك على الود وثقتك أن الاختلاف الصحي يقوّي الفريق ولا يفرقه.',
    },
    growthRoadmap: {
      en: [
        'Pause before assuming silence means disapproval',
        'Ask directly for appreciation or support when you need it',
        'Practice making one clear decision even if not everyone loves it',
      ],
      ar: [
        'تريث قبل أن تفسّر الصمت على أنه عدم رضا',
        'اطلب الدعم أو التقدير مباشرة حين تحتاجه',
        'تدرّب على حسم قرار واضح حتى لو لم يعجب الجميع',
      ],
    },
  },
  ISTP: {
    howYouThinkAndDecide: {
      en: 'Things break physically, and you stay the coolest person in the room. Rather than debating theory, you inspect what is right in front of you, run a fast hands-on test, and fix the core mechanism cleanly.',
      ar: 'تكون الأهدأ حين يتعطل شيء حقيقي أمامك. بدلاً من الجدل النظري، تفحص المعطيات المباشرة، وتختبر حلاً عملياً سريعاً، وتصلح الجذر دون تعقيد.',
    },
    strengths: {
      en: [
        'Calm, sharp troubleshooter under sudden emergencies',
        'Masters tools, hardware, and systems through direct trial',
        'Saves time by cutting decorative bloat and useless rules',
        'Respects autonomy and adapts fast to shifting realities',
      ],
      ar: [
        'هادئ وبارع في حل الأعطال المفاجئة تحت الضغط',
        'تتقن الأدوات والأنظمة عبر التجربة المباشرة السريعة',
        'تختصر الوقت بحذف التعقيد الشكلي والقواعد غير المفيدة',
        'تحترم الاستقلالية وتتأقلم بسرعة مع تغير الواقع',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Long abstract meetings and strict schedules drain you fast',
        'Keeps plans inside your head until people feel left out',
        'Can jump into fixes before reading emotional context',
        'Loses interest quickly once a problem feels predictable',
      ],
      ar: [
        'الاجتماعات النظرية الطويلة والجداول الصارمة تستنزفك سريعاً',
        'تحتفظ بخطتك في ذهنك حتى يشعر الآخرون أنهم خارج الصورة',
        'قد تقفز لإصلاح العطل قبل قراءة السياق الإنساني للموقف',
        'تفقد اهتمامك سريعاً بمجرد أن يصبح التحدي مألوفاً',
      ],
    },
    communicationAndTeam: {
      en: 'Your low-ego competence earns quick respect. Giving teammates a quick two-line status update keeps your autonomy intact while building huge trust.',
      ar: 'كفاءتك الهادئة بعيداً عن الاستعراض تكسبك احتراماً سريعاً. إرسال تحديث مختصر من سطرين يحفظ استقلاليتك ويبني ثقة كبيرة مع الفريق.',
    },
    growthRoadmap: {
      en: [
        'Send a brief heads-up before changing shared setups',
        'Invest in one longer-horizon skill that compounds over years',
        'Pause to verify what kind of help someone wants before fixing it',
      ],
      ar: [
        'أرسل إشعاراً سريعاً قبل تعديل أي نظام مشترك',
        'استثمر في مهارة طويلة المدى يتراكم عائدها مع الوقت',
        'تحقق من نوع المساعدة المطلوبة قبل القفز إلى الإصلاح',
      ],
    },
  },
  ISFP: {
    howYouThinkAndDecide: {
      en: 'You experience life closely and judge choices by authenticity and lived feel. Quiet freedom, honest craft, and action over speeches suit you best.',
      ar: 'تعيش اللحظة بانتباه وتقيس خياراتك بالصدق والراحة الداخلية. تفضّل الحرية الهادئة، والإتقان الصادق، وإظهار الاهتمام بالفعل لا بالكلام المنمق.',
    },
    strengths: {
      en: [
        'Sharp aesthetic sense and attention to real-world craft',
        'Stays open-minded and gentle with diverse personalities',
        'Improvises gracefully without losing calm',
        'Stays true to personal values without forcing them on others',
      ],
      ar: [
        'حس جمالي دقيق واهتمام حقيقي بجودة الصنعة والتفاصيل',
        'منفتح وهادئ في التعامل مع الشخصيات المختلفة',
        'تتأقلم وترتجل بمرونة ودون ضجيج',
        'تتمسك بقيمك بصدق دون فرضها على الآخرين',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Heavy micromanagement or rigid confrontation makes you retreat',
        'Avoids long-range planning until urgency forces action',
        'Takes subtle tension hard without explaining why',
        'Leaves promising projects unfinished when mood dips',
      ],
      ar: [
        'الرقابة الثقيلة والمواجهات الحادة تدفعانك للانسحاب',
        'تؤجل التخطيط بعيد المدى حتى تفرضه الضرورة',
        'تتأثر بالتوتر الخفي دون أن تفصح عن السبب',
        'قد تترك مشاريع جميلة دون إتمام حين ينخفض المزاج',
      ],
    },
    communicationAndTeam: {
      en: 'Grounded calm follows you everywhere. Letting others see your thinking process early makes collaboration much smoother.',
      ar: 'تمنح أي فريق هدوءاً واقعياً وذوقاً غير متكلّف. مشاركة خطوات تفكيرك مبكراً تجعل التعاون معك أكثر سلاسة بكثير.',
    },
    growthRoadmap: {
      en: [
        'Keep one simple weekly anchor task even on low-energy days',
        'Name discomfort directly instead of disappearing quietly',
        'Protect creative sandbox time alongside clear delivery dates',
      ],
      ar: [
        'التزم بمهمة أسبوعية بسيطة واحدة حتى في أيام انخفاض الطاقة',
        'عبّر عن ضيقك بوضوح بدلاً من الابتعاد الصامت',
        'احمِ وقت التجربة الإبداعية بجانب مواعيد تسليم واضحة',
      ],
    },
  },
  ESTP: {
    howYouThinkAndDecide: {
      en: 'Real-time feedback beats thick slide decks every time. When something moves fast, you read the exact situation, take a smart calculated shot, and adjust immediately on contact.',
      ar: 'تثق بنتائج الواقع الفورية أكثر من العروض النظرية المطولة. حين تتسارع الأحداث، تقرأ المشهد بدقة، وتتخذ خطوة محسوبة، وتعدّل فوراً أثناء التنفيذ.',
    },
    strengths: {
      en: [
        'Acts decisively when others freeze in analysis',
        'Reads social signals and practical leverage fast',
        'Turns dry plans into lively hands-on experiments',
        'Bounces back quickly from setbacks without brooding',
      ],
      ar: [
        'تتحرك بحسم بينما يتجمد الآخرون في التحليل',
        'تلتقط الإشارات الاجتماعية والفرص العملية بسرعة',
        'تحوّل الخطط الجافة إلى تجارب حية وملموسة',
        'تنهض من الإخفاق سريعاً دون إطالة في الندم',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Slow paperwork and abstract speculation bore you quickly',
        'Shortcuts today can create cleanup costs next month',
        'Direct competitive edge can overlook quieter sensitivities',
        'Underestimates long-term compounding when chasing instant wins',
      ],
      ar: [
        'الإجراءات الورقية البطيئة والنقاشات المجردة تشعرك بالملل سريعاً',
        'الاختصارات السريعة اليوم قد تصنع تكلفة إصلاح لاحقاً',
        'اندفاعك التنافسي قد يتجاهل مشاعر الأكثر هدوءاً',
        'قد تغفل العائد التراكمي البعيد حين تلاحق المكسب السريع',
      ],
    },
    communicationAndTeam: {
      en: 'Your energy gets stalled projects moving immediately. Pair bold real-time moves with a quick check on downstream impact so speed stays sustainable.',
      ar: 'طاقتك تحرك المشاريع المتوقفة فوراً. اقرن جرأتك اللحظية بمراجعة سريعة للآثار اللاحقة حتى تبقى السرعة مستدامة.',
    },
    growthRoadmap: {
      en: [
        'Ask “What breaks in three months if we rush this?” once before shipping',
        'Set reminders for boring maintenance before it becomes an emergency',
        'Give teammates space to finish thinking before pushing for a call',
      ],
      ar: [
        'اسأل «ما الذي قد ينهار بعد 3 أشهر لو استعجلنا؟» قبل التنفيذ',
        'ضع تذكيرات للصيانة الروتينية قبل أن تتحول لطوارئ',
        'امنح الفريق لحظة للتفكير قبل الضغط نحو قرار فوري',
      ],
    },
  },
  ESFP: {
    howYouThinkAndDecide: {
      en: 'You stay present and tuned to the people right in front of you. Choices come down to what builds real warmth, shared energy, and immediate practical value.',
      ar: 'تبقى حاضراً ويقظاً ومنتبهاً بصدق للناس أمامك. تتخذ قراراتك بما يصنع دفئاً حقيقياً وطاقة مشتركة وقيمة عملية ملموسة.',
    },
    strengths: {
      en: [
        'Lifts room morale naturally without forcing hype',
        'Adapts smoothly to live changes and unexpected guests',
        'Notices concrete ways to make experiences memorable',
        'Makes complex environments feel approachable and human',
      ],
      ar: [
        'ترفع معنويات المكان بطبيعية دون افتعال',
        'تتأقلم بسلاسة مع التغيرات المفاجئة أثناء التنفيذ',
        'تلاحظ التفاصيل التي تجعل التجربة حيّة لا تُنسى',
        'تجعل البيئات المعقدة أكثر بساطة وإنسانية',
      ],
    },
    blindSpotsAndTriggers: {
      en: [
        'Solitary rigid routines sap your energy fast',
        'Defers tough conflict or tedious budgets until late',
        'Says yes to fun opportunities before checking capacity',
        'Takes blunt cold critique as personal rejection',
      ],
      ar: [
        'الروتين الصارم المعزول يستنزف حيويتك بسرعة',
        'تؤجل المواجهات الصعبة أو الحسابات المملة لوقت متأخر',
        'توافق على الفرص الممتعة قبل فحص طاقتك ووقتك المتاح',
        'قد تفسّر النقد الجاف المباشر كرفض شخصي',
      ],
    },
    communicationAndTeam: {
      en: 'You keep collaboration human, vivid, and welcoming. Keeping one calm weekly plan gives your spontaneous strengths a reliable stage to shine.',
      ar: 'تجعل العمل الجماعي إنسانياً وحياً ومريحاً. وجود خطة أسبوعية هادئة واحدة يمنح عفويتك منصة ثابتة تتألق فوقها.',
    },
    growthRoadmap: {
      en: [
        'Write down top three priorities every Sunday night in 5 minutes',
        'Address awkward tension calmly while it is still small',
        'Ask trusted logical friends to stress-test big commitments',
      ],
      ar: [
        'دوّن أهم 3 أولويات كل ليلة أحد في 5 دقائق فقط',
        'عالج التوترات المزعجة بهدوء وهي لا تزال صغيرة',
        'استشر صديقاً منطقياً تثق به لاختبار الالتزامات الكبيرة',
      ],
    },
  },
};
