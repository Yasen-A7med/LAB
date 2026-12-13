import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import {
  DEPARTMENTS,
  TABS,
  YEARS,
  type DepartmentId,
  type TabId,
  type YearId,
} from '../portalData';

interface HeaderProps {
  activeTab: TabId;
  department: DepartmentId;
  year: YearId;
  theme: 'light' | 'dark';
  onSelectTab: (tab: TabId) => void;
  onToggleTheme: () => void;
}

export function Header({
  activeTab,
  department,
  year,
  theme,
  onSelectTab,
  onToggleTheme,
}: HeaderProps) {
  return (
    <>
      <div className="sp-notice sp-layer" role="note">
        <span className="sp-notice-dot" aria-hidden="true" />
        <span>
          نموذج تجريبي مقترح للعرض على المعهد — البيانات والمواعيد أمثلة ولا توجد أي عملية دفع حقيقية.
        </span>
      </div>

      <header className="sp-header sp-layer">
        <div className="sp-container sp-header-row">
          <a
            href="#home"
            className="sp-brand"
            onClick={(e) => {
              e.preventDefault();
              onSelectTab('home');
            }}
          >
            <motion.span
              className="sp-brand-mark"
              whileHover={{ rotate: -6, scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              aria-hidden="true"
            >
              م
            </motion.span>
            <span>
              <span className="sp-brand-title">بوابة الطالب</span>
              <span className="sp-brand-sub">
                معهد العباسية للحاسب الآلي واللغات الحديثة
              </span>
            </span>
          </a>

          <nav className="sp-nav" aria-label="التنقل الرئيسي">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`sp-nav-btn${isActive ? ' active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onSelectTab(tab.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sp-desktop-nav-pill"
                      className="sp-nav-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 440,
                        damping: 34,
                      }}
                    />
                  )}
                  <span className="sp-nav-label">{tab.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          <div className="sp-header-right">
            <span className="sp-context-chip">
              {YEARS[year]} · {DEPARTMENTS[department]}
            </span>

            <motion.button
              type="button"
              className="sp-icon-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.93 }}
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'التبديل للمظهر الفاتح' : 'التبديل للمظهر الداكن'
              }
              title={theme === 'dark' ? 'المظهر الفاتح' : 'المظهر الداكن'}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -40, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 40, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  style={{ display: 'grid', placeItems: 'center' }}
                >
                  {theme === 'dark' ? (
                    <Sun size={17} strokeWidth={1.85} aria-hidden="true" />
                  ) : (
                    <Moon size={17} strokeWidth={1.85} aria-hidden="true" />
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        <nav className="sp-mobile-nav" aria-label="التنقل السريع">
          <div className="sp-container sp-mobile-nav-track">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`sp-mobile-tab${isActive ? ' active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onSelectTab(tab.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sp-mobile-nav-pill"
                      className="sp-mobile-tab-bg"
                      transition={{
                        type: 'spring',
                        stiffness: 440,
                        damping: 34,
                      }}
                    />
                  )}
                  <span className="sp-nav-label">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>
    </>
  );
}
