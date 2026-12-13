import { motion } from 'framer-motion';
import {
  DEPARTMENT_LIST,
  YEAR_LIST,
  type DepartmentId,
  type YearId,
} from '../portalData';

interface ContextSwitcherProps {
  department: DepartmentId;
  year: YearId;
  onDepartmentChange: (dept: DepartmentId) => void;
  onYearChange: (year: YearId) => void;
  scopeId: string;
}

export function ContextSwitcher({
  department,
  year,
  onDepartmentChange,
  onYearChange,
  scopeId,
}: ContextSwitcherProps) {
  return (
    <div className="sp-switcher" role="group" aria-label="اختيار القسم والفرقة">
      <div className="sp-seg-group" role="radiogroup" aria-label="القسم">
        {DEPARTMENT_LIST.map((item) => {
          const active = department === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              className={`sp-seg-btn${active ? ' active' : ''}`}
              onClick={() => onDepartmentChange(item.id)}
            >
              {active && (
                <motion.span
                  layoutId={`sp-dept-pill-${scopeId}`}
                  className="sp-seg-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                />
              )}
              <span className="sp-seg-text">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="sp-seg-group" role="radiogroup" aria-label="الفرقة">
        {YEAR_LIST.map((item) => {
          const active = year === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              className={`sp-seg-btn sp-tabular${active ? ' active' : ''}`}
              onClick={() => onYearChange(item.id)}
            >
              {active && (
                <motion.span
                  layoutId={`sp-year-pill-${scopeId}`}
                  className="sp-seg-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                />
              )}
              <span className="sp-seg-text">{item.short}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
