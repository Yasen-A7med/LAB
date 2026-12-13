import { motion } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Check,
  CreditCard,
  HelpCircle,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  formatArabicDate,
  formatLongDate,
  getCourses,
  getDaysUntil,
  getExams,
  getFees,
  type DepartmentId,
  type TabId,
  type YearId,
} from '../portalData';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { ContextSwitcher } from '../components/ContextSwitcher';

interface HomeViewProps {
  department: DepartmentId;
  year: YearId;
  paidMap: Record<string, boolean>;
  onDepartmentChange: (dept: DepartmentId) => void;
  onYearChange: (year: YearId) => void;
  onNavigate: (tab: TabId) => void;
}

const springCard = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 26,
};

export function HomeView({
  department,
  year,
  paidMap,
  onDepartmentChange,
  onYearChange,
  onNavigate,
}: HomeViewProps) {
  const courses = getCourses(year, department);
  const totalHours = courses.reduce((sum, item) => sum + item.hours, 0);
  const feeList = getFees(year, paidMap);
  const totalFees = feeList.reduce((sum, item) => sum + item.amount, 0);
  const paidFees = feeList
    .filter((f) => f.paid)
    .reduce((sum, item) => sum + item.amount, 0);
  const remainingFees = totalFees - paidFees;
  const paidPercent = totalFees > 0 ? Math.round((paidFees / totalFees) * 100) : 0;

  const unpaidFees = feeList
    .filter((fee) => !fee.paid)
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());

  const firstExam = getExams(year, department)[0];
  const daysLeft = getDaysUntil(firstExam.date);
  const examShortDate = formatArabicDate(firstExam.date, {
    day: 'numeric',
    month: 'long',
  });
  const examFullDate = formatArabicDate(firstExam.date, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const radius = 27;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - paidPercent / 100);

  return (
    <div className="sp-container">
      {/* Asymmetric Hero Bento Stage */}
      <section className="sp-hero-bento" aria-labelledby="sp-hero-heading">
        {/* Right Card: Concise Hero Statement + Instant Switcher */}
        <motion.div
          className="sp-card-elevated sp-hero-statement"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="sp-hero-eyebrow">
              <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
              <span>بوابة تفاعلية تجريبية · معهد العباسية</span>
            </span>

            <h1 className="sp-hero-title" id="sp-hero-heading">
              ترمك الدراسي كله… في شاشة واحدة
            </h1>

            <p className="sp-hero-lead">
              موادك، مصروفاتك، جدول امتحاناتك، والدفع من الموبايل في ثواني بدل الطابور.
            </p>
          </div>

          <div className="sp-hero-actions">
            <motion.button
              type="button"
              className="sp-btn sp-btn-primary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={springCard}
              onClick={() => onNavigate('pay')}
            >
              <span>ادفع المصروفات (تجريبي)</span>
              <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" />
            </motion.button>

            <motion.button
              type="button"
              className="sp-btn sp-btn-secondary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={springCard}
              onClick={() => onNavigate('courses')}
            >
              <span>تصفح المواد</span>
            </motion.button>
          </div>

          <div className="sp-hero-switcher-box">
            <span className="sp-switcher-caption">
              جرّب تغيير القسم والفرقة بضغطة واحدة وشاهد البيانات تتحدث فوراً:
            </span>
            <ContextSwitcher
              department={department}
              year={year}
              onDepartmentChange={onDepartmentChange}
              onYearChange={onYearChange}
              scopeId="home"
            />
          </div>
        </motion.div>

        {/* Left Side: Live Interactive Student Snapshot Bento */}
        <div className="sp-snapshot-grid" aria-label="ملخص سريع تفاعلي">
          {/* Tile 1: Exam Countdown Spotlight */}
          <motion.button
            type="button"
            className="sp-tile-exam"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06, duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => onNavigate('exams')}
          >
            <div className="sp-tile-top">
              <span className="sp-tile-label-light">
                <Calendar size={14} strokeWidth={1.9} aria-hidden="true" />
                <span>أول امتحان</span>
              </span>
              <span
                className="sp-badge sp-code"
                style={{
                  backgroundColor: 'rgba(59, 224, 181, 0.16)',
                  color: '#45e8be',
                }}
              >
                {firstExam.course.code}
              </span>
            </div>

            <div className="sp-big-counter">
              <AnimatedNumber
                value={Math.max(daysLeft, 0)}
                className="sp-big-num"
              />
              <span className="sp-big-unit">يوم متبقي</span>
            </div>

            <div>
              <div className="sp-tile-exam-course">{firstExam.course.name}</div>
              <div className="sp-tile-exam-meta sp-tabular">
                {examFullDate} · {firstExam.time}
              </div>
            </div>
          </motion.button>

          {/* Tile 2: Animated Tuition Progress Ring */}
          <motion.button
            type="button"
            className="sp-card sp-tile-fees"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.11, duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => onNavigate('fees')}
          >
            <div className="sp-tile-top">
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'var(--sp-muted)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <CreditCard size={14} strokeWidth={1.9} aria-hidden="true" />
                <span>المصروفات</span>
              </span>
              <span
                className={`sp-badge ${remainingFees === 0 ? 'sp-badge-paid' : 'sp-badge-warn'}`}
              >
                {remainingFees === 0 ? 'مسدد بالكامل' : 'مستحق'}
              </span>
            </div>

            <div className="sp-ring-row">
              <div className="sp-ring-wrap" aria-hidden="true">
                <svg width="68" height="68" viewBox="0 0 68 68">
                  <circle
                    cx="34"
                    cy="34"
                    r={radius}
                    fill="none"
                    stroke="var(--sp-surface-2)"
                    strokeWidth="6"
                  />
                  <motion.circle
                    cx="34"
                    cy="34"
                    r={radius}
                    fill="none"
                    stroke="var(--sp-accent)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: dashOffset }}
                    transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    transform="rotate(-90 34 34)"
                  />
                </svg>
                <span className="sp-ring-label sp-tabular">{paidPercent}%</span>
              </div>

              <div>
                <div className="sp-fee-val-lg">
                  <AnimatedNumber
                    value={remainingFees}
                    format={(n) => `${Math.round(n).toLocaleString('en-US')} ج`}
                  />
                </div>
                <div
                  className={`sp-fee-due-mini sp-tabular${remainingFees === 0 ? ' paid' : ''}`}
                >
                  {unpaidFees.length > 0
                    ? `قبل ${formatLongDate(unpaidFees[0].dueDate)}`
                    : 'كل البنود مدفوعة'}
                </div>
              </div>
            </div>

            <div
              style={{
                fontSize: '12px',
                color: 'var(--sp-muted)',
              }}
              className="sp-tabular"
            >
              الإجمالي: {totalFees.toLocaleString('en-US')} جنيه
            </div>
          </motion.button>

          {/* Tile 3: Semester Courses Strip */}
          <motion.button
            type="button"
            className="sp-card sp-tile-courses"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onNavigate('courses')}
          >
            <div className="sp-tile-top">
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--sp-ink)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                }}
              >
                <BookOpen size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>مواد الفصل</span>
              </span>
              <span className="sp-badge sp-badge-accent sp-tabular">
                <AnimatedNumber value={courses.length} /> مواد ·{' '}
                <AnimatedNumber value={totalHours} /> ساعة معتمدة
              </span>
            </div>

            <div className="sp-course-chips">
              {courses.map((course) => (
                <span key={course.code} className="sp-course-chip">
                  <span
                    className="sp-code"
                    style={{ fontSize: '11px', color: 'var(--sp-accent)' }}
                  >
                    {course.code}
                  </span>
                  <span>{course.name}</span>
                </span>
              ))}
            </div>
          </motion.button>
        </div>
      </section>

      {/* 4-Tile Quick Module Launcher */}
      <section className="sp-modules-grid" aria-label="الأقسام الرئيسية">
        {[
          {
            id: 'courses' as TabId,
            title: 'المواد الدراسية',
            desc: 'المقررات والمحتوى والساعات',
            badge: `${courses.length} مواد`,
            icon: BookOpen,
          },
          {
            id: 'fees' as TabId,
            title: 'المصروفات',
            desc: 'الأقساط وحالة السداد',
            badge: `${totalFees.toLocaleString('en-US')} ج`,
            icon: CreditCard,
          },
          {
            id: 'exams' as TabId,
            title: 'الامتحانات',
            desc: 'التاريخ والوقت والقاعة',
            badge: examShortDate,
            icon: Calendar,
          },
          {
            id: 'faq' as TabId,
            title: 'الأسئلة الشائعة',
            desc: 'إجابات فورية لشؤون الطلاب',
            badge: `${FAQ_ITEMS.length} أسئلة`,
            icon: HelpCircle,
          },
        ].map((mod, idx) => {
          const Icon = mod.icon;
          return (
            <motion.button
              key={mod.id}
              type="button"
              className="sp-card sp-module-card"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + idx * 0.04, duration: 0.28 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate(mod.id)}
            >
              <div className="sp-module-head">
                <span className="sp-module-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.9} />
                </span>
                <span className="sp-badge sp-badge-neutral sp-tabular">
                  {mod.badge}
                </span>
              </div>
              <div>
                <div className="sp-module-title">{mod.title}</div>
                <div className="sp-module-desc">{mod.desc}</div>
              </div>
            </motion.button>
          );
        })}
      </section>

      {/* Compact Value Strip (Students vs Staff) */}
      <section className="sp-value-grid" aria-label="قيمة البوابة">
        <motion.div
          className="sp-card sp-value-card"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.28 }}
        >
          <div className="sp-value-head">
            <User size={17} strokeWidth={2} color="var(--sp-accent)" aria-hidden="true" />
            <span>للطالب</span>
          </div>
          <div className="sp-value-items">
            <span className="sp-value-pill">
              <Check size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>كل بياناته في صفحة واحدة</span>
            </span>
            <span className="sp-value-pill">
              <Check size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>سداد أونلاين بدون زحمة</span>
            </span>
            <span className="sp-value-pill">
              <Check size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>إجابات فورية للأسئلة المتكررة</span>
            </span>
          </div>
        </motion.div>

        <motion.div
          className="sp-card sp-value-card"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.28 }}
        >
          <div className="sp-value-head">
            <Users size={17} strokeWidth={2} color="var(--sp-accent)" aria-hidden="true" />
            <span>للموظفين والإدارة</span>
          </div>
          <div className="sp-value-items">
            <span className="sp-value-pill">
              <Check size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>ضغط أقل عند شباك شؤون الطلاب</span>
            </span>
            <span className="sp-value-pill">
              <Check size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>تحديث المواد والمواعيد من مكان واحد</span>
            </span>
            <span className="sp-value-pill">
              <Check size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>متابعة المدفوعات بدون تسجيل يدوي</span>
            </span>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
