import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  PanelRightClose,
  PanelRightOpen,
  Sparkles,
} from 'lucide-react';
import type {
  CertificateElement,
  CertificateTemplate,
  ImageElement,
  SheetData,
  TextElement,
} from './types';
import { VisualCanvasEditor } from './components/VisualCanvasEditor';
import { StudioSidebar, type StudioTab } from './components/StudioSidebar';
import {
  getDefaultSampleElements,
  getSampleSheetData,
  getSampleTemplate,
} from './utils/sampleData';

interface CertificateAutomatorAppProps {
  onBack: () => void;
}

export const CertificateAutomatorApp: React.FC<CertificateAutomatorAppProps> = ({ onBack }) => {
  const [template, setTemplate] = useState<CertificateTemplate | null>(() => getSampleTemplate());
  const [sheetData, setSheetData] = useState<SheetData | null>(() => getSampleSheetData());
  const [elements, setElements] = useState<CertificateElement[]>(() => getDefaultSampleElements());
  const [selectedElementId, setSelectedElementId] = useState<string | null>('el-name');
  const [sidebarTab, setSidebarTab] = useState<StudioTab>('style');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [previewRowIdx, setPreviewRowIdx] = useState<number>(0);
  const [studioToast, setStudioToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setStudioToast(msg);
    window.setTimeout(() => {
      setStudioToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const activeRow = sheetData?.rows[previewRowIdx] ?? null;

  const livePreviewElements = useMemo<CertificateElement[]>(() => {
    if (!activeRow) return elements;
    return elements.map((el) => {
      const value = activeRow[el.columnLetter];
      if (value === undefined || value === '') return el;
      if (el.type === 'text') {
        return { ...el, sampleText: value };
      }
      return { ...el, sampleUrl: value };
    });
  }, [elements, activeRow]);

  const handleLoadSampleBundle = () => {
    setTemplate(getSampleTemplate());
    setSheetData(getSampleSheetData());
    const defaults = getDefaultSampleElements();
    setElements(defaults);
    setSelectedElementId(defaults[0]?.id ?? 'el-name');
    setPreviewRowIdx(0);
    setSidebarOpen(true);
    setSidebarTab('style');
    showToast('Sample bilingual atelier loaded — 5 recipients ready');
  };

  const getNextAvailableColumn = (): string => {
    const fallback = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const used = new Set(elements.map((e) => e.columnLetter));
    if (sheetData && sheetData.columns.length > 0) {
      const col = sheetData.columns.find((c) => !used.has(c.letter));
      if (col) return col.letter;
    }
    return fallback.find((l) => !used.has(l)) || 'C';
  };

  const handleAddElement = (type: 'text' | 'image') => {
    handleAddPresetField(type === 'image' ? 'image' : 'custom');
  };

  const handleAddPresetField = (
    preset: 'name' | 'role' | 'date' | 'org' | 'custom' | 'image'
  ) => {
    const id = `el-${Date.now()}`;
    if (preset === 'image') {
      const imgEl: ImageElement = {
        id,
        type: 'image',
        columnLetter: getNextAvailableColumn(),
        label: 'Photo / Badge',
        x: 44,
        y: 30,
        width: 12,
        height: 18,
        objectFit: 'cover',
        borderRadius: 50,
        borderWidth: 3,
        borderColor: '#4F46E5',
      };
      setElements((prev) => [...prev, imgEl]);
      setSelectedElementId(id);
      setSidebarOpen(true);
      setSidebarTab('style');
      showToast('Added Photo / Badge layer');
      return;
    }

    const presets: Record<string, { label: string; col: string; y: number; size: number; color: string; sample: string }> = {
      name: { label: 'Full Name', col: 'A', y: 42, size: 52, color: '#1E1B4B', sample: 'سلمى محمود | Salma Mahmoud' },
      role: { label: 'Role / Title', col: 'B', y: 60, size: 28, color: '#4F46E5', sample: 'AI Systems Track Lead' },
      date: { label: 'Date', col: 'C', y: 76, size: 22, color: '#334155', sample: '2026-12-29' },
      org: { label: 'Organization', col: 'D', y: 76, size: 22, color: '#334155', sample: 'Yashoo Engineering LAB' },
      custom: { label: 'Custom Field', col: getNextAvailableColumn(), y: 50, size: 26, color: '#1E1B4B', sample: 'Custom Value' },
    };
    const cfg = presets[preset];
    const textEl: TextElement = {
      id,
      type: 'text',
      columnLetter: cfg.col,
      label: cfg.label,
      x: 20,
      y: cfg.y,
      width: 60,
      height: 8,
      fontFamily: 'Cairo',
      fontSize: cfg.size,
      fontWeight: '700',
      fontStyle: 'normal',
      color: cfg.color,
      align: 'center',
      direction: 'auto',
      lineHeight: 1.2,
      letterSpacing: 0,
      sampleText: cfg.sample,
    };
    setElements((prev) => [...prev, textEl]);
    setSelectedElementId(id);
    setSidebarOpen(true);
    setSidebarTab('style');
    showToast(`Added ${cfg.label} layer`);
  };

  const handleUpdateElement = (updated: CertificateElement) => {
    setElements((prev) => prev.map((el) => (el.id === updated.id ? updated : el)));
  };

  const handleDeleteElement = (id: string) => {
    setElements((prev) => prev.filter((el) => el.id !== id));
    if (selectedElementId === id) setSelectedElementId(null);
    showToast('Layer removed');
  };

  const handleDuplicateElement = (id: string) => {
    const target = elements.find((el) => el.id === id);
    if (!target) return;
    const dupId = `el-${Date.now()}`;
    setElements((prev) => [
      ...prev,
      { ...target, id: dupId, x: Math.min(80, target.x + 3), y: Math.min(80, target.y + 3) },
    ]);
    setSelectedElementId(dupId);
    setSidebarOpen(true);
    setSidebarTab('style');
    showToast('Layer duplicated');
  };

  const totalRows = sheetData?.totalRows ?? 0;

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#F5F3EE] text-[#1E1B4B] flex flex-col font-sans relative overflow-x-hidden">
      {/* Studio Status Toast */}
      <AnimatePresence>
        {studioToast && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#312E81] text-white text-xs font-semibold shadow-[0_12px_30px_rgba(49,46,129,0.35)] border border-[#6366F1]/50 flex items-center gap-2 pointer-events-none"
          >
            <CheckCircle2 size={14} className="text-[#FBBF24]" />
            <span>{studioToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Deep Indigo Print Atelier Header */}
      <header
        className="sticky top-0 z-40 h-16 px-4 sm:px-6 flex items-center justify-between gap-3 text-white shadow-[0_8px_24px_rgba(49,46,129,0.18)] border-b border-white/10"
        style={{ background: 'linear-gradient(135deg, #312E81 0%, #4338CA 55%, #4F46E5 100%)' }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/12 hover:bg-white/22 border border-white/20 text-xs font-semibold text-white cursor-pointer shrink-0 transition-colors"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">Back to LAB</span>
          </button>

          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#F59E0B] text-[#1E1B4B] flex items-center justify-center shrink-0 shadow-[0_4px_14px_rgba(245,158,11,0.45)]">
              <Award size={19} strokeWidth={2.4} />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-bold text-white tracking-tight truncate">
                CA Print Atelier
              </h1>
              <p className="hidden sm:block text-[10.5px] text-indigo-200 font-medium">
                Editorial Certificate Studio · AR RTL + EN LTR
              </p>
            </div>
          </div>
        </div>

        {/* Center Recipient Stepper */}
        {totalRows > 0 && (
          <div className="hidden md:flex items-center gap-1 px-2 py-1 rounded-xl bg-white/12 backdrop-blur-sm border border-white/20">
            <motion.button
              whileTap={{ scale: 0.9 }}
              type="button"
              onClick={() => setPreviewRowIdx((i) => (i - 1 + totalRows) % totalRows)}
              className="p-1.5 rounded-lg hover:bg-white/15 text-indigo-100 hover:text-white cursor-pointer"
              aria-label="Previous recipient preview"
            >
              <ChevronLeft size={15} />
            </motion.button>
            <span className="font-mono text-[11px] font-bold text-[#FDE68A] px-2.5 tabular-nums">
              Recipient {previewRowIdx + 1} / {totalRows}
            </span>
            <motion.button
              whileTap={{ scale: 0.9 }}
              type="button"
              onClick={() => setPreviewRowIdx((i) => (i + 1) % totalRows)}
              className="p-1.5 rounded-lg hover:bg-white/15 text-indigo-100 hover:text-white cursor-pointer"
              aria-label="Next recipient preview"
            >
              <ChevronRight size={15} />
            </motion.button>
          </div>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={handleLoadSampleBundle}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1E1B4B] text-xs font-bold cursor-pointer shadow-[0_4px_14px_rgba(245,158,11,0.35)] transition-colors"
          >
            <Sparkles size={14} />
            <span>Load Sample</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => {
              setSidebarOpen(true);
              setSidebarTab('export');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-indigo-50 text-[#312E81] text-xs font-bold cursor-pointer shadow-sm"
          >
            <Download size={14} />
            <span>Export</span>
          </motion.button>

          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="p-2 rounded-xl bg-white/12 hover:bg-white/22 border border-white/20 text-white cursor-pointer"
            title={sidebarOpen ? 'Hide controls sidebar' : 'Show controls sidebar'}
          >
            {sidebarOpen ? <PanelRightClose size={16} /> : <PanelRightOpen size={16} />}
          </button>
        </div>
      </header>

      {/* 2-Panel Atelier Workspace */}
      <main
        className={`flex-1 p-4 grid gap-4 ${
          sidebarOpen ? 'grid-cols-1 lg:grid-cols-[minmax(0,1fr)_376px]' : 'grid-cols-1'
        }`}
      >
        <section className="min-h-[540px] flex flex-col">
          {template ? (
            <VisualCanvasEditor
              template={template}
              elements={livePreviewElements}
              selectedElementId={selectedElementId}
              onSelectElement={(id) => {
                setSelectedElementId(id);
                if (id) {
                  setSidebarOpen(true);
                  setSidebarTab('style');
                }
              }}
              onUpdateElement={handleUpdateElement}
              onAddElement={handleAddElement}
              onDeleteElement={handleDeleteElement}
              onDuplicateElement={handleDuplicateElement}
            />
          ) : (
            <div className="flex-1 rounded-2xl border-2 border-dashed border-[#C7D2FE] bg-white flex flex-col items-center justify-center p-8 text-center gap-4 shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center">
                <Award size={32} />
              </div>
              <p className="text-sm font-medium text-[#334155]">
                Upload a certificate template or open the bilingual atelier sample.
              </p>
              <button
                type="button"
                onClick={handleLoadSampleBundle}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold text-xs cursor-pointer shadow-md"
              >
                <Sparkles size={15} />
                Load Sample Certificate &amp; 5 Recipients
              </button>
            </div>
          )}
        </section>

        {sidebarOpen && (
          <div className="lg:h-[calc(100vh-96px)] lg:sticky lg:top-20">
            <StudioSidebar
              activeTab={sidebarTab}
              onTabChange={setSidebarTab}
              template={template}
              sheetData={sheetData}
              elements={elements}
              selectedElementId={selectedElementId}
              onTemplateChange={setTemplate}
              onSheetDataChange={(d) => {
                setSheetData(d);
                setPreviewRowIdx(0);
                showToast(`Loaded ${d.totalRows} recipients`);
              }}
              onLoadSampleBundle={handleLoadSampleBundle}
              onSelectElement={(id) => {
                setSelectedElementId(id);
                setSidebarTab('style');
              }}
              onAddPresetField={handleAddPresetField}
              onUpdateElement={handleUpdateElement}
              onDeleteElement={handleDeleteElement}
              onDuplicateElement={handleDuplicateElement}
              onExportComplete={(msg) => showToast(msg)}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default CertificateAutomatorApp;
