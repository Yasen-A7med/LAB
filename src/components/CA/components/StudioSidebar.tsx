import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Layers,
  Link as LinkIcon,
  Loader2,
  Plus,
  RefreshCw,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  BatchProgress,
  CertificateElement,
  CertificateTemplate,
  ExportFormat,
  SheetData,
  TextElement,
} from '../types';
import { fetchGoogleSheetData, parseUploadedFile } from '../utils/googleSheetsParser';
import { parseExcelFile } from '../utils/excelParser';
import { exportBatchToPdf, renderPdfTemplatePage1 } from '../utils/pdfUtils';
import { startBatchGeneration } from '../utils/batchProcessor';
import { ElementPropertyPanel } from './ElementPropertyPanel';

export type StudioTab = 'template' | 'data' | 'fields' | 'style' | 'export';

interface StudioSidebarProps {
  activeTab: StudioTab;
  onTabChange: (tab: StudioTab) => void;
  template: CertificateTemplate | null;
  sheetData: SheetData | null;
  elements: CertificateElement[];
  selectedElementId: string | null;
  onTemplateChange: (tpl: CertificateTemplate) => void;
  onSheetDataChange: (data: SheetData) => void;
  onLoadSampleBundle: () => void;
  onSelectElement: (id: string) => void;
  onAddPresetField: (preset: 'name' | 'role' | 'date' | 'org' | 'custom' | 'image') => void;
  onUpdateElement: (el: CertificateElement) => void;
  onDeleteElement: (id: string) => void;
  onDuplicateElement: (id: string) => void;
  onExportComplete?: (msg: string) => void;
}

const TABS: { id: StudioTab; label: string }[] = [
  { id: 'template', label: 'Template' },
  { id: 'data', label: 'Data' },
  { id: 'fields', label: 'Fields' },
  { id: 'style', label: 'Style' },
  { id: 'export', label: 'Export' },
];

export const StudioSidebar: React.FC<StudioSidebarProps> = ({
  activeTab,
  onTabChange,
  template,
  sheetData,
  elements,
  selectedElementId,
  onTemplateChange,
  onSheetDataChange,
  onLoadSampleBundle,
  onSelectElement,
  onAddPresetField,
  onUpdateElement,
  onDeleteElement,
  onDuplicateElement,
  onExportComplete,
}) => {
  const tplInputRef = useRef<HTMLInputElement>(null);
  const dataInputRef = useRef<HTMLInputElement>(null);
  const [sheetUrl, setSheetUrl] = useState('');
  const [busyMsg, setBusyMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [exportMode, setExportMode] = useState<'zip' | 'pdf'>('zip');
  const [exportFormat, setExportFormat] = useState<ExportFormat>('png');
  const [nameCol, setNameCol] = useState<string>('A');
  const [batchProgress, setBatchProgress] = useState<BatchProgress | null>(null);
  const [pdfProgress, setPdfProgress] = useState<{ current: number; total: number } | null>(null);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const selectedElement = elements.find((el) => el.id === selectedElementId) || null;

  const handleTemplateFile = async (file: File) => {
    setErrorMsg(null);
    if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
      setBusyMsg('Rendering PDF page 1...');
      try {
        const tpl = await renderPdfTemplatePage1(file);
        onTemplateChange(tpl);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Failed to read PDF template.');
      } finally {
        setBusyMsg(null);
      }
      return;
    }

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Upload a PNG, JPG, WebP, SVG, or PDF file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const src = String(e.target?.result || '');
      const img = new Image();
      img.onload = () => {
        onTemplateChange({
          name: file.name,
          src,
          width: img.naturalWidth,
          height: img.naturalHeight,
          aspectRatio: img.naturalWidth / img.naturalHeight,
        });
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  const handleDataFile = async (file: File) => {
    setErrorMsg(null);
    setBusyMsg('Parsing spreadsheet...');
    try {
      const lower = file.name.toLowerCase();
      const parsed = lower.endsWith('.xlsx')
        ? await parseExcelFile(file)
        : await parseUploadedFile(file);
      onSheetDataChange(parsed);
      if (parsed.columns[0]) setNameCol(parsed.columns[0].letter);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to parse data file.');
    } finally {
      setBusyMsg(null);
    }
  };

  const handleConnectSheet = async () => {
    if (!sheetUrl.trim()) return;
    setErrorMsg(null);
    setBusyMsg('Fetching Google Sheet...');
    try {
      const data = await fetchGoogleSheetData(sheetUrl.trim());
      onSheetDataChange(data);
      if (data.columns[0]) setNameCol(data.columns[0].letter);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to fetch Google Sheet.');
    } finally {
      setBusyMsg(null);
    }
  };

  const loadTemplateImage = (): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      if (!template) return reject(new Error('No template loaded.'));
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Could not decode template image.'));
      img.src = template.src;
    });

  const handleStartExport = async () => {
    if (!template || !sheetData || sheetData.rows.length === 0) return;
    setErrorMsg(null);
    setIsExporting(true);
    setBatchProgress(null);
    setPdfProgress(null);
    setPdfBlob(null);

    try {
      const img = await loadTemplateImage();
      if (exportMode === 'zip') {
        const { promise } = startBatchGeneration({
          templateImage: img,
          elements,
          rows: sheetData.rows,
          nameColumnLetter: nameCol,
          format: exportFormat,
          onProgress: (p) => setBatchProgress(p),
        });
        await promise;
        onExportComplete?.('ZIP batch export ready to download');
      } else {
        const blob = await exportBatchToPdf({
          templateImage: img,
          elements,
          rows: sheetData.rows,
          onProgress: (current, total) => setPdfProgress({ current, total }),
        });
        setPdfBlob(blob);
        onExportComplete?.('Multi-page PDF ready to download');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Export failed.');
    } finally {
      setIsExporting(false);
    }
  };

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <aside
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      className="flex flex-col h-full bg-white border border-[#E5E3DC] rounded-2xl overflow-hidden shadow-[0_6px_28px_rgba(30,27,75,0.06)]"
    >
      {/* 5-Tab Bar */}
      <div className="grid grid-cols-5 border-b border-[#E5E3DC] bg-[#F8F7F4] p-1.5 gap-1 shrink-0">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onTabChange(t.id)}
            className={`py-2 px-1 rounded-xl text-[11px] font-semibold transition-all cursor-pointer ${
              activeTab === t.id
                ? 'bg-[#4F46E5] text-white shadow-sm'
                : 'text-[#64748B] hover:text-[#1E1B4B] hover:bg-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs text-[#334155]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-start gap-2">
            <AlertCircle size={14} className="shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {busyMsg && (
          <div className="p-3 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] text-[#4F46E5] flex items-center gap-2 font-medium">
            <Loader2 size={14} className="animate-spin" />
            <span>{busyMsg}</span>
          </div>
        )}

        {activeTab === 'template' && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={onLoadSampleBundle}
              className="w-full py-2.5 px-3 rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A] border border-[#F59E0B]/40 text-[#92400E] font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Sparkles size={14} className="text-[#D97706]" />
              <span>Load Sample Certificate &amp; 5 Recipients</span>
            </button>

            <div
              onClick={() => tplInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const f = e.dataTransfer.files?.[0];
                if (f) handleTemplateFile(f);
              }}
              className="border-2 border-dashed border-[#CBD5E1] hover:border-[#4F46E5] bg-[#F8F7F4] hover:bg-[#EEF2FF]/50 rounded-xl p-6 text-center cursor-pointer transition-colors space-y-2"
            >
              <input
                ref={tplInputRef}
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleTemplateFile(f);
                }}
              />
              <Upload size={22} className="mx-auto text-[#4F46E5]" />
              <p className="font-semibold text-[#1E1B4B]">Upload Template Image or PDF</p>
              <p className="text-[11px] text-[#64748B]">PNG, JPG, WebP, SVG, or PDF (page 1)</p>
            </div>

            {template && (
              <div className="p-3 rounded-xl bg-[#F8F7F4] border border-[#E5E3DC] flex items-center gap-3">
                <ImageIcon size={16} className="text-[#4F46E5] shrink-0" />
                <div className="min-w-0">
                  <div className="font-semibold text-[#1E1B4B] truncate">{template.name}</div>
                  <div className="text-[11px] text-[#64748B] font-mono">
                    {template.width} × {template.height} px
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'data' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="font-semibold text-[#1E1B4B] block">
                Google Sheets Public URL
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <LinkIcon size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
                  <input
                    type="text"
                    value={sheetUrl}
                    onChange={(e) => setSheetUrl(e.target.value)}
                    placeholder="https://docs.google.com/spreadsheets/d/..."
                    className="w-full pl-8 pr-2 py-2 rounded-xl bg-[#F8F7F4] border border-[#E5E3DC] focus:border-[#4F46E5] outline-none text-[#1E1B4B]"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleConnectSheet}
                  className="px-3 py-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold cursor-pointer"
                >
                  <RefreshCw size={14} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                ref={dataInputRef}
                type="file"
                accept=".csv,.tsv,.txt,.xlsx"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleDataFile(f);
                }}
              />
              <button
                type="button"
                onClick={() => dataInputRef.current?.click()}
                className="py-2.5 px-3 rounded-xl bg-[#F8F7F4] hover:bg-[#EEF2FF] border border-[#E5E3DC] hover:border-[#C7D2FE] text-[#1E1B4B] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FileSpreadsheet size={14} className="text-[#4F46E5]" />
                <span>CSV / XLSX</span>
              </button>
              <button
                type="button"
                onClick={onLoadSampleBundle}
                className="py-2.5 px-3 rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A] border border-[#F59E0B]/40 text-[#92400E] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles size={14} className="text-[#D97706]" />
                <span>5 Sample Rows</span>
              </button>
            </div>

            {sheetData && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-emerald-700 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} />
                    {sheetData.totalRows} recipients loaded
                  </span>
                  <span className="font-mono text-[10px] text-[#64748B]">{sheetData.columns.length} cols</span>
                </div>
                <div className="rounded-xl border border-[#E5E3DC] bg-white overflow-x-auto max-h-60">
                  <table className="w-full text-left text-[11px]">
                    <thead className="border-b border-[#E5E3DC] bg-[#F8F7F4] text-[#4F46E5] font-mono">
                      <tr>
                        {sheetData.columns.slice(0, 4).map((c) => (
                          <th key={c.letter} className="px-2.5 py-2 whitespace-nowrap">
                            {c.letter}: {c.headerName}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F5F9] text-[#334155]">
                      {sheetData.rows.slice(0, 6).map((row, idx) => (
                        <tr key={idx}>
                          {sheetData.columns.slice(0, 4).map((c) => (
                            <td key={c.letter} className="px-2.5 py-1.5 whitespace-nowrap max-w-[140px] truncate">
                              {row[c.letter]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'fields' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] font-semibold">
                1-Click Field Presets
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['name', 'Name'],
                    ['role', 'Role / Title'],
                    ['date', 'Date'],
                    ['org', 'Organization'],
                    ['custom', 'Custom Field'],
                    ['image', 'Photo / Badge'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onAddPresetField(key)}
                    className="py-2 px-3 rounded-xl bg-[#F8F7F4] hover:bg-[#EEF2FF] border border-[#E5E3DC] hover:border-[#4F46E5] text-[#1E1B4B] font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Plus size={13} className="text-[#4F46E5]" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] font-semibold">
                Active Layers ({elements.length})
              </span>
              <div className="space-y-1.5">
                {elements.map((el) => {
                  const active = el.id === selectedElementId;
                  return (
                    <div
                      key={el.id}
                      onClick={() => onSelectElement(el.id)}
                      className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#EEF2FF] border-[#4F46E5] text-[#1E1B4B]'
                          : 'bg-[#F8F7F4] border-[#E5E3DC] text-[#334155] hover:border-[#C7D2FE]'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Layers size={13} className="text-[#4F46E5] shrink-0" />
                        <span className="font-mono text-[10px] font-bold text-[#4F46E5]">{el.columnLetter}</span>
                        <span className="truncate font-semibold">
                          {el.label || (el as TextElement).sampleText || el.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDuplicateElement(el.id);
                          }}
                          className="p-1 text-[#64748B] hover:text-[#4F46E5] cursor-pointer"
                          title="Duplicate"
                        >
                          <Copy size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteElement(el.id);
                          }}
                          className="p-1 text-[#64748B] hover:text-rose-600 cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'style' && (
          <div className="space-y-4">
            {selectedElement && (
              <div className="grid grid-cols-4 gap-2 p-3 rounded-xl bg-[#F8F7F4] border border-[#E5E3DC]">
                {(['x', 'y', 'width', 'height'] as const).map((axis) => (
                  <label key={axis} className="space-y-1">
                    <span className="block font-mono text-[9.5px] uppercase text-[#64748B] font-semibold">
                      {axis === 'width' ? 'W%' : axis === 'height' ? 'H%' : `${axis.toUpperCase()}%`}
                    </span>
                    <input
                      type="number"
                      step={0.5}
                      aria-label={`Position ${axis}`}
                      value={selectedElement[axis]}
                      onChange={(e) =>
                        onUpdateElement({
                          ...selectedElement,
                          [axis]: Number(e.target.value),
                        })
                      }
                      className="w-full px-1.5 py-1.5 rounded-lg bg-white border border-[#E5E3DC] focus:border-[#4F46E5] text-[#1E1B4B] font-mono text-[11px] outline-none tabular-nums"
                    />
                  </label>
                ))}
              </div>
            )}

            <ElementPropertyPanel
              element={selectedElement}
              sheetData={sheetData}
              onUpdateElement={onUpdateElement}
              onDeleteElement={onDeleteElement}
              onDuplicateElement={onDuplicateElement}
            />
          </div>
        )}

        {activeTab === 'export' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setExportMode('zip')}
                className={`py-2.5 px-3 rounded-xl border font-semibold cursor-pointer ${
                  exportMode === 'zip'
                    ? 'bg-[#EEF2FF] border-[#4F46E5] text-[#4F46E5]'
                    : 'bg-[#F8F7F4] border-[#E5E3DC] text-[#64748B]'
                }`}
              >
                Batch ZIP
              </button>
              <button
                type="button"
                onClick={() => setExportMode('pdf')}
                className={`py-2.5 px-3 rounded-xl border font-semibold cursor-pointer ${
                  exportMode === 'pdf'
                    ? 'bg-[#EEF2FF] border-[#4F46E5] text-[#4F46E5]'
                    : 'bg-[#F8F7F4] border-[#E5E3DC] text-[#64748B]'
                }`}
              >
                Multi-Page PDF
              </button>
            </div>

            {exportMode === 'zip' && (
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1">
                  <span className="font-mono text-[10px] uppercase text-[#64748B] font-semibold">Format</span>
                  <select
                    value={exportFormat}
                    onChange={(e) => setExportFormat(e.target.value as ExportFormat)}
                    className="w-full px-2.5 py-2 rounded-xl bg-[#F8F7F4] border border-[#E5E3DC] text-[#1E1B4B]"
                  >
                    <option value="png">PNG (Lossless)</option>
                    <option value="jpeg">JPEG (Compact)</option>
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="font-mono text-[10px] uppercase text-[#64748B] font-semibold">Filename Col</span>
                  <select
                    value={nameCol}
                    onChange={(e) => setNameCol(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl bg-[#F8F7F4] border border-[#E5E3DC] text-[#1E1B4B]"
                  >
                    {(sheetData?.columns ?? [{ letter: 'A', headerName: 'Column A' }]).map((c) => (
                      <option key={c.letter} value={c.letter}>
                        {c.letter}: {c.headerName}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )}

            <button
              type="button"
              onClick={handleStartExport}
              disabled={isExporting || !template || !sheetData || sheetData.rows.length === 0}
              className="w-full py-3 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-bold tracking-wide flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 shadow-sm"
            >
              {isExporting ? <Loader2 size={15} className="animate-spin" /> : <FileText size={15} />}
              <span>
                {isExporting
                  ? 'Exporting...'
                  : `Export ${sheetData?.totalRows ?? 0} ${exportMode === 'zip' ? 'Certificates (ZIP)' : 'Pages (PDF)'}`}
              </span>
            </button>

            {exportMode === 'zip' && batchProgress && (
              <div className="p-3 rounded-xl bg-[#F8F7F4] border border-[#E5E3DC] space-y-2">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-[#1E1B4B]">
                    {batchProgress.current} / {batchProgress.total}
                  </span>
                  <span className="text-[#4F46E5] font-bold">{batchProgress.percentage}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#E5E3DC] overflow-hidden">
                  <div
                    className="h-full bg-[#4F46E5] transition-all"
                    style={{ width: `${batchProgress.percentage}%` }}
                  />
                </div>
                {batchProgress.zipBlob && (
                  <button
                    type="button"
                    onClick={() => downloadBlob(batchProgress.zipBlob!, `certificates_${Date.now()}.zip`)}
                    className="w-full mt-2 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download size={14} />
                    <span>Download ZIP ({(batchProgress.zipSize / 1024).toFixed(0)} KB)</span>
                  </button>
                )}
              </div>
            )}

            {exportMode === 'pdf' && pdfProgress && (
              <div className="p-3 rounded-xl bg-[#F8F7F4] border border-[#E5E3DC] space-y-2">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-[#1E1B4B]">
                    Page {pdfProgress.current} / {pdfProgress.total}
                  </span>
                  <span className="text-[#4F46E5] font-bold">
                    {Math.round((pdfProgress.current / Math.max(1, pdfProgress.total)) * 100)}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#E5E3DC] overflow-hidden">
                  <div
                    className="h-full bg-[#4F46E5] transition-all"
                    style={{ width: `${(pdfProgress.current / Math.max(1, pdfProgress.total)) * 100}%` }}
                  />
                </div>
                {pdfBlob && (
                  <button
                    type="button"
                    onClick={() => downloadBlob(pdfBlob, `certificates_${Date.now()}.pdf`)}
                    className="w-full mt-2 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download size={14} />
                    <span>Download PDF ({(pdfBlob.size / 1024).toFixed(0)} KB)</span>
                  </button>
                )}
              </div>
            )}
          </div>
        )}
          </motion.div>
        </AnimatePresence>
      </div>
    </aside>
  );
};
