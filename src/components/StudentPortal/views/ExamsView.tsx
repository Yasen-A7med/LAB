import { motion } from 'framer-motion';
import { CalendarClock, Clock, MapPin } from 'lucide-react';
import {
  formatArabicDate,
  getDaysUntil,
  getExams,
  type DepartmentId,
  type YearId,
} from '../portalData';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { ContextSwitcher } from '../components/ContextSwitcher';

interface ExamsViewProps {
  department: DepartmentId;
  year: YearId;
  onDepartmentChange: (dept: DepartmentId) => void;
  onYearChange: (year: YearId) => void;
}

export function ExamsView({
  department,
  year,
  onDepartmentChange,
  onYearChange,
}: ExamsViewProps) {
  const exams = getExams(year, department);
  const firstExam = exams[0];
  const daysLeft = firstExam ? getDaysUntil(firstExam.date) : 0;

  return (
    <section className="sp-container" aria-labelledby="sp-exams-title">
      <div className="sp-view-head">
        <div>
          <h1 className="sp-view-title" id="sp-exams-title">
            جدول الامتحانات
          </h1>
          <p className="sp-view-sub">مواعيد نهاية الفصل (التواريخ أمثلة للعرض).</p>
        </div>

        <ContextSwitcher
          department={department}
          year={year}
          onDepartmentChange={onDepartmentChange}
          onYearChange={onYearChange}
          scopeId="exams"
        />
      </div>

      {daysLeft > 0 && firstExam && (
        <motion.div
          className="sp-exam-banner"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          role="status"
        >
          <div>
            <div
              style={{
                fontSize: '12px',
                color: 'var(--sp-hero-card-muted)',
                marginBottom: '4px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <CalendarClock size={14} aria-hidden="true" />
              <span>الامتحان القادم</span>
            </div>
            <div style={{ fontSize: '19px', fontWeight: 700 }}>
              {firstExam.course.name}
            </div>
            <div
              className="sp-tabular"
              style={{
                fontSize: '13px',
                color: 'var(--sp-hero-card-muted)',
                marginTop: '3px',
              }}
            >
              {formatArabicDate(firstExam.date, {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })}{' '}
              · {firstExam.time} · {firstExam.hall}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '7px',
              padding: '10px 18px',
              borderRadius: '14px',
              backgroundColor: 'rgba(59, 224, 181, 0.14)',
              border: '1px solid rgba(59, 224, 181, 0.28)',
            }}
          >
            <AnimatedNumber
              value={daysLeft}
              className="sp-big-num"
            />
            <span style={{ fontSize: '14px', fontWeight: 700 }}>يوم</span>
          </div>
        </motion.div>
      )}

      <div className="sp-exam-grid">
        {exams.map((exam, idx) => (
          <motion.article
            key={`${year}-${department}-${exam.course.code}`}
            className="sp-card sp-exam-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.045, duration: 0.24 }}
            whileHover={{ y: -2 }}
          >
            <div className="sp-date-tile">
              <span className="sp-date-num sp-tabular">
                {exam.date.getDate()}
              </span>
              <span className="sp-date-month">
                {formatArabicDate(exam.date, { month: 'long' })}
              </span>
            </div>

            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: '15.5px', fontWeight: 700 }}>
                  {exam.course.name}
                </span>
                <span className="sp-badge sp-badge-neutral sp-code">
                  {exam.course.code}
                </span>
              </div>

              <div className="sp-exam-meta-row">
                <span>{formatArabicDate(exam.date, { weekday: 'long' })}</span>
                <span
                  className="sp-tabular"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    color: 'var(--sp-accent)',
                    fontWeight: 700,
                  }}
                >
                  <Clock size={13} aria-hidden="true" />
                  <span>{exam.time}</span>
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <MapPin size={13} aria-hidden="true" />
                  <span>{exam.hall}</span>
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
