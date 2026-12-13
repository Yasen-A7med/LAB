import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  CreditCard,
  Loader2,
  ReceiptText,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  DEPARTMENTS,
  PAYMENT_METHODS,
  YEARS,
  formatLongDate,
  formatMoney,
  getFees,
  type DepartmentId,
  type PaymentMethod,
  type PaymentReceipt,
  type TabId,
  type YearId,
} from '../portalData';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { ContextSwitcher } from '../components/ContextSwitcher';

interface PayViewProps {
  department: DepartmentId;
  year: YearId;
  paidMap: Record<string, boolean>;
  receipt: PaymentReceipt | null;
  onDepartmentChange: (dept: DepartmentId) => void;
  onYearChange: (year: YearId) => void;
  onPaymentComplete: (paidKeys: string[], receipt: PaymentReceipt) => void;
  onResetReceipt: () => void;
  onNavigate: (tab: TabId) => void;
}

function MethodIcon({ method }: { method: PaymentMethod }) {
  if (method === 'بطاقة بنكية') {
    return <CreditCard size={20} strokeWidth={1.85} aria-hidden="true" />;
  }
  if (method === 'فوري') {
    return <ReceiptText size={20} strokeWidth={1.85} aria-hidden="true" />;
  }
  return <Smartphone size={20} strokeWidth={1.85} aria-hidden="true" />;
}

export function PayView({
  department,
  year,
  paidMap,
  receipt,
  onDepartmentChange,
  onYearChange,
  onPaymentComplete,
  onResetReceipt,
  onNavigate,
}: PayViewProps) {
  const fees = getFees(year, paidMap);
  const [selectedKeys, setSelectedKeys] = useState<string[]>(() =>
    fees.filter((f) => !f.paid).map((f) => f.key)
  );
  const [studentId, setStudentId] = useState('');
  const [method, setMethod] = useState<PaymentMethod>('بطاقة بنكية');
  const [error, setError] = useState<string | null>(null);
  const [shakeCount, setShakeCount] = useState(0);
  const [stage, setStage] = useState<'idle' | 'connecting' | 'confirming'>('idle');
  const [copied, setCopied] = useState(false);

  const studentIdRef = useRef<HTMLInputElement>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const unpaid = getFees(year, paidMap)
      .filter((f) => !f.paid)
      .map((f) => f.key);
    setSelectedKeys(unpaid);
    setError(null);
  }, [year, paidMap]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const isProcessing = stage !== 'idle';

  const toggleFee = (key: string) => {
    setError(null);
    setSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const selectedFees = fees.filter(
    (fee) => !fee.paid && selectedKeys.includes(fee.key)
  );
  const selectedTotal = selectedFees.reduce((sum, fee) => sum + fee.amount, 0);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (isProcessing) return;

    if (selectedFees.length === 0) {
      setError('اختار بند واحد على الأقل للدفع.');
      setShakeCount((c) => c + 1);
      return;
    }

    const trimmedId = studentId.trim();
    if (!trimmedId) {
      setError('اكتب الكود الجامعي (أي رقم للتجربة).');
      setShakeCount((c) => c + 1);
      studentIdRef.current?.focus();
      return;
    }

    setError(null);
    setStage('connecting');

    const t1 = window.setTimeout(() => setStage('confirming'), 550);
    const t2 = window.setTimeout(() => {
      const transactionId = `DEMO-${Math.floor(10000 + Math.random() * 89999)}`;
      const nextReceipt: PaymentReceipt = {
        transactionId,
        date: new Date(),
        studentId: trimmedId,
        method,
        department,
        year,
        items: selectedFees.map((f) => ({ name: f.name, amount: f.amount })),
        total: selectedTotal,
      };
      setStage('idle');
      onPaymentComplete(
        selectedFees.map((f) => f.key),
        nextReceipt
      );
    }, 1200);

    timersRef.current.push(t1, t2);
  };

  const handleCopyId = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts.
    }
  };

  if (receipt) {
    return (
      <section className="sp-container" aria-labelledby="sp-receipt-title">
        <div className="sp-view-head">
          <div>
            <h1 className="sp-view-title" id="sp-receipt-title">
              تم الدفع (تجريبي)
            </h1>
            <p className="sp-view-sub">
              إيصال للعرض فقط ولا يمثل أي خصم مالي حقيقي.
            </p>
          </div>
        </div>

        <motion.div
          className="sp-receipt done"
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          role="status"
        >
          <div className="sp-receipt-head">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--sp-paid-bg)',
                  color: 'var(--sp-paid-ink)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <motion.path
                    d="M5 13l4 4L19 7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.45, delay: 0.12 }}
                  />
                </svg>
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '15.5px' }}>
                  إيصال تجريبي
                </div>
                <div style={{ fontSize: '12px', color: 'var(--sp-muted)' }}>
                  تم تحديث حالة البنود في الجلسة
                </div>
              </div>
            </div>

            <motion.button
              type="button"
              className="sp-copy-btn"
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCopyId(receipt.transactionId)}
            >
              {copied ? (
                <>
                  <Check size={13} color="var(--sp-paid-ink)" aria-hidden="true" />
                  <span>تم النسخ</span>
                </>
              ) : (
                <>
                  <Copy size={13} aria-hidden="true" />
                  <span className="sp-code">{receipt.transactionId}</span>
                </>
              )}
            </motion.button>
          </div>

          <div className="sp-receipt-rows">
            <div className="sp-receipt-row">
              <span>رقم العملية</span>
              <strong className="sp-code">{receipt.transactionId}</strong>
            </div>
            <div className="sp-receipt-row">
              <span>التاريخ</span>
              <strong className="sp-tabular">{formatLongDate(receipt.date)}</strong>
            </div>
            <div className="sp-receipt-row">
              <span>الكود الجامعي</span>
              <strong className="sp-code">{receipt.studentId}</strong>
            </div>
            <div className="sp-receipt-row">
              <span>القسم والفرقة</span>
              <strong>
                {YEARS[receipt.year]} · {DEPARTMENTS[receipt.department]}
              </strong>
            </div>
            <div className="sp-receipt-row">
              <span>طريقة الدفع</span>
              <strong>{receipt.method}</strong>
            </div>
          </div>

          <div className="sp-receipt-rows">
            {receipt.items.map((item) => (
              <div key={item.name} className="sp-receipt-row">
                <span>{item.name}</span>
                <strong className="sp-tabular">{formatMoney(item.amount)}</strong>
              </div>
            ))}
          </div>

          <div className="sp-receipt-total">
            <span>الإجمالي</span>
            <span className="sp-tabular">{formatMoney(receipt.total)}</span>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <motion.button
              type="button"
              className="sp-btn sp-btn-primary"
              whileTap={{ scale: 0.97 }}
              onClick={onResetReceipt}
            >
              دفع بنود أخرى
            </motion.button>
            <motion.button
              type="button"
              className="sp-btn sp-btn-secondary"
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate('fees')}
            >
              عرض المصروفات
            </motion.button>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="sp-container" aria-labelledby="sp-pay-title">
      <div className="sp-view-head">
        <div>
          <h1 className="sp-view-title" id="sp-pay-title">
            دفع المصروفات (تجريبي)
          </h1>
          <p className="sp-view-sub">
            محاكاة فورية للسداد — لا يوجد خصم حقيقي ولا تكتب بيانات كارت فعلية.
          </p>
        </div>

        <ContextSwitcher
          department={department}
          year={year}
          onDepartmentChange={onDepartmentChange}
          onYearChange={onYearChange}
          scopeId="pay"
        />
      </div>

      <form className="sp-pay-grid" onSubmit={handleSubmit} noValidate>
        <div className="sp-card sp-pay-form-card">
          {/* Fee Selection */}
          <div>
            <span className="sp-section-label">1. اختار البنود المطلوب سدادها</span>
            <div className="sp-check-stack">
              {fees.map((fee) => {
                const isChecked = !fee.paid && selectedKeys.includes(fee.key);
                return (
                  <motion.label
                    key={fee.key}
                    className={`sp-check-row${isChecked ? ' checked' : ''}${fee.paid ? ' disabled' : ''}`}
                    whileTap={fee.paid ? undefined : { scale: 0.99 }}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      disabled={fee.paid || isProcessing}
                      onChange={() => toggleFee(fee.key)}
                      style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}
                    />
                    <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
                      <span
                        className={`sp-check-box${isChecked || fee.paid ? ' checked' : ''}`}
                        aria-hidden="true"
                      >
                        {(isChecked || fee.paid) && (
                          <Check size={13} strokeWidth={2.7} />
                        )}
                      </span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '14px' }}>
                          {fee.name}
                        </div>
                        <div
                          className="sp-tabular"
                          style={{ fontSize: '12px', color: 'var(--sp-muted)' }}
                        >
                          آخر موعد: {formatLongDate(fee.dueDate)}
                        </div>
                      </div>
                    </div>

                    {fee.paid ? (
                      <span className="sp-badge sp-badge-paid">مدفوع</span>
                    ) : (
                      <strong className="sp-tabular" style={{ fontSize: '14.5px' }}>
                        {formatMoney(fee.amount)}
                      </strong>
                    )}
                  </motion.label>
                );
              })}
            </div>
          </div>

          {/* Student ID */}
          <motion.div
            key={`sid-wrap-${shakeCount}`}
            animate={error ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.34 }}
          >
            <label className="sp-section-label" htmlFor="sid">
              2. الكود الجامعي (أي رقم للتجربة)
            </label>
            <input
              ref={studentIdRef}
              id="sid"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              className="sp-input sp-tabular"
              placeholder="مثال: 10458"
              value={studentId}
              disabled={isProcessing}
              onChange={(e) => {
                setStudentId(e.target.value);
                if (error) setError(null);
              }}
            />
          </motion.div>

          {/* Payment Method */}
          <div>
            <span className="sp-section-label" id="sp-method-heading">
              3. طريقة الدفع
            </span>
            <div
              className="sp-methods-grid"
              role="radiogroup"
              aria-labelledby="sp-method-heading"
            >
              {PAYMENT_METHODS.map((option) => {
                const isSelected = method === option.value;
                return (
                  <label key={option.value} className="sp-method-card">
                    <input
                      type="radio"
                      name="sp-pay-method"
                      value={option.value}
                      checked={isSelected}
                      disabled={isProcessing}
                      onChange={() => setMethod(option.value)}
                      style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}
                    />
                    {isSelected && (
                      <motion.span
                        layoutId="sp-pay-method-ring"
                        className="sp-method-ring"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                      />
                    )}
                    <span className="sp-method-inner">
                      <span style={{ color: isSelected ? 'var(--sp-accent)' : 'var(--sp-muted)' }}>
                        <MethodIcon method={option.value} />
                      </span>
                      <span>
                        <span className="sp-method-title" style={{ display: 'block' }}>
                          {option.label}
                        </span>
                        <span className="sp-method-hint" style={{ display: 'block' }}>
                          {option.hint}
                        </span>
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sticky Live Checkout Summary */}
        <aside className="sp-receipt" aria-label="ملخص السداد">
          <div className="sp-receipt-head">
            <span style={{ fontWeight: 700, fontSize: '15px' }}>ملخص السداد</span>
            <span className="sp-badge sp-badge-warn">تجريبي</span>
          </div>

          <div className="sp-receipt-rows">
            {selectedFees.length > 0 ? (
              selectedFees.map((fee) => (
                <div key={fee.key} className="sp-receipt-row">
                  <span>{fee.shortName}</span>
                  <strong className="sp-tabular">{formatMoney(fee.amount)}</strong>
                </div>
              ))
            ) : (
              <div className="sp-receipt-row">
                <span>لم يتم تحديد بنود</span>
                <strong className="sp-tabular">0 جنيه</strong>
              </div>
            )}
            <div className="sp-receipt-row">
              <span>الطريقة</span>
              <strong>{method}</strong>
            </div>
          </div>

          <div className="sp-receipt-total">
            <span>الإجمالي</span>
            <AnimatedNumber
              value={selectedTotal}
              format={(n) => `${Math.round(n).toLocaleString('en-US')} جنيه`}
            />
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                className="sp-error"
                role="alert"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
              >
                <AlertCircle size={16} aria-hidden="true" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            className="sp-btn sp-btn-primary sp-btn-full"
            whileTap={isProcessing ? undefined : { scale: 0.98 }}
            disabled={isProcessing}
            aria-busy={isProcessing}
          >
            {isProcessing ? (
              <>
                <Loader2
                  size={16}
                  style={{ animation: 'sp-spin 700ms linear infinite' }}
                  aria-hidden="true"
                />
                <span>
                  {stage === 'connecting'
                    ? 'جاري التحويل لبوابة الدفع...'
                    : 'جاري إصدار الإيصال التجريبي...'}
                </span>
              </>
            ) : (
              <span>ادفع الآن (تجريبي)</span>
            )}
          </motion.button>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              fontSize: '12px',
              color: 'var(--sp-muted)',
            }}
          >
            <ShieldCheck size={15} color="var(--sp-accent)" aria-hidden="true" />
            <span>لا يتم تخزين أي بيانات بطاقات في الموقع.</span>
          </div>
        </aside>
      </form>
    </section>
  );
}
