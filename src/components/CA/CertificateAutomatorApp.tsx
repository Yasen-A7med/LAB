import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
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
  };

  const handleUpdateElement = (updated: CertificateElement) => {
    setElements((prev) => prev.map((el) => (el.id === updated.id ? updated : el)));
  };

  const handleDeleteElement = (id: string) => {
    setElements((prev) => prev.filter((el) => el.id !== id));
    if (selectedElementId === id) setSelectedElementId(null);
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
  };

  const totalRows = sheetData?.totalRows ?? 0;

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#F8F7F4] text-[#1E1B4B] flex flex-col font-sans">
      {/* Creative Print Studio Header */}
      <header className="sticky top-0 z-40 h-16 border-b border-[#E5E3DC] bg-white/95 backdrop-blur-xl px-4 sm:px-5 flex items-center justify-between gap-3 shadow-[0_1px_10px_rgba(30,27,75,0.04)]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F8F7F4] hover:bg-[#EEF2FF] border border-[#E5E3DC] hover:border-[#C7D2FE] text-xs font-semibold text-[#475569] hover:text-[#4F46E5] cursor-pointer shrink-0 transition-colors"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">Back to LAB</span>
          </button>

          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#4F46E5] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Award size={18} />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-bold text-[#1E1B4B] truncate">
                CA Certificate Studio
              </h1>
              <p className="hidden sm:block text-[10.5px] text-[#64748B] font-medium">
                Print &amp; Design Workspace · AR RTL + EN LTR
              </p>
            </div>
          </div>
        </div>

        {/* Center Recipient Stepper */}
        {totalRows > 0 && (
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#F8F7F4] border border-[#E5E3DC]">
            <button
              type="button"
              onClick={() => setPreviewRowIdx((i) => (i - 1 + totalRows) % totalRows)}
              className="p-1 rounded-lg hover:bg-white text-[#475569] hover:text-[#4F46E5] cursor-pointer"
              aria-label="Previous recipient preview"
            >
              <ChevronLeft size={15} />
            </button>
            <span className="font-mono text-[11px] font-bold text-[#4F46E5] px-2 tabular-nums">
              Recipient {previewRowIdx + 1} / {totalRows}
            </span>
            <button
              type="button"
              onClick={() => setPreviewRowIdx((i) => (i + 1) % totalRows)}
              className="p-1 rounded-lg hover:bg-white text-[#475569] hover:text-[#4F46E5] cursor-pointer"
              aria-label="Next recipient preview"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleLoadSampleBundle}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A] border border-[#F59E0B]/35 text-xs font-semibold text-[#92400E] cursor-pointer transition-colors"
          >
            <Sparkles size={14} className="text-[#D97706]" />
            <span>Load Sample</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSidebarOpen(true);
              setSidebarTab('export');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-bold cursor-pointer shadow-sm"
          >
            <Download size={14} />
            <span>Export</span>
          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="p-2 rounded-xl bg-[#F8F7F4] border border-[#E5E3DC] text-[#475569] hover:text-[#4F46E5] cursor-pointer"
            title={sidebarOpen ? 'Hide controls sidebar' : 'Show controls sidebar'}
          >
            {sidebarOpen ? <PanelRightClose size={16} /> : <PanelRightOpen size={16} />}
          </button>
        </div>
      </header>

      {/* 2-Panel Gallery Workspace */}
      <main
        className={`flex-1 p-4 grid gap-4 ${
          sidebarOpen ? 'grid-cols-1 lg:grid-cols-[minmax(0,1fr)_368px]' : 'grid-cols-1'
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
            <div className="flex-1 rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-white flex flex-col items-center justify-center p-8 text-center gap-4">
              <p className="text-sm text-[#475569]">
                Upload a certificate template or load the bilingual sample workspace.
              </p>
              <button
                type="button"
                onClick={handleLoadSampleBundle}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F46E5] text-white font-semibold text-xs cursor-pointer"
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
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default CertificateAutomatorApp;
