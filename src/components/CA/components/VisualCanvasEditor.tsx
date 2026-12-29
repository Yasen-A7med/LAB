import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Type,
  Image as ImageIcon,
  Trash2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  AlignCenterHorizontal,
  AlignCenterVertical,
  Copy,
  Layers,
} from 'lucide-react';
import type { CertificateTemplate, CertificateElement, TextElement, ImageElement } from '../types';
import { resolveTextDirection } from '../utils/arabicTextHelper';

interface VisualCanvasEditorProps {
  template: CertificateTemplate;
  elements: CertificateElement[];
  selectedElementId: string | null;
  onSelectElement: (id: string | null) => void;
  onUpdateElement: (element: CertificateElement) => void;
  onAddElement: (type: 'text' | 'image') => void;
  onDeleteElement: (id: string) => void;
  onDuplicateElement: (id: string) => void;
}

type DragMode = 'move' | 'nw' | 'ne' | 'se' | 'sw' | 'e' | 'w' | 's' | 'n' | null;

export const VisualCanvasEditor: React.FC<VisualCanvasEditorProps> = ({
  template,
  elements,
  selectedElementId,
  onSelectElement,
  onUpdateElement,
  onAddElement,
  onDeleteElement,
  onDuplicateElement,
}) => {
  const [zoom, setZoom] = useState(1);
  const [snapX, setSnapX] = useState<number | null>(null);
  const [snapY, setSnapY] = useState<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const justDraggedRef = useRef(false);

  const dragInfo = useRef<{
    mode: DragMode;
    elementId: string;
    startX: number;
    startY: number;
    originalX: number;
    originalY: number;
    originalWidth: number;
    originalHeight: number;
    moved: boolean;
  } | null>(null);

  const selectedElement = elements.find((el) => el.id === selectedElementId) || null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedElementId) return;

      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') {
        return;
      }

      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        onDeleteElement(selectedElementId);
      } else if (selectedElement && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        const step = e.shiftKey ? 1 : 0.2;
        let newX = selectedElement.x;
        let newY = selectedElement.y;

        if (e.key === 'ArrowUp') newY = Math.max(0, newY - step);
        if (e.key === 'ArrowDown') newY = Math.min(100 - selectedElement.height, newY + step);
        if (e.key === 'ArrowLeft') newX = Math.max(0, newX - step);
        if (e.key === 'ArrowRight') newX = Math.min(100 - selectedElement.width, newX + step);

        onUpdateElement({
          ...selectedElement,
          x: Number(newX.toFixed(2)),
          y: Number(newY.toFixed(2)),
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedElementId, selectedElement, onDeleteElement, onUpdateElement]);

  const startDrag = (
    e: React.PointerEvent,
    element: CertificateElement,
    mode: DragMode
  ) => {
    e.stopPropagation();
    onSelectElement(element.id);

    dragInfo.current = {
      mode,
      elementId: element.id,
      startX: e.clientX,
      startY: e.clientY,
      originalX: element.x,
      originalY: element.y,
      originalWidth: element.width,
      originalHeight: element.height,
      moved: false,
    };

    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (!dragInfo.current || !canvasWrapperRef.current) return;
      const { mode: activeMode, elementId, startX, startY, originalX, originalY, originalWidth, originalHeight } =
        dragInfo.current;

      if (Math.abs(moveEvent.clientX - startX) > 2 || Math.abs(moveEvent.clientY - startY) > 2) {
        dragInfo.current.moved = true;
      }

      const rect = canvasWrapperRef.current.getBoundingClientRect();
      const deltaXPercent = ((moveEvent.clientX - startX) / rect.width) * 100;
      const deltaYPercent = ((moveEvent.clientY - startY) / rect.height) * 100;

      const targetEl = elements.find((el) => el.id === elementId);
      if (!targetEl) return;

      let nextX = originalX;
      let nextY = originalY;
      let nextW = originalWidth;
      let nextH = originalHeight;

      if (activeMode === 'move') {
        nextX = Math.max(0, Math.min(100 - originalWidth, originalX + deltaXPercent));
        nextY = Math.max(0, Math.min(100 - originalHeight, originalY + deltaYPercent));

        const elementCenterX = nextX + nextW / 2;
        if (Math.abs(elementCenterX - 50) < 1.5) {
          nextX = 50 - nextW / 2;
          setSnapX(50);
        } else {
          setSnapX(null);
        }

        const elementCenterY = nextY + nextH / 2;
        if (Math.abs(elementCenterY - 50) < 1.5) {
          nextY = 50 - nextH / 2;
          setSnapY(50);
        } else {
          setSnapY(null);
        }
      } else if (activeMode === 'se') {
        nextW = Math.max(3, Math.min(100 - originalX, originalWidth + deltaXPercent));
        nextH = Math.max(2, Math.min(100 - originalY, originalHeight + deltaYPercent));
      } else if (activeMode === 'sw') {
        const potentialW = originalWidth - deltaXPercent;
        if (potentialW > 3 && originalX + deltaXPercent >= 0) {
          nextX = originalX + deltaXPercent;
          nextW = potentialW;
        }
        nextH = Math.max(2, Math.min(100 - originalY, originalHeight + deltaYPercent));
      } else if (activeMode === 'ne') {
        nextW = Math.max(3, Math.min(100 - originalX, originalWidth + deltaXPercent));
        const potentialH = originalHeight - deltaYPercent;
        if (potentialH > 2 && originalY + deltaYPercent >= 0) {
          nextY = originalY + deltaYPercent;
          nextH = potentialH;
        }
      } else if (activeMode === 'nw') {
        const potentialW = originalWidth - deltaXPercent;
        const potentialH = originalHeight - deltaYPercent;
        if (potentialW > 3 && originalX + deltaXPercent >= 0) {
          nextX = originalX + deltaXPercent;
          nextW = potentialW;
        }
        if (potentialH > 2 && originalY + deltaYPercent >= 0) {
          nextY = originalY + deltaYPercent;
          nextH = potentialH;
        }
      }

      onUpdateElement({
        ...targetEl,
        x: Number(nextX.toFixed(2)),
        y: Number(nextY.toFixed(2)),
        width: Number(nextW.toFixed(2)),
        height: Number(nextH.toFixed(2)),
      });
    };

    const handlePointerUp = () => {
      if (dragInfo.current?.moved) {
        justDraggedRef.current = true;
        window.requestAnimationFrame(() => {
          justDraggedRef.current = false;
        });
      }
      dragInfo.current = null;
      setSnapX(null);
      setSnapY(null);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handleCanvasBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (justDraggedRef.current) return;
    if (e.target === containerRef.current || e.target === canvasWrapperRef.current) {
      onSelectElement(null);
    }
  };

  const handleCenterHorizontal = useCallback(() => {
    if (!selectedElement) return;
    onUpdateElement({
      ...selectedElement,
      x: Number((50 - selectedElement.width / 2).toFixed(2)),
    });
  }, [selectedElement, onUpdateElement]);

  const handleCenterVertical = useCallback(() => {
    if (!selectedElement) return;
    onUpdateElement({
      ...selectedElement,
      y: Number((50 - selectedElement.height / 2).toFixed(2)),
    });
  }, [selectedElement, onUpdateElement]);

  return (
    <div className="flex flex-col h-full space-y-3">
      {/* Studio Floating Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-3.5 py-2.5 bg-white border border-[#E5E3DC] rounded-2xl shadow-[0_2px_12px_rgba(30,27,75,0.05)]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onAddElement('text')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#4F46E5] hover:bg-[#4338CA] text-white rounded-xl text-xs font-semibold transition-all shadow-sm cursor-pointer"
          >
            <Type size={15} />
            <span>Add Text</span>
          </button>
          <button
            type="button"
            onClick={() => onAddElement('image')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F8F7F4] hover:bg-[#EEF2FF] text-[#334155] hover:text-[#4F46E5] border border-[#E5E3DC] hover:border-[#C7D2FE] rounded-xl text-xs font-semibold transition-all cursor-pointer"
          >
            <ImageIcon size={15} />
            <span>Add Image</span>
          </button>
        </div>

        {selectedElement && (
          <div className="flex items-center gap-1 pl-3 border-l border-[#E5E3DC]">
            <button
              type="button"
              onClick={handleCenterHorizontal}
              title="Center Horizontally"
              className="p-2 text-[#64748B] hover:text-[#4F46E5] hover:bg-[#EEF2FF] rounded-lg transition-all cursor-pointer"
            >
              <AlignCenterHorizontal size={16} />
            </button>
            <button
              type="button"
              onClick={handleCenterVertical}
              title="Center Vertically"
              className="p-2 text-[#64748B] hover:text-[#4F46E5] hover:bg-[#EEF2FF] rounded-lg transition-all cursor-pointer"
            >
              <AlignCenterVertical size={16} />
            </button>
            <button
              type="button"
              onClick={() => onDuplicateElement(selectedElement.id)}
              title="Duplicate Element"
              className="p-2 text-[#64748B] hover:text-[#4F46E5] hover:bg-[#EEF2FF] rounded-lg transition-all cursor-pointer"
            >
              <Copy size={16} />
            </button>
            <button
              type="button"
              onClick={() => onDeleteElement(selectedElement.id)}
              title="Delete Element"
              className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-all cursor-pointer"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}

        <div className="flex items-center gap-1 pl-3 border-l border-[#E5E3DC] ml-auto">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.1).toFixed(1))))}
            title="Zoom Out"
            className="p-2 text-[#64748B] hover:text-[#1E1B4B] hover:bg-[#F8F7F4] rounded-lg transition-all cursor-pointer"
          >
            <ZoomOut size={16} />
          </button>
          <span className="text-xs font-mono font-semibold text-[#334155] min-w-[44px] text-center tabular-nums">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.1).toFixed(1))))}
            title="Zoom In"
            className="p-2 text-[#64748B] hover:text-[#1E1B4B] hover:bg-[#F8F7F4] rounded-lg transition-all cursor-pointer"
          >
            <ZoomIn size={16} />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            title="Reset Zoom"
            className="p-2 text-[#64748B] hover:text-[#1E1B4B] hover:bg-[#F8F7F4] rounded-lg transition-all cursor-pointer"
          >
            <Maximize2 size={16} />
          </button>
        </div>
      </div>

      {/* Warm Ivory Gallery Canvas Viewport */}
      <div
        ref={containerRef}
        onClick={handleCanvasBackdropClick}
        style={{
          backgroundImage: 'radial-gradient(#D6D3C9 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
        className="relative flex-1 min-h-[500px] max-h-[740px] bg-[#EFECE4] border border-[#E5E3DC] rounded-2xl overflow-auto flex items-center justify-center p-6 sm:p-10 select-none"
      >
        <div
          ref={canvasWrapperRef}
          onClick={handleCanvasBackdropClick}
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'center center',
            aspectRatio: `${template.aspectRatio}`,
          }}
          className="relative max-w-full max-h-[640px] w-auto h-auto shadow-[0_24px_60px_rgba(30,27,75,0.16)] rounded-lg overflow-hidden border border-[#DEDBD2] bg-white"
        >
          <img
            src={template.src}
            alt="Certificate Preview"
            className="w-full h-full object-contain pointer-events-none"
          />

          {snapX !== null && (
            <div
              style={{ left: `${snapX}%` }}
              className="absolute top-0 bottom-0 w-[1.5px] bg-[#D97706] shadow-[0_0_8px_rgba(217,119,6,0.5)] pointer-events-none z-30"
            />
          )}
          {snapY !== null && (
            <div
              style={{ top: `${snapY}%` }}
              className="absolute left-0 right-0 h-[1.5px] bg-[#D97706] shadow-[0_0_8px_rgba(217,119,6,0.5)] pointer-events-none z-30"
            />
          )}

          {elements.map((element) => {
            const isSelected = element.id === selectedElementId;

            return (
              <div
                key={element.id}
                data-element-id={element.id}
                data-selected={isSelected ? 'true' : 'false'}
                onPointerDown={(e) => startDrag(e, element, 'move')}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectElement(element.id);
                }}
                style={{
                  left: `${element.x}%`,
                  top: `${element.y}%`,
                  width: `${element.width}%`,
                  height: `${element.height}%`,
                }}
                className={`absolute cursor-move transition-shadow z-20 group ${
                  isSelected
                    ? 'ring-2 ring-[#4F46E5] shadow-lg bg-[#4F46E5]/[0.04]'
                    : 'hover:ring-1 hover:ring-[#4F46E5]/55 hover:bg-[#4F46E5]/[0.02]'
                }`}
              >
                <div
                  className={`absolute -top-6 left-0 px-2 py-0.5 rounded-md text-[10px] font-bold font-mono tracking-wider flex items-center gap-1 whitespace-nowrap transition-opacity ${
                    isSelected
                      ? 'bg-[#4F46E5] text-white opacity-100 shadow-sm'
                      : 'bg-white/95 border border-[#E5E3DC] text-[#4F46E5] opacity-0 group-hover:opacity-100 shadow-sm'
                  }`}
                >
                  <Layers size={10} />
                  <span>Col {element.columnLetter}</span>
                  {element.label && <span className="font-normal opacity-80">({element.label})</span>}
                </div>

                {element.type === 'text' ? (
                  <div
                    style={{
                      fontFamily: (element as TextElement).fontFamily,
                      fontSize: `clamp(12px, ${(element as TextElement).fontSize * 0.05}vw, 42px)`,
                      fontWeight: (element as TextElement).fontWeight,
                      fontStyle: (element as TextElement).fontStyle,
                      color: (element as TextElement).color,
                      textAlign: (element as TextElement).align,
                      direction: resolveTextDirection(
                        (element as TextElement).sampleText || '',
                        (element as TextElement).direction
                      ),
                      textShadow: (element as TextElement).shadowColor
                        ? `0 2px 4px ${(element as TextElement).shadowColor}`
                        : undefined,
                    }}
                    className="w-full h-full flex items-center justify-center p-1 leading-tight select-none overflow-hidden"
                  >
                    <span className="w-full truncate">
                      {(element as TextElement).sampleText || `[Col ${element.columnLetter}] Sample Text`}
                    </span>
                  </div>
                ) : (
                  <div
                    style={{
                      borderRadius: `${(element as ImageElement).borderRadius}%`,
                      borderWidth: `${(element as ImageElement).borderWidth}px`,
                      borderColor: (element as ImageElement).borderColor,
                    }}
                    className="w-full h-full overflow-hidden bg-[#EEF2FF]/70 border border-dashed border-[#4F46E5]/50 flex items-center justify-center"
                  >
                    {(element as ImageElement).sampleUrl ? (
                      <img
                        src={(element as ImageElement).sampleUrl}
                        alt="Placeholder Preview"
                        style={{ objectFit: (element as ImageElement).objectFit }}
                        className="w-full h-full pointer-events-none"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-[#4F46E5] p-2 text-center">
                        <ImageIcon size={24} />
                        <span className="text-[10px] font-mono mt-1 font-semibold">
                          [Col {element.columnLetter}] Image
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {isSelected && (
                  <>
                    <div
                      onPointerDown={(e) => startDrag(e, element, 'nw')}
                      onClick={(e) => e.stopPropagation()}
                      className="absolute -top-1.5 -left-1.5 w-3.5 h-3.5 bg-white border-2 border-[#4F46E5] rounded-sm cursor-nwse-resize z-30 shadow-sm"
                    />
                    <div
                      onPointerDown={(e) => startDrag(e, element, 'ne')}
                      onClick={(e) => e.stopPropagation()}
                      className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-white border-2 border-[#4F46E5] rounded-sm cursor-nesw-resize z-30 shadow-sm"
                    />
                    <div
                      onPointerDown={(e) => startDrag(e, element, 'se')}
                      onClick={(e) => e.stopPropagation()}
                      className="absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 bg-white border-2 border-[#4F46E5] rounded-sm cursor-nwse-resize z-30 shadow-sm"
                    />
                    <div
                      onPointerDown={(e) => startDrag(e, element, 'sw')}
                      onClick={(e) => e.stopPropagation()}
                      className="absolute -bottom-1.5 -left-1.5 w-3.5 h-3.5 bg-white border-2 border-[#4F46E5] rounded-sm cursor-nesw-resize z-30 shadow-sm"
                    />
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
