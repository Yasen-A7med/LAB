import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Search, X } from 'lucide-react';
import { FAQ_ITEMS, FAQ_QUICK_CHIPS } from '../portalData';

export function FaqView() {
  const [query, setQuery] = useState('');
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({
    [FAQ_ITEMS[0].question]: true,
  });

  const normalized = query.trim();
  const filtered = FAQ_ITEMS.filter(
    (item) =>
      !normalized || `${item.question} ${item.answer}`.includes(normalized)
  );

  const toggle = (question: string) => {
    setOpenMap((prev) => ({ ...prev, [question]: !prev[question] }));
  };

  return (
    <section className="sp-container" aria-labelledby="sp-faq-title">
      <div className="sp-view-head">
        <div>
          <h1 className="sp-view-title" id="sp-faq-title">
            الأسئلة الشائعة
          </h1>
          <p className="sp-view-sub">
            إجابات سريعة لأكثر استفسارات شؤون الطلاب تكراراً.
          </p>
        </div>

        <span className="sp-badge sp-badge-accent sp-tabular">
          {filtered.length} من {FAQ_ITEMS.length} أسئلة
        </span>
      </div>

      <div className="sp-faq-controls">
        <div className="sp-search-box">
          <Search
            className="sp-search-icon"
            size={16}
            strokeWidth={1.9}
            aria-hidden="true"
          />
          <input
            id="faq-q"
            type="search"
            className="sp-input"
            aria-label="ابحث في الأسئلة الشائعة"
            placeholder="ابحث بكلمة مفتاحية… مثال: دفع"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
          {query.length > 0 && (
            <button
              type="button"
              className="sp-search-clear"
              aria-label="مسح البحث"
              onClick={() => setQuery('')}
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="sp-chip-row" aria-label="كلمات بحث سريعة">
          {FAQ_QUICK_CHIPS.map((chip) => {
            const active = normalized === chip;
            return (
              <motion.button
                key={chip}
                type="button"
                className={`sp-filter-chip${active ? ' active' : ''}`}
                whileTap={{ scale: 0.95 }}
                onClick={() => setQuery(active ? '' : chip)}
              >
                {chip}
              </motion.button>
            );
          })}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="sp-faq-list">
          {filtered.map((item, idx) => {
            const isOpen =
              normalized.length > 0 ? true : Boolean(openMap[item.question]);
            return (
              <motion.article
                key={item.question}
                layout="position"
                className="sp-card"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03, duration: 0.2 }}
                style={{ overflow: 'hidden' }}
              >
                <button
                  type="button"
                  className="sp-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => toggle(item.question)}
                >
                  <span>{item.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    style={{
                      display: 'grid',
                      placeItems: 'center',
                      color: 'var(--sp-muted)',
                      flexShrink: 0,
                    }}
                  >
                    <ChevronDown size={17} strokeWidth={1.9} aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="sp-faq-ans">{item.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      ) : (
        <motion.div
          className="sp-card"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            padding: '36px 20px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
            color: 'var(--sp-muted)',
          }}
          role="status"
        >
          <span>مفيش نتائج لبحثك. جرّب كلمة تانية.</span>
          <button
            type="button"
            className="sp-btn sp-btn-secondary"
            onClick={() => setQuery('')}
          >
            عرض كل الأسئلة
          </button>
        </motion.div>
      )}
    </section>
  );
}
