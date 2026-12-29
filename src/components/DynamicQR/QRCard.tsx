import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Copy,
  Check,
  Download,
  Edit3,
  Trash2,
  Eye,
  Calendar,
  Globe,
  QrCode as QrIcon,
  BarChart2,
  Palette,
  FileCode2,
} from 'lucide-react';
import type { QRCodeItem } from '../../types/qr';

interface QRCardProps {
  item: QRCodeItem;
  onEdit: (item: QRCodeItem) => void;
  onDelete: (item: QRCodeItem) => void;
  onInsights: (item: QRCodeItem) => void;
  onCopyToast: (text: string) => void;
}

export const QRCard: React.FC<QRCardProps> = ({
  item,
  onEdit,
  onDelete,
  onInsights,
  onCopyToast,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);
  const [showStyle, setShowStyle] = useState(false);
  const [fgColor, setFgColor] = useState('#0F172A');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [margin, setMargin] = useState(2);
  const [ecLevel, setEcLevel] = useState<'L' | 'M' | 'Q' | 'H'>('M');

  const redirectUrl = `${window.location.origin}/r/${item.id}`;

  useEffect(() => {
    if (canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, redirectUrl, {
        width: 240,
        margin,
        errorCorrectionLevel: ecLevel,
        color: {
          dark: fgColor,
          light: bgColor,
        },
      }).catch((err) => console.error('Failed generating QR code:', err));
    }
  }, [redirectUrl, fgColor, bgColor, margin, ecLevel]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(redirectUrl);
    setCopied(true);
    onCopyToast('Link');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    try {
      const url = await QRCode.toDataURL(redirectUrl, {
        width: 1024,
        margin,
        errorCorrectionLevel: ecLevel,
        color: { dark: fgColor, light: bgColor },
      });
      const a = document.createElement('a');
      a.href = url;
      a.download = `QR-${item.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}-${item.id}.png`;
      a.click();
      onCopyToast('High-DPI PNG');
    } catch (err) {
      console.error('Failed exporting PNG:', err);
    }
  };

  const handleDownloadSvg = async () => {
    try {
      const svg = await QRCode.toString(redirectUrl, {
        type: 'svg',
        margin,
        errorCorrectionLevel: ecLevel,
        color: { dark: fgColor, light: bgColor },
      });
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `QR-${item.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}-${item.id}.svg`;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      onCopyToast('SVG');
    } catch (err) {
      console.error('Failed exporting SVG:', err);
    }
  };

  const formattedDate = new Date(item.created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25 }}
      className="relative rounded-2xl p-5 bg-white border border-[#CBD5E1] hover:border-[#1D4ED8] flex flex-col justify-between shadow-[0_8px_24px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_34px_rgba(29,78,216,0.14)] transition-all"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center shrink-0">
              <QrIcon size={20} />
            </div>
            <div className="min-w-0">
              <h4 className="text-base font-bold tracking-tight text-[#0F172A] truncate" title={item.title}>
                {item.title}
              </h4>
              <div className="flex items-center gap-2 text-xs text-[#64748B] font-mono mt-0.5">
                <span>/r/{item.id}</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-[11px] font-sans">
                  <Calendar size={11} /> {formattedDate}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FFF7ED] border border-[#FED7AA] text-[#EA580C] font-mono text-xs font-bold shrink-0 tabular-nums">
            <Eye size={13} />
            <span>{item.scans || 0}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl bg-[#F4F7FB] border border-[#CBD5E1] mb-4">
          <motion.div
            key={`${fgColor}-${bgColor}-${margin}-${ecLevel}`}
            initial={{ scale: 0.94, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            className="p-2.5 rounded-xl border-2 border-[#0F172A] shadow-[4px_4px_0_#1D4ED8] shrink-0"
            style={{ backgroundColor: bgColor }}
          >
            <canvas ref={canvasRef} className="w-28 h-28 sm:w-32 sm:h-32 block" />
          </motion.div>

          <div className="flex flex-col gap-3 min-w-0 w-full">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-mono font-bold text-[#64748B] uppercase tracking-wider">
                Permanent Short Link
              </span>
              <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-white border border-[#CBD5E1] font-mono text-xs text-[#2563EB] overflow-hidden">
                <span className="truncate">{redirectUrl}</span>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="p-1.5 rounded bg-[#F1F5F9] hover:bg-[#EFF6FF] text-[#334155] hover:text-[#2563EB] transition-colors cursor-pointer shrink-0"
                  title="Copy Short Link"
                >
                  {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-mono font-bold text-[#64748B] uppercase tracking-wider flex items-center gap-1">
                <Globe size={11} className="text-[#2563EB]" />
                Destination URL
              </span>
              <a
                href={item.target_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-[#0F172A] hover:text-[#2563EB] hover:underline truncate font-medium"
                title={item.target_url}
              >
                <span className="truncate">{item.target_url}</span>
                <ExternalLink size={12} className="shrink-0 text-[#64748B]" />
              </a>
            </div>
          </div>
        </div>

        <AnimatePresence>
        {showStyle && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
          <div className="p-3.5 rounded-xl bg-[#F4F7FB] border border-[#CBD5E1] mb-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
            <label className="space-y-1">
              <span className="block font-semibold text-[#475569]">Foreground</span>
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="w-full h-8 rounded bg-white border border-[#CBD5E1] cursor-pointer"
              />
            </label>
            <label className="space-y-1">
              <span className="block font-semibold text-[#475569]">Background</span>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-full h-8 rounded bg-white border border-[#CBD5E1] cursor-pointer"
              />
            </label>
            <label className="space-y-1">
              <span className="block font-semibold text-[#475569]">Margin ({margin})</span>
              <input
                type="range"
                min={1}
                max={4}
                step={1}
                value={margin}
                onChange={(e) => setMargin(Number(e.target.value))}
                className="w-full accent-[#2563EB] mt-2"
              />
            </label>
            <label className="space-y-1">
              <span className="block font-semibold text-[#475569]">EC Level</span>
              <select
                value={ecLevel}
                onChange={(e) => setEcLevel(e.target.value as 'L' | 'M' | 'Q' | 'H')}
                className="w-full h-8 px-2 rounded bg-white border border-[#CBD5E1] text-[#0F172A]"
              >
                <option value="L">L (7%)</option>
                <option value="M">M (15%)</option>
                <option value="Q">Q (25%)</option>
                <option value="H">H (30%)</option>
              </select>
            </label>
          </div>
          </motion.div>
        )}
        </AnimatePresence>
      </div>

      <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => onInsights(item)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] text-xs font-semibold border border-[#BFDBFE] transition-colors cursor-pointer"
          >
            <BarChart2 size={13} />
            <span>Insights</span>
          </button>

          <button
            type="button"
            onClick={() => setShowStyle((p) => !p)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              showStyle
                ? 'bg-[#2563EB] border-[#2563EB] text-white'
                : 'bg-[#F8FAFC] hover:bg-[#E2E8F0] border-[#CBD5E1] text-[#334155]'
            }`}
          >
            <Palette size={13} />
            <span>Style</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] hover:bg-[#E2E8F0] border border-[#CBD5E1] text-[#334155] text-xs font-semibold cursor-pointer"
          >
            <Download size={13} />
            <span>PNG</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadSvg}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] hover:bg-[#E2E8F0] border border-[#CBD5E1] text-[#334155] text-xs font-semibold cursor-pointer"
          >
            <FileCode2 size={13} />
            <span>SVG</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onEdit(item)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFF7ED] hover:bg-[#FFEDD5] text-[#EA580C] text-xs font-semibold border border-[#FED7AA] transition-colors cursor-pointer"
          >
            <Edit3 size={13} />
            <span>Edit</span>
          </button>

          <button
            type="button"
            onClick={() => onDelete(item)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold border border-rose-200 transition-colors cursor-pointer"
          >
            <Trash2 size={13} />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
