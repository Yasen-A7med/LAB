import React from 'react';
import {
  Type,
  Image as ImageIcon,
  Trash2,
  Copy,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Sliders,
  Palette,
  Columns,
} from 'lucide-react';
import type { CertificateElement, TextElement, ImageElement, SheetData } from '../types';
import { AVAILABLE_FONTS } from '../utils/arabicTextHelper';

interface ElementPropertyPanelProps {
  element: CertificateElement | null;
  sheetData: SheetData | null;
  onUpdateElement: (element: CertificateElement) => void;
  onDeleteElement: (id: string) => void;
  onDuplicateElement: (id: string) => void;
}

const COLOR_PRESETS = [
  '#1E1B4B', // Deep Indigo Ink
  '#4F46E5', // Royal Indigo
  '#D97706', // Warm Gold
  '#0F172A', // Charcoal
  '#334155', // Slate
  '#059669', // Emerald
  '#DC2626', // Crimson
  '#FFFFFF', // White
  '#000000', // Black
];

export const ElementPropertyPanel: React.FC<ElementPropertyPanelProps> = ({
  element,
  sheetData,
  onUpdateElement,
  onDeleteElement,
  onDuplicateElement,
}) => {
  if (!element) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-[#F8F7F4] border border-dashed border-[#D6D3C9] rounded-2xl text-center text-[#64748B]">
        <Sliders size={28} className="mb-2 text-[#4F46E5]/50" />
        <p className="text-sm font-semibold text-[#1E1B4B]">No element selected</p>
        <p className="text-xs mt-1 max-w-[220px] leading-relaxed">
          Click any text or image field on the certificate canvas to edit typography, color, and column mapping.
        </p>
      </div>
    );
  }

  const isText = element.type === 'text';
  const textEl = element as TextElement;
  const imgEl = element as ImageElement;

  return (
    <div className="flex flex-col bg-white border border-[#E5E3DC] rounded-2xl overflow-hidden shadow-sm">
      {/* Header */}
      <div className="p-3.5 bg-[#F8F7F4] border-b border-[#E5E3DC] flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              isText ? 'bg-[#EEF2FF] text-[#4F46E5]' : 'bg-[#FEF3C7] text-[#D97706]'
            }`}
          >
            {isText ? <Type size={16} /> : <ImageIcon size={16} />}
          </div>
          <div className="min-w-0">
            <h3 className="text-xs font-bold text-[#1E1B4B] truncate">
              {element.label || (isText ? 'Text Placeholder' : 'Image Placeholder')}
            </h3>
            <p className="text-[11px] font-mono text-[#64748B]">
              Mapped to Column <strong className="text-[#4F46E5]">{element.columnLetter}</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onDuplicateElement(element.id)}
            title="Duplicate element"
            className="p-1.5 text-[#64748B] hover:text-[#4F46E5] hover:bg-white rounded-lg transition-all cursor-pointer"
          >
            <Copy size={14} />
          </button>
          <button
            type="button"
            onClick={() => onDeleteElement(element.id)}
            title="Delete element"
            className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-all cursor-pointer"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Form Content */}
      <div className="p-4 space-y-4 text-xs">
        <div className="space-y-2">
          <label className="font-semibold text-[#1E1B4B] flex items-center gap-1.5">
            <Columns size={13} className="text-[#4F46E5]" />
            <span>Sheet Column Mapping</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              maxLength={3}
              value={element.columnLetter}
              onChange={(e) =>
                onUpdateElement({
                  ...element,
                  columnLetter: e.target.value.toUpperCase().trim(),
                })
              }
              placeholder="B"
              className="w-16 px-2.5 py-2 bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl font-mono font-bold text-center text-sm text-[#4F46E5] focus:outline-none focus:border-[#4F46E5] uppercase"
            />

            {sheetData && sheetData.columns.length > 0 && (
              <select
                value={element.columnLetter}
                onChange={(e) => {
                  const targetCol = sheetData.columns.find((c) => c.letter === e.target.value);
                  onUpdateElement({
                    ...element,
                    columnLetter: e.target.value,
                    label: targetCol ? targetCol.headerName : element.label,
                    ...(isText && targetCol?.sampleValues?.[0]
                      ? { sampleText: targetCol.sampleValues[0] }
                      : {}),
                    ...(!isText && targetCol?.sampleValues?.[0]
                      ? { sampleUrl: targetCol.sampleValues[0] }
                      : {}),
                  });
                }}
                className="flex-1 px-2.5 py-2 bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl text-[#1E1B4B] text-xs focus:outline-none focus:border-[#4F46E5]"
              >
                {sheetData.columns.map((col) => (
                  <option key={col.letter} value={col.letter}>
                    Col {col.letter} — {col.headerName}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {isText && (
          <>
            <div className="space-y-1.5">
              <label className="font-semibold text-[#1E1B4B]">Font Family</label>
              <select
                value={textEl.fontFamily}
                onChange={(e) => onUpdateElement({ ...textEl, fontFamily: e.target.value })}
                className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl text-[#1E1B4B] focus:outline-none focus:border-[#4F46E5]"
              >
                {AVAILABLE_FONTS.map((font) => (
                  <option key={font.family} value={font.family}>
                    {font.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <label className="font-semibold text-[#1E1B4B]">Size</label>
                  <span className="text-[#4F46E5] font-mono font-semibold tabular-nums">{textEl.fontSize}px</span>
                </div>
                <input
                  type="range"
                  min="12"
                  max="140"
                  aria-label="Font size"
                  value={textEl.fontSize}
                  onChange={(e) =>
                    onUpdateElement({ ...textEl, fontSize: Number(e.target.value) })
                  }
                  className="w-full accent-[#4F46E5]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#1E1B4B]">Weight</label>
                <select
                  value={textEl.fontWeight}
                  onChange={(e) =>
                    onUpdateElement({
                      ...textEl,
                      fontWeight: e.target.value as TextElement['fontWeight'],
                    })
                  }
                  className="w-full px-2 py-1.5 bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl text-[#1E1B4B] focus:outline-none focus:border-[#4F46E5]"
                >
                  <option value="400">Regular (400)</option>
                  <option value="500">Medium (500)</option>
                  <option value="600">SemiBold (600)</option>
                  <option value="700">Bold (700)</option>
                  <option value="800">ExtraBold (800)</option>
                  <option value="900">Black (900)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="font-semibold text-[#1E1B4B]">Alignment</label>
                <div className="flex bg-[#F8F7F4] p-1 rounded-xl border border-[#E5E3DC]">
                  {(
                    [
                      ['left', AlignLeft, 'Align left'],
                      ['center', AlignCenter, 'Align center'],
                      ['right', AlignRight, 'Align right'],
                    ] as const
                  ).map(([val, Icon, label]) => (
                    <button
                      key={val}
                      type="button"
                      aria-label={label}
                      onClick={() => onUpdateElement({ ...textEl, align: val })}
                      className={`flex-1 py-1.5 flex items-center justify-center rounded-lg transition-all cursor-pointer ${
                        textEl.align === val
                          ? 'bg-[#4F46E5] text-white shadow-sm'
                          : 'text-[#64748B] hover:text-[#1E1B4B]'
                      }`}
                    >
                      <Icon size={14} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#1E1B4B]">Direction</label>
                <select
                  value={textEl.direction}
                  onChange={(e) =>
                    onUpdateElement({
                      ...textEl,
                      direction: e.target.value as TextElement['direction'],
                    })
                  }
                  className="w-full px-2 py-1.5 bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl text-[#1E1B4B] focus:outline-none focus:border-[#4F46E5]"
                >
                  <option value="auto">Auto (BiDi)</option>
                  <option value="rtl">RTL (Arabic)</option>
                  <option value="ltr">LTR (English)</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-semibold text-[#1E1B4B] flex items-center gap-1.5">
                <Palette size={13} className="text-[#D97706]" />
                <span>Ink Color</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  aria-label="Text color picker"
                  value={textEl.color}
                  onChange={(e) => onUpdateElement({ ...textEl, color: e.target.value })}
                  className="w-9 h-9 rounded-lg cursor-pointer bg-transparent border border-[#E5E3DC]"
                />
                <input
                  type="text"
                  value={textEl.color}
                  onChange={(e) => onUpdateElement({ ...textEl, color: e.target.value })}
                  className="flex-1 px-3 py-2 bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl font-mono text-xs text-[#1E1B4B] uppercase focus:outline-none focus:border-[#4F46E5]"
                />
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {COLOR_PRESETS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    aria-label={`Set color ${color}`}
                    onClick={() => onUpdateElement({ ...textEl, color })}
                    style={{ backgroundColor: color }}
                    className={`w-6 h-6 rounded-full border border-[#CBD5E1] transition-transform cursor-pointer ${
                      textEl.color.toLowerCase() === color.toLowerCase()
                        ? 'scale-110 ring-2 ring-[#4F46E5] ring-offset-1'
                        : 'hover:scale-110'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-[#1E1B4B]">Preview Sample Text</label>
              <input
                type="text"
                value={textEl.sampleText || ''}
                onChange={(e) => onUpdateElement({ ...textEl, sampleText: e.target.value })}
                placeholder="e.g. Salma Mahmoud"
                className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl text-[#1E1B4B] text-xs focus:outline-none focus:border-[#4F46E5]"
              />
            </div>
          </>
        )}

        {!isText && (
          <>
            <div className="space-y-1.5">
              <label className="font-semibold text-[#1E1B4B]">Image Fit</label>
              <div className="grid grid-cols-2 gap-2">
                {(['cover', 'contain'] as const).map((fit) => (
                  <button
                    key={fit}
                    type="button"
                    onClick={() => onUpdateElement({ ...imgEl, objectFit: fit })}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer capitalize ${
                      imgEl.objectFit === fit
                        ? 'bg-[#EEF2FF] border-[#4F46E5] text-[#4F46E5]'
                        : 'bg-[#F8F7F4] border-[#E5E3DC] text-[#64748B]'
                    }`}
                  >
                    {fit}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className="font-semibold text-[#1E1B4B]">Corner Shape</label>
                <span className="text-[#4F46E5] font-mono font-semibold">
                  {imgEl.borderRadius === 50
                    ? 'Circle'
                    : imgEl.borderRadius === 0
                      ? 'Square'
                      : `${imgEl.borderRadius}%`}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={imgEl.borderRadius}
                onChange={(e) =>
                  onUpdateElement({ ...imgEl, borderRadius: Number(e.target.value) })
                }
                className="w-full accent-[#4F46E5]"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className="font-semibold text-[#1E1B4B]">Border Width</label>
                <span className="text-[#4F46E5] font-mono font-semibold">{imgEl.borderWidth}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="20"
                value={imgEl.borderWidth}
                onChange={(e) =>
                  onUpdateElement({ ...imgEl, borderWidth: Number(e.target.value) })
                }
                className="w-full accent-[#4F46E5]"
              />
            </div>

            {imgEl.borderWidth > 0 && (
              <div className="space-y-1.5">
                <label className="font-semibold text-[#1E1B4B]">Border Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={imgEl.borderColor}
                    onChange={(e) =>
                      onUpdateElement({ ...imgEl, borderColor: e.target.value })
                    }
                    className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border border-[#E5E3DC]"
                  />
                  <input
                    type="text"
                    value={imgEl.borderColor}
                    onChange={(e) =>
                      onUpdateElement({ ...imgEl, borderColor: e.target.value })
                    }
                    className="flex-1 px-3 py-1.5 bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl font-mono text-xs text-[#1E1B4B] uppercase"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="font-semibold text-[#1E1B4B]">Sample Image URL</label>
              <input
                type="text"
                value={imgEl.sampleUrl || ''}
                onChange={(e) => onUpdateElement({ ...imgEl, sampleUrl: e.target.value })}
                placeholder="Direct image URL or Drive link"
                className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl text-[#1E1B4B] text-xs focus:outline-none focus:border-[#4F46E5]"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};
