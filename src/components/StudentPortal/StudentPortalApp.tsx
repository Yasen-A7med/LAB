import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  TABS,
  type DepartmentId,
  type PaymentReceipt,
  type TabId,
  type YearId,
} from './portalData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { CoursesView } from './views/CoursesView';
import { FeesView } from './views/FeesView';
import { ExamsView } from './views/ExamsView';
import { FaqView } from './views/FaqView';
import { PayView } from './views/PayView';
import './studentPortal.css';

const VALID_TABS = new Set<TabId>(TABS.map((t) => t.id));
const THEME_STORAGE_KEY = 'student-portal-theme';

function parseTabFromLocation(): TabId {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (VALID_TABS.has(hash as TabId)) {
    return hash as TabId;
  }
  const pathSegment = window.location.pathname
    .replace(/^\/student-portal\/?/, '')
    .replace(/^\/+|\/+$/g, '')
    .trim();
  if (VALID_TABS.has(pathSegment as TabId)) {
    return pathSegment as TabId;
  }
  return 'home';
}

function getInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access errors.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function StudentPortalApp() {
  const [activeTab, setActiveTab] = useState<TabId>(parseTabFromLocation);
  const [department, setDepartment] = useState<DepartmentId>('acc');
  const [year, setYear] = useState<YearId>('4');
  const [paidMap, setPaidMap] = useState<Record<string, boolean>>({});
  const [receipt, setReceipt] = useState<PaymentReceipt | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);

  useEffect(() => {
    const html = document.documentElement;
    const prevLang = html.lang;
    const prevDir = html.dir;
    const prevTitle = document.title;
    const prevBodyPadding = document.body.style.padding;

    html.lang = 'ar';
    html.dir = 'rtl';
    document.title = 'بوابة الطالب — معهد العباسية للحاسب الآلي واللغات الحديثة';
    document.body.style.padding = '0';

    return () => {
      html.lang = prevLang || 'en';
      html.dir = prevDir || 'ltr';
      document.title = prevTitle;
      document.body.style.padding = prevBodyPadding;
    };
  }, []);

  useEffect(() => {
    const bg = theme === 'dark' ? '#070e10' : '#f4f6f4';
    document.documentElement.style.backgroundColor = bg;
    document.body.style.backgroundColor = bg;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = (event: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem(THEME_STORAGE_KEY)) {
          setTheme(event.matches ? 'dark' : 'light');
        }
      } catch {
        setTheme(event.matches ? 'dark' : 'light');
      }
    };
    media.addEventListener('change', onSystemChange);
    return () => media.removeEventListener('change', onSystemChange);
  }, []);

  useEffect(() => {
    const syncFromUrl = () => {
      const next = parseTabFromLocation();
      setActiveTab((prev) => {
        if (prev !== next) {
          if (next !== 'pay') setReceipt(null);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return next;
      });
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }, []);

  const handleNavigate = useCallback((tab: TabId) => {
    if (tab !== 'pay') {
      setReceipt(null);
    }
    setActiveTab(tab);
    const targetHash = `#${tab}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePaymentComplete = useCallback(
    (paidKeys: string[], newReceipt: PaymentReceipt) => {
      setPaidMap((prev) => {
        const next = { ...prev };
        for (const key of paidKeys) {
          next[key] = true;
        }
        return next;
      });
      setReceipt(newReceipt);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="sp-root" data-sp-theme={theme} dir="rtl">
        <div className="sp-backdrop" aria-hidden="true" />

        <Header
          activeTab={activeTab}
          department={department}
          year={year}
          theme={theme}
          onSelectTab={handleNavigate}
          onToggleTheme={handleToggleTheme}
        />

        <main className="sp-main sp-layer" id="main-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
            >
              {activeTab === 'home' && (
                <HomeView
                  department={department}
                  year={year}
                  paidMap={paidMap}
                  onDepartmentChange={setDepartment}
                  onYearChange={setYear}
                  onNavigate={handleNavigate}
                />
              )}

              {activeTab === 'courses' && (
                <CoursesView
                  department={department}
                  year={year}
                  onDepartmentChange={setDepartment}
                  onYearChange={setYear}
                />
              )}

              {activeTab === 'fees' && (
                <FeesView
                  department={department}
                  year={year}
                  paidMap={paidMap}
                  onDepartmentChange={setDepartment}
                  onYearChange={setYear}
                  onNavigate={handleNavigate}
                />
              )}

              {activeTab === 'exams' && (
                <ExamsView
                  department={department}
                  year={year}
                  onDepartmentChange={setDepartment}
                  onYearChange={setYear}
                />
              )}

              {activeTab === 'faq' && <FaqView />}

              {activeTab === 'pay' && (
                <PayView
                  department={department}
                  year={year}
                  paidMap={paidMap}
                  receipt={receipt}
                  onDepartmentChange={setDepartment}
                  onYearChange={setYear}
                  onPaymentComplete={handlePaymentComplete}
                  onResetReceipt={() => setReceipt(null)}
                  onNavigate={handleNavigate}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default StudentPortalApp;
