import { motion } from 'framer-motion';
import { ArrowLeft, Check, Clock, Info } from 'lucide-react';
import {
  formatLongDate,
  formatMoney,
  getFeeNote,
  getFees,
  type DepartmentId,
  type TabId,
  type YearId,
} from '../portalData';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { ContextSwitcher } from '../components/ContextSwitcher';

interface FeesViewProps {
  department: DepartmentId;
  year: YearId;
  paidMap: Record<string, boolean>;
  onDepartmentChange: (dept: DepartmentId) => void;
  onYearChange: (year: YearId) => void;
  onNavigate: (tab: TabId) => void;
}

export function FeesView({
  department,
  year,
  paidMap,
  onDepartmentChange,
  onYearChange,
  onNavigate,
}: FeesViewProps) {
  const feeList = getFees(year, paidMap);
  const total = feeList.reduce((sum, fee) => sum + fee.amount, 0);
  const paidTotal = feeList
    .filter((fee) => fee.paid)
    .reduce((sum, fee) => sum + fee.amount, 0);
  const remaining = total - paidTotal;
  const percent = total > 0 ? Math.round((paidTotal / total) * 100) : 0;

  return (
    <section className="sp-container" aria-labelledby="sp-fees-title">
      <div className="sp-view-head">
        <div>
          <h1 className="sp-view-title" id="sp-fees-title">
            المصروفات
          </h1>
          <p className="sp-view-sub">بنود الفصل ومواعيد السداد وحالة الدفع.</p>
        </div>

        <ContextSwitcher
          department={department}
          year={year}
          onDepartmentChange={onDepartmentChange}
          onYearChange={onYearChange}
          scopeId="fees"
        />
      </div>

      {/* Live Visual Metrics & Progress Bar */}
      <motion.div
        className="sp-card-elevated sp-fees-hero"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
      >
        <div className="sp-fees-metrics">
          <div className="sp-metric-box">
            <span className="sp-metric-label">الإجمالي</span>
            <AnimatedNumber
              value={total}
              format={(n) => `${Math.round(n).toLocaleString('en-US')} جنيه`}
              className="sp-metric-val"
            />
          </div>

          <div className="sp-metric-box">
            <span className="sp-metric-label">المدفوع</span>
            <AnimatedNumber
              value={paidTotal}
              format={(n) => `${Math.round(n).toLocaleString('en-US')} جنيه`}
              className={`sp-metric-val${paidTotal > 0 ? ' paid' : ''}`}
            />
          </div>

          <div className="sp-metric-box">
            <span className="sp-metric-label">المتبقي</span>
            <AnimatedNumber
              value={remaining}
              format={(n) => `${Math.round(n).toLocaleString('en-US')} جنيه`}
              className={`sp-metric-val${remaining > 0 ? ' due' : ' paid'}`}
            />
          </div>
        </div>

        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '12.5px',
              color: 'var(--sp-muted)',
              marginBottom: '6px',
            }}
          >
            <span>نسبة السداد</span>
            <span className="sp-tabular" style={{ fontWeight: 700, color: 'var(--sp-ink)' }}>
              {percent}%
            </span>
          </div>
          <div className="sp-progress-track">
            <motion.div
              className="sp-progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${percent}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 22 }}
            />
          </div>
        </div>
      </motion.div>

      {/* Itemized Fee Rows */}
      <div className="sp-card sp-fees-list-card">
        {feeList.map((fee, idx) => (
          <motion.div
            key={fee.key}
            className="sp-fee-row"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.04, duration: 0.22 }}
          >
            <div>
              <div className="sp-fee-row-title">{fee.name}</div>
              <div className="sp-fee-row-sub sp-tabular">
                آخر موعد: {formatLongDate(fee.dueDate)}
              </div>
            </div>

            <div className="sp-fee-row-end">
              <span className="sp-fee-row-amt sp-tabular">
                {formatMoney(fee.amount)}
              </span>
              {fee.paid ? (
                <motion.span
                  initial={{ scale: 0.85 }}
                  animate={{ scale: 1 }}
                  className="sp-badge sp-badge-paid"
                >
                  <Check size={12} strokeWidth={2.4} aria-hidden="true" />
                  <span>مدفوع</span>
                </motion.span>
              ) : (
                <span className="sp-badge sp-badge-due">
                  <Clock size={12} strokeWidth={2} aria-hidden="true" />
                  <span>مستحق</span>
                </span>
              )}
            </div>
          </motion.div>
        ))}

        <div className="sp-fees-footer">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              fontSize: '12.5px',
              color: 'var(--sp-muted)',
            }}
          >
            <Info size={15} aria-hidden="true" />
            <span>{getFeeNote(year)}</span>
          </div>

          <motion.button
            type="button"
            className="sp-btn sp-btn-primary"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate('pay')}
          >
            <span>انتقل للدفع (تجريبي)</span>
            <ArrowLeft size={16} strokeWidth={2.1} aria-hidden="true" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
