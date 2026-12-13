export type DepartmentId = 'acc' | 'mgt' | 'mis';
export type YearId = '1' | '2' | '3' | '4';
export type TabId = 'home' | 'courses' | 'fees' | 'exams' | 'faq' | 'pay';
export type PaymentMethod = 'بطاقة بنكية' | 'فوري' | 'محفظة إلكترونية';

export interface Course {
  code: string;
  name: string;
  hours: number;
  description: string;
  topics: string[];
}

export interface FeeDefinition {
  id: 't1' | 't2' | 'svc' | 'exam';
  name: string;
  shortName: string;
  amounts: Record<YearId, number>;
  dueDate: Date;
}

export interface FeeItem {
  key: string;
  id: FeeDefinition['id'];
  name: string;
  shortName: string;
  amount: number;
  dueDate: Date;
  paid: boolean;
}

export interface ExamItem {
  course: Course;
  date: Date;
  time: string;
  hall: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PaymentReceipt {
  transactionId: string;
  date: Date;
  studentId: string;
  method: PaymentMethod;
  department: DepartmentId;
  year: YearId;
  items: { name: string; amount: number }[];
  total: number;
}

export const DEPARTMENTS: Record<DepartmentId, string> = {
  acc: 'المحاسبة',
  mgt: 'الإدارة',
  mis: 'نظم المعلومات',
};

export const DEPARTMENT_LIST: { id: DepartmentId; label: string }[] = [
  { id: 'acc', label: 'المحاسبة' },
  { id: 'mgt', label: 'الإدارة' },
  { id: 'mis', label: 'نظم المعلومات' },
];

export const YEARS: Record<YearId, string> = {
  '1': 'الفرقة الأولى',
  '2': 'الفرقة الثانية',
  '3': 'الفرقة الثالثة',
  '4': 'الفرقة الرابعة',
};

export const YEAR_LIST: { id: YearId; label: string; short: string }[] = [
  { id: '1', label: 'الفرقة الأولى', short: 'فرقة 1' },
  { id: '2', label: 'الفرقة الثانية', short: 'فرقة 2' },
  { id: '3', label: 'الفرقة الثالثة', short: 'فرقة 3' },
  { id: '4', label: 'الفرقة الرابعة', short: 'فرقة 4' },
];

export const TABS: { id: TabId; label: string; shortLabel: string }[] = [
  { id: 'home', label: 'الرئيسية', shortLabel: 'الرئيسية' },
  { id: 'courses', label: 'المواد الدراسية', shortLabel: 'المواد' },
  { id: 'fees', label: 'المصروفات', shortLabel: 'المصروفات' },
  { id: 'exams', label: 'الامتحانات', shortLabel: 'الامتحانات' },
  { id: 'faq', label: 'الأسئلة الشائعة', shortLabel: 'الأسئلة' },
  { id: 'pay', label: 'الدفع', shortLabel: 'الدفع' },
];

export const PAYMENT_METHODS: {
  value: PaymentMethod;
  label: string;
  hint: string;
}[] = [
  {
    value: 'بطاقة بنكية',
    label: 'بطاقة بنكية',
    hint: 'تحويل لبوابة دفع آمنة',
  },
  {
    value: 'فوري',
    label: 'فوري',
    hint: 'كود سداد لأقرب منفذ',
  },
  {
    value: 'محفظة إلكترونية',
    label: 'محفظة إلكترونية',
    hint: 'طلب دفع مباشر للموبايل',
  },
];

export const FAQ_QUICK_CHIPS = ['دفع', 'أقساط', 'الكارت', 'الامتحانات', 'تحويل'];

const COMMON_COURSES: Record<YearId, Course[]> = {
  '1': [
    {
      code: 'CIS101',
      name: 'مقدمة في الحاسب الآلي',
      hours: 3,
      description: 'أساسيات الحاسب ومكوناته وبرامج المكاتب.',
      topics: ['مكونات الحاسب', 'أنظمة التشغيل', 'برامج المكاتب'],
    },
    {
      code: 'ENG101',
      name: 'اللغة الإنجليزية (1)',
      hours: 2,
      description: 'أساسيات اللغة ومفردات الأعمال.',
      topics: ['القواعد الأساسية', 'المفردات', 'المحادثة'],
    },
    {
      code: 'ECO101',
      name: 'مبادئ الاقتصاد',
      hours: 3,
      description: 'مدخل لفهم عمل الأسواق وقرارات المنشآت.',
      topics: ['الطلب والعرض', 'التكاليف', 'الدخل القومي'],
    },
    {
      code: 'MGT101',
      name: 'مبادئ الإدارة',
      hours: 3,
      description: 'وظائف الإدارة الأساسية وكيف تُدار المنشآت.',
      topics: ['التخطيط', 'التنظيم', 'الرقابة'],
    },
    {
      code: 'MAT101',
      name: 'رياضيات الأعمال',
      hours: 3,
      description: 'أدوات رياضية لحل مسائل الأعمال.',
      topics: ['الدوال', 'المصفوفات', 'التفاضل المبسط'],
    },
  ],
  '2': [
    {
      code: 'STA201',
      name: 'الإحصاء التطبيقي',
      hours: 3,
      description: 'أدوات إحصائية لتحليل بيانات الأعمال.',
      topics: ['مقاييس النزعة المركزية', 'الارتباط والانحدار', 'العينات'],
    },
    {
      code: 'ENG201',
      name: 'اللغة الإنجليزية (2)',
      hours: 2,
      description: 'مراسلات وتقارير الأعمال بالإنجليزية.',
      topics: ['المراسلات التجارية', 'كتابة التقارير', 'المحادثة'],
    },
    {
      code: 'LAW201',
      name: 'القانون التجاري',
      hours: 3,
      description: 'القواعد القانونية التي تحكم النشاط التجاري.',
      topics: ['الشركات التجارية', 'الأوراق التجارية', 'العقود'],
    },
  ],
  '3': [
    {
      code: 'ENG301',
      name: 'اللغة الإنجليزية (3)',
      hours: 2,
      description: 'لغة متخصصة في مجال الدراسة.',
      topics: ['المصطلحات المتخصصة', 'العروض الشفهية', 'قراءة النصوص'],
    },
    {
      code: 'RES301',
      name: 'مناهج البحث',
      hours: 2,
      description: 'أسس إعداد البحوث العلمية.',
      topics: ['صياغة المشكلة', 'جمع البيانات', 'كتابة البحث'],
    },
  ],
  '4': [
    {
      code: 'PRJ401',
      name: 'مشروع التخرج',
      hours: 4,
      description: 'مشروع تطبيقي يعده الطالب بإشراف عضو هيئة التدريس.',
      topics: ['اختيار الفكرة', 'التنفيذ', 'المناقشة'],
    },
    {
      code: 'ENG401',
      name: 'اللغة الإنجليزية (4)',
      hours: 2,
      description: 'مهارات لغوية للتوظيف والعمل.',
      topics: ['السيرة الذاتية', 'المقابلات', 'العروض التقديمية'],
    },
  ],
};

const SPECIALIZED_COURSES: Record<YearId, Record<DepartmentId, Course[]>> = {
  '1': {
    acc: [
      {
        code: 'ACC101',
        name: 'مبادئ المحاسبة',
        hours: 4,
        description: 'أساسيات تسجيل العمليات المالية.',
        topics: ['القيد المزدوج', 'دفتر اليومية والأستاذ', 'ميزان المراجعة'],
      },
    ],
    mgt: [
      {
        code: 'MKT101',
        name: 'مبادئ التسويق',
        hours: 3,
        description: 'مفاهيم التسويق وتقديم المنتج للسوق.',
        topics: ['المزيج التسويقي', 'تجزئة السوق', 'دورة حياة المنتج'],
      },
    ],
    mis: [
      {
        code: 'CIS102',
        name: 'أساسيات البرمجة',
        hours: 4,
        description: 'التفكير البرمجي وكتابة البرامج الأولى.',
        topics: ['الخوارزميات', 'المتغيرات والشروط', 'الحلقات والدوال'],
      },
    ],
  },
  '2': {
    acc: [
      {
        code: 'ACC201',
        name: 'محاسبة التكاليف',
        hours: 4,
        description: 'قياس وتحليل تكلفة المنتجات والخدمات.',
        topics: ['عناصر التكاليف', 'نظام الأوامر', 'تحليل التعادل'],
      },
      {
        code: 'ACC202',
        name: 'المحاسبة المالية (2)',
        hours: 3,
        description: 'إعداد القوائم المالية للشركات.',
        topics: ['قائمة الدخل', 'الميزانية', 'التدفقات النقدية'],
      },
    ],
    mgt: [
      {
        code: 'HRM201',
        name: 'إدارة الموارد البشرية',
        hours: 3,
        description: 'استقطاب العاملين وتنميتهم وتقييم أدائهم.',
        topics: ['الاختيار والتعيين', 'التدريب', 'تقييم الأداء'],
      },
      {
        code: 'OPM201',
        name: 'إدارة العمليات',
        hours: 3,
        description: 'تخطيط الإنتاج وضبط الجودة والمخزون.',
        topics: ['تخطيط الإنتاج', 'الجودة', 'المخزون'],
      },
    ],
    mis: [
      {
        code: 'CIS201',
        name: 'قواعد البيانات',
        hours: 4,
        description: 'تصميم قواعد البيانات والتعامل معها.',
        topics: ['النموذج العلائقي', 'لغة الاستعلام SQL', 'تصميم الجداول'],
      },
      {
        code: 'CIS202',
        name: 'تحليل وتصميم النظم',
        hours: 3,
        description: 'مراحل بناء نظم المعلومات.',
        topics: ['جمع المتطلبات', 'النمذجة', 'التصميم'],
      },
    ],
  },
  '3': {
    acc: [
      {
        code: 'ACC301',
        name: 'المراجعة',
        hours: 3,
        description: 'أسس فحص القوائم المالية وإبداء الرأي فيها.',
        topics: ['أهداف المراجعة', 'أدلة الإثبات', 'تقرير المراجع'],
      },
      {
        code: 'ACC302',
        name: 'المحاسبة الإدارية',
        hours: 3,
        description: 'استخدام المعلومات المحاسبية في القرارات الإدارية.',
        topics: ['الموازنات', 'تحليل الانحرافات', 'قرارات التسعير'],
      },
    ],
    mgt: [
      {
        code: 'MGT301',
        name: 'السلوك التنظيمي',
        hours: 3,
        description: 'سلوك الأفراد والجماعات داخل المنظمات.',
        topics: ['الدافعية', 'القيادة', 'العمل الجماعي'],
      },
      {
        code: 'FIN301',
        name: 'الإدارة المالية',
        hours: 3,
        description: 'قرارات التمويل والاستثمار في المنشآت.',
        topics: ['القيمة الزمنية للنقود', 'هيكل التمويل', 'تقييم المشروعات'],
      },
    ],
    mis: [
      {
        code: 'CIS301',
        name: 'شبكات الحاسب',
        hours: 3,
        description: 'أساسيات الشبكات ونقل البيانات.',
        topics: ['نماذج الشبكات', 'العنونة', 'أجهزة الشبكة'],
      },
      {
        code: 'CIS302',
        name: 'تطوير تطبيقات الويب',
        hours: 4,
        description: 'بناء مواقع وتطبيقات ويب بسيطة.',
        topics: ['HTML وCSS', 'JavaScript', 'التعامل مع قواعد البيانات'],
      },
    ],
  },
  '4': {
    acc: [
      {
        code: 'ACC401',
        name: 'محاسبة متقدمة',
        hours: 3,
        description: 'موضوعات متقدمة في المحاسبة المالية.',
        topics: ['اندماج الشركات', 'القوائم المجمعة', 'المحاسبة الدولية'],
      },
      {
        code: 'ACC402',
        name: 'نظم المعلومات المحاسبية',
        hours: 3,
        description: 'استخدام الحاسب في تشغيل البيانات المحاسبية.',
        topics: ['دورة المعالجة', 'الرقابة الداخلية', 'البرامج المحاسبية'],
      },
    ],
    mgt: [
      {
        code: 'MGT401',
        name: 'الإدارة الاستراتيجية',
        hours: 3,
        description: 'رسم الاستراتيجيات وتنفيذها في المنظمات.',
        topics: ['تحليل البيئة', 'صياغة الاستراتيجية', 'التنفيذ والرقابة'],
      },
      {
        code: 'MGT402',
        name: 'إدارة المشروعات',
        hours: 3,
        description: 'تخطيط المشروعات ومتابعتها.',
        topics: ['جدولة المشروع', 'الموارد', 'المخاطر'],
      },
    ],
    mis: [
      {
        code: 'CIS401',
        name: 'أمن المعلومات',
        hours: 3,
        description: 'حماية البيانات والنظم من المخاطر.',
        topics: ['التهديدات', 'التشفير', 'سياسات الأمان'],
      },
      {
        code: 'CIS402',
        name: 'نظم دعم القرار',
        hours: 3,
        description: 'أدوات تحليل البيانات لدعم الإدارة.',
        topics: ['مصادر البيانات', 'التقارير', 'لوحات المتابعة'],
      },
    ],
  },
};

export const FEE_DEFINITIONS: FeeDefinition[] = [
  {
    id: 't1',
    name: 'القسط الأول من المصروفات الدراسية',
    shortName: 'القسط الأول',
    amounts: { '1': 4500, '2': 5000, '3': 5500, '4': 6000 },
    dueDate: new Date(2026, 11, 31),
  },
  {
    id: 't2',
    name: 'القسط الثاني من المصروفات الدراسية',
    shortName: 'القسط الثاني',
    amounts: { '1': 4500, '2': 5000, '3': 5500, '4': 6000 },
    dueDate: new Date(2027, 2, 1),
  },
  {
    id: 'svc',
    name: 'رسوم الخدمات والأنشطة',
    shortName: 'الخدمات والأنشطة',
    amounts: { '1': 500, '2': 500, '3': 500, '4': 500 },
    dueDate: new Date(2026, 11, 31),
  },
  {
    id: 'exam',
    name: 'رسوم الامتحانات',
    shortName: 'رسوم الامتحانات',
    amounts: { '1': 500, '2': 500, '3': 500, '4': 500 },
    dueDate: new Date(2027, 0, 5),
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'إزاي أعرف المواد المطلوب مني أدرسها في الفصل؟',
    answer:
      'من صفحة المواد اختار القسم والفرقة، وهتلاقي كل المواد مع عدد الساعات ومحتوى كل مادة.',
  },
  {
    question: 'هل أقدر أدفع المصروفات على أقساط؟',
    answer:
      'حسب لائحة المعهد. في النموذج ده المصروفات مقسمة على قسطين بمواعيد سداد واضحة.',
  },
  {
    question: 'إزاي أدفع من الموبايل من غير ما أروح المعهد؟',
    answer:
      'اختار البنود وطريقة الدفع من صفحة الدفع، وفي النسخة الفعلية بتتحول مباشرة لبوابة الدفع الآمنة.',
  },
  {
    question: 'هل الموقع بيحفظ بيانات الكارت بتاعي؟',
    answer:
      'لا. بيانات البطاقة بتتكتب في صفحة بوابة الدفع المعتمدة فقط، والموقع لا يراها ولا يخزنها.',
  },
  {
    question: 'امتى ينزل جدول الامتحانات؟',
    answer:
      'بيظهر في صفحة الامتحانات فور اعتماده من شؤون الطلاب بالتاريخ والوقت والقاعة.',
  },
  {
    question: 'إزاي أقدم على تحويل أو إعادة قيد؟',
    answer:
      'بتقدم في شؤون الطلاب بالمستندات المطلوبة، وفي النسخة الكاملة هتلاقي قائمة المستندات والمواعيد هنا.',
  },
  {
    question: 'الفلوس اتخصمت من حسابي والإيصال ما ظهرش، أعمل إيه؟',
    answer:
      'احتفظ برقم العملية وتواصل مع شؤون الطلاب، ويتم التحقق الفوري من سجل بوابة الدفع.',
  },
  {
    question: 'نسيت الكود الجامعي أو بيانات الدخول، أعمل إيه؟',
    answer:
      'هتتوفر استعادة فورية بالرقم القومي أو الموبايل المسجل، مع دعم مباشر من شؤون الطلاب.',
  },
];

export function formatMoney(amount: number): string {
  return `${amount.toLocaleString('en-US')} جنيه`;
}

export function formatArabicDate(
  date: Date,
  options: Intl.DateTimeFormatOptions
): string {
  return new Intl.DateTimeFormat('ar-EG-u-nu-latn', options).format(date);
}

export function formatLongDate(date: Date): string {
  return formatArabicDate(date, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function getCourses(year: YearId, department: DepartmentId): Course[] {
  return [...COMMON_COURSES[year], ...SPECIALIZED_COURSES[year][department]];
}

export function getFees(
  year: YearId,
  paidMap: Record<string, boolean>
): FeeItem[] {
  return FEE_DEFINITIONS.map((fee) => {
    const key = `${year}-${fee.id}`;
    return {
      key,
      id: fee.id,
      name: fee.name,
      shortName: fee.shortName,
      amount: fee.amounts[year],
      dueDate: fee.dueDate,
      paid: Boolean(paidMap[key]),
    };
  });
}

export function getExams(year: YearId, department: DepartmentId): ExamItem[] {
  const list = getCourses(year, department);
  const base = new Date(2027, 0, 17);
  let offset = 0;

  return list.map((course, index) => {
    const date = new Date(base.getTime());
    date.setDate(base.getDate() + offset);
    if (date.getDay() === 5) {
      date.setDate(date.getDate() + 1);
    }
    offset = Math.round((date.getTime() - base.getTime()) / 864e5) + 2;
    return {
      course,
      date,
      time: index % 2 === 0 ? '10:00 صباحًا' : '1:00 ظهرًا',
      hall: `قاعة ${(index % 3) + 1}`,
    };
  });
}

export function getDaysUntil(date: Date): number {
  return Math.ceil((date.getTime() - Date.now()) / 864e5);
}

export function getFeeNote(year: YearId): string {
  return year === '4'
    ? 'إجمالي الفرقة الرابعة 13,000 جنيه (تقسيم البنود مثال للعرض).'
    : 'أرقام هذه الفرقة أمثلة للعرض لحين اعتماد اللائحة الفعلية.';
}
