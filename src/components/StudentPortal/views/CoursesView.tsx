import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, ChevronDown } from 'lucide-react';
import {
  DEPARTMENTS,
  YEARS,
  getCourses,
  type DepartmentId,
  type YearId,
} from '../portalData';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { ContextSwitcher } from '../components/ContextSwitcher';

interface CoursesViewProps {
  department: DepartmentId;
  year: YearId;
  onDepartmentChange: (dept: DepartmentId) => void;
  onYearChange: (year: YearId) => void;
}

export function CoursesView({
  department,
  year,
  onDepartmentChange,
  onYearChange,
}: CoursesViewProps) {
  const courses = getCourses(year, department);
  const totalHours = courses.reduce((sum, item) => sum + item.hours, 0);
  const [openCodes, setOpenCodes] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (courses.length > 0) {
      setOpenCodes({ [courses[0].code]: true });
    }
  }, [year, department]);

  const toggleCourse = (code: string) => {
    setOpenCodes((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  return (
    <section className="sp-container" aria-labelledby="sp-courses-title">
      <div className="sp-view-head">
        <div>
          <h1 className="sp-view-title" id="sp-courses-title">
            المواد الدراسية
          </h1>
          <p className="sp-view-sub">
            مقررات الفصل الأول وموضوعات كل مادة (أمثلة للعرض).
          </p>
        </div>

        <ContextSwitcher
          department={department}
          year={year}
          onDepartmentChange={onDepartmentChange}
          onYearChange={onYearChange}
          scopeId="courses"
        />
      </div>

      <div className="sp-card sp-courses-stats">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '9px',
            fontWeight: 700,
            fontSize: '14px',
          }}
        >
          <BookOpen size={16} color="var(--sp-accent)" aria-hidden="true" />
          <span>
            {YEARS[year]} · {DEPARTMENTS[department]}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="sp-badge sp-badge-accent sp-tabular">
            <AnimatedNumber value={courses.length} /> مواد
          </span>
          <span className="sp-badge sp-badge-neutral sp-tabular">
            <AnimatedNumber value={totalHours} /> ساعة معتمدة
          </span>
        </div>
      </div>

      <div className="sp-course-list">
        {courses.map((course, idx) => {
          const isOpen = Boolean(openCodes[course.code]);
          const barWidth = Math.min(100, (course.hours / 4) * 100);
          return (
            <motion.article
              key={`${year}-${department}-${course.code}`}
              className={`sp-card sp-course-item${isOpen ? ' open' : ''}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04, duration: 0.24 }}
            >
              <button
                type="button"
                className="sp-course-btn"
                aria-expanded={isOpen}
                onClick={() => toggleCourse(course.code)}
              >
                <div className="sp-course-left">
                  <span className="sp-badge sp-badge-neutral sp-code">
                    {course.code}
                  </span>
                  <span className="sp-course-name">{course.name}</span>
                </div>

                <div className="sp-course-right">
                  <div className="sp-hours-bar" aria-hidden="true">
                    <motion.div
                      className="sp-hours-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${barWidth}%` }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <span className="sp-badge sp-badge-accent sp-tabular">
                    {course.hours} ساعات
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    style={{
                      display: 'grid',
                      placeItems: 'center',
                      color: 'var(--sp-muted)',
                    }}
                  >
                    <ChevronDown size={17} strokeWidth={1.9} aria-hidden="true" />
                  </motion.span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="sp-course-body">
                      <p className="sp-course-desc">{course.description}</p>
                      <div className="sp-topic-list">
                        {course.topics.map((topic, tIdx) => (
                          <motion.span
                            key={topic}
                            className="sp-topic-pill"
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: tIdx * 0.04, duration: 0.18 }}
                          >
                            {topic}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
