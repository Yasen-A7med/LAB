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
  const [sidebarTab, setSidebarTab] = useState<StudioTab>('fields');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [previewRowIdx, setPreviewRowIdx] = useState<number>(0);

  const activeRow = sheetData?.rows[previewRowIdx] ?? null;

  // Project live row values onto elements for real-time WYSIWYG canvas preview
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
    setElements(getDefaultSampleElements());
    setSelectedElementId('el-name');
    setPreviewRowIdx(0);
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
        borderColor: '#eaff82',
      };
      setElements((prev) => [...prev, imgEl]);
      setSelectedElementId(id);
      setSidebarTab('style');
      return;
    }

    const presets: Record<string, { label: string; col: string; y: number; size: number; color: string; sample: string }> = {
      name: { label: 'Full Name', col: 'A', y: 42, size: 52, color: '#eaff82', sample: 'سلمى محمود | Salma Mahmoud' },
      role: { label: 'Role / Title', col: 'B', y: 60, size: 28, color: '#eef4df', sample: 'AI Systems Track Lead' },
      date: { label: 'Date', col: 'C', y: 76, size: 22, color: '#cbd3be', sample: '2026-12-29' },
      org: { label: 'Organization', col: 'D', y: 76, size: 22, color: '#cbd3be', sample: 'Yashoo Engineering LAB' },
      custom: { label: 'Custom Field', col: getNextAvailableColumn(), y: 50, size: 26, color: '#eef4df', sample: 'Custom Value' },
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
  };

  const totalRows = sheetData?.totalRows ?? 0;

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#050604] text-[#eef4df] flex flex-col font-sans">
      {/* Top Studio Bar */}
      <header className="sticky top-0 z-40 h-16 border-b border-[#232a1e] bg-[#050604]/92 backdrop-blur-xl px-4 sm:px-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0e110c] hover:bg-[#171c13] border border-[#2d3527] hover:border-[#eaff82] text-xs font-medium text-[#cbd3be] hover:text-[#eaff82] cursor-pointer shrink-0"
          >
            <ArrowLeft size={15} />
            <span className="hidden sm:inline">LAB</span>
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-[#eaff82]/10 border border-[#eaff82]/35 text-[#eaff82] flex items-center justify-center shrink-0">
              <Award size={17} />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-semibold text-[#eef4df] truncate">
                CA Certificate Studio
              </h1>
              <p className="hidden sm:block text-[10.5px] text-[#939c88] font-mono">
                AR RTL + EN LTR · ZIP &amp; PDF Batch Export
              </p>
            </div>
          </div>
        </div>

        {/* Center Row Stepper */}
        {totalRows > 0 && (
          <div className="hidden md:flex items-center gap-1.5 px-2 py-1 rounded-xl bg-[#0e110c] border border-[#232a1e]">
            <button
              type="button"
              onClick={() => setPreviewRowIdx((i) => (i - 1 + totalRows) % totalRows)}
              className="p-1 rounded-lg hover:bg-[#1a2016] text-[#cbd3be] cursor-pointer"
              aria-label="Previous recipient preview"
            >
              <ChevronLeft size={15} />
            </button>
            <span className="font-mono text-[11px] text-[#eaff82] px-2">
              Row {previewRowIdx + 1} / {totalRows}
            </span>
            <button
              type="button"
              onClick={() => setPreviewRowIdx((i) => (i + 1) % totalRows)}
              className="p-1 rounded-lg hover:bg-[#1a2016] text-[#cbd3be] cursor-pointer"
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
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0e110c] hover:bg-[#171c13] border border-[#3f4936] hover:border-[#eaff82] text-xs font-medium text-[#eaff82] cursor-pointer"
          >
            <Sparkles size={14} />
            <span>Sample</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSidebarOpen(true);
              setSidebarTab('export');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#eaff82] text-[#050604] font-mono text-xs font-bold cursor-pointer"
          >
            <Download size={14} />
            <span>Export</span>
          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="p-2 rounded-xl bg-[#0e110c] border border-[#2d3527] text-[#cbd3be] hover:text-[#eaff82] cursor-pointer"
            title={sidebarOpen ? 'Hide controls sidebar' : 'Show controls sidebar'}
          >
            {sidebarOpen ? <PanelRightClose size={16} /> : <PanelRightOpen size={16} />}
          </button>
        </div>
      </header>

      {/* 2-Panel Studio Workspace */}
      <main
        className={`flex-1 p-4 grid gap-4 ${
          sidebarOpen ? 'grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px]' : 'grid-cols-1'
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
            <div className="flex-1 rounded-2xl border border-dashed border-[#3f4936] bg-[#0e110c] flex flex-col items-center justify-center p-8 text-center gap-4">
              <p className="text-sm text-[#cbd3be]">Upload a certificate template or load the sample bilingual workspace.</p>
              <button
                type="button"
                onClick={handleLoadSampleBundle}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#eaff82] text-[#050604] font-semibold text-xs cursor-pointer"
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
