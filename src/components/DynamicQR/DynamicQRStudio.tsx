import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  QrCode,
  Plus,
  Search,
  ArrowLeft,
  Check,
  Eye,
  Layers,
  RefreshCw,
  ArrowRight,
  Sliders,
} from 'lucide-react';
import type { QRCodeItem, CreateQRInput } from '../../types/qr';
import {
  fetchQRCodes,
  createQRCode,
  updateQRCode,
  deleteQRCode,
} from '../../lib/supabase';
import { QRCard } from './QRCard';
import { CreateQRModal } from './CreateQRModal';
import { EditQRModal } from './EditQRModal';
import { DeleteQRModal } from './DeleteQRModal';
import { QRInsightsModal } from './QRInsightsModal';

interface DynamicQRStudioProps {
  onBack: () => void;
}

export const DynamicQRStudio: React.FC<DynamicQRStudioProps> = ({ onBack }) => {
  const [items, setItems] = useState<QRCodeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<QRCodeItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<QRCodeItem | null>(null);
  const [insightsItem, setInsightsItem] = useState<QRCodeItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    const data = await fetchQRCodes();
    setItems(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const showToast = (label: string) => {
    setToastMessage(`Copied ${label} to clipboard`);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleCreateSubmit = async (input: CreateQRInput) => {
    const newItem = await createQRCode(input);
    setItems((prev) => [newItem, ...prev]);
    showToast('Dynamic QR created');
  };

  const handleEditSubmit = async (
    id: string,
    passwordInput: string,
    newTargetUrl: string
  ) => {
    const res = await updateQRCode(id, passwordInput, newTargetUrl);
    if (res.success && res.updatedItem) {
      setItems((prev) =>
        prev.map((item) => (item.id === id ? res.updatedItem! : item))
      );
      showToast('Target URL updated');
    }
    return res;
  };

  const handleDeleteSubmit = async (id: string, passwordInput: string) => {
    const res = await deleteQRCode(id, passwordInput);
    if (res.success) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      showToast('QR Code deleted');
    }
    return res;
  };

  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.target_url.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalScans = items.reduce((acc, curr) => acc + (curr.scans || 0), 0);

  return (
    <div
      className="min-h-screen min-h-[100dvh] bg-[#F4F7FB] text-[#0F172A] flex flex-col relative overflow-x-hidden select-none font-sans"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(29,78,216,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(29,78,216,0.045) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F172A] text-white text-xs font-bold shadow-2xl border border-[#F97316]/50"
          >
            <Check size={14} className="text-[#F97316] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bold Neo-Swiss Cobalt Hero Block */}
      <div
        className="relative overflow-hidden text-white border-b-4 border-[#F97316] shadow-[0_14px_38px_rgba(29,78,216,0.22)]"
        style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #1D4ED8 58%, #2563EB 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.12]"
          style={{
            backgroundImage: 'radial-gradient(#FFFFFF 1.2px, transparent 1.2px)',
            backgroundSize: '18px 18px',
          }}
        />

        <header className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 border-b border-white/15">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/12 hover:bg-white/22 text-white border border-white/20 text-xs font-bold transition-all cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to LAB</span>
          </button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#F97316] text-white flex items-center justify-center shadow-md">
              <QrCode size={18} />
            </div>
            <span className="font-extrabold text-base tracking-tight hidden sm:inline text-white">
              Dynamic QR <span className="font-mono text-[11px] bg-white/15 px-2 py-0.5 rounded text-[#FDE68A] ml-1">NEO-SWISS</span>
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-extrabold shadow-[0_6px_18px_rgba(249,115,22,0.4)] transition-all cursor-pointer shrink-0"
          >
            <Plus size={16} />
            <span>New Dynamic QR</span>
          </motion.button>
        </header>

        <section className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pt-7 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#FDE68A] uppercase tracking-widest mb-2">
              <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
              Print &amp; Telemetry Registry
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Print Once. Route Anywhere.
            </h1>
            <p className="text-sm text-blue-100 mt-2 max-w-xl leading-relaxed">
              Fixed short links backed by live scan telemetry. Swap destinations with your PIN and export print-ready PNG or vector SVG files.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-5 py-3.5 rounded-2xl bg-white text-[#0F172A] shadow-xl flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
                <Layers size={18} />
              </div>
              <div>
                <div className="text-[10px] font-mono font-bold uppercase text-[#64748B]">Active QRs</div>
                <div className="text-xl font-black font-mono text-[#1D4ED8] tabular-nums">{items.length}</div>
              </div>
            </div>

            <div className="px-5 py-3.5 rounded-2xl bg-[#0F172A] text-white shadow-xl flex items-center gap-3 border border-white/10">
              <div className="w-9 h-9 rounded-xl bg-[#F97316]/20 text-[#F97316] flex items-center justify-center">
                <Eye size={18} />
              </div>
              <div>
                <div className="text-[10px] font-mono font-bold uppercase text-slate-400">Total Scans</div>
                <div className="text-xl font-black font-mono text-[#FB923C] tabular-nums">{totalScans}</div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Elevated Search Bar Overlapping Hero */}
      <section className="relative z-20 max-w-6xl w-full mx-auto px-5 sm:px-8 -mt-5 mb-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-[#CBD5E1] shadow-[0_12px_28px_rgba(15,23,42,0.08)]">
          <div className="relative w-full sm:flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1D4ED8]" />
            <input
              type="text"
              placeholder="Search by title, short link (/r/...), or destination URL..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F4F7FB] border border-[#E2E8F0] text-xs font-medium text-[#0F172A] placeholder-[#64748B] focus:outline-none focus:border-[#1D4ED8] transition-all"
            />
          </div>

          <button
            type="button"
            onClick={loadData}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] border border-[#BFDBFE] text-xs font-bold transition-colors cursor-pointer shrink-0"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            <span>Sync Registry</span>
          </button>
        </div>
      </section>

      {/* Main QR Grid */}
      <main className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pb-20 flex-1">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="rounded-2xl p-6 bg-white border border-[#CBD5E1] animate-pulse flex flex-col gap-4 h-64"
              >
                <div className="h-6 bg-[#E2E8F0] rounded w-1/3" />
                <div className="h-32 bg-[#F1F5F9] rounded-xl" />
                <div className="h-8 bg-[#E2E8F0] rounded-lg" />
              </div>
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_280px] gap-6 items-center bg-white border border-[#CBD5E1] rounded-3xl p-8 sm:p-10 shadow-[0_14px_36px_rgba(15,23,42,0.06)]"
          >
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF7ED] border border-[#FED7AA] text-[#EA580C] font-mono text-[11px] font-bold">
                <Sliders size={12} /> READY TO MINT
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight">
                {searchQuery ? 'No matching QR codes.' : 'Mint your first Dynamic QR.'}
              </h3>
              <p className="text-sm text-[#475569] max-w-md leading-relaxed">
                {searchQuery
                  ? 'Try clearing your filter or searching by short ID.'
                  : 'Create a permanent /r/ short link, pick custom print colors and error correction, and track every scan live.'}
              </p>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={() => setIsCreateOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-extrabold shadow-[0_8px_24px_rgba(29,78,216,0.3)] cursor-pointer"
              >
                <Plus size={16} />
                <span>Create Dynamic QR</span>
                <ArrowRight size={14} />
              </motion.button>
            </div>

            {/* Graphic Sample Print-Pedestal Motif */}
            <div className="mx-auto w-full max-w-[240px] rounded-2xl p-4 bg-[#F4F7FB] border-2 border-[#0F172A] shadow-[8px_8px_0_#1D4ED8] space-y-3">
              <div className="aspect-square rounded-xl bg-white border border-[#CBD5E1] flex items-center justify-center p-4">
                <QrCode size={112} className="text-[#0F172A]" strokeWidth={1.6} />
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                <span className="text-[#1D4ED8]">/r/demo-qr</span>
                <span className="px-2 py-0.5 rounded bg-[#F97316] text-white">LIVE</span>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AnimatePresence>
              {filteredItems.map((item) => (
                <QRCard
                  key={item.id}
                  item={item}
                  onEdit={(target) => setEditingItem(target)}
                  onDelete={(target) => setDeletingItem(target)}
                  onInsights={(target) => setInsightsItem(target)}
                  onCopyToast={showToast}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      <footer className="relative z-10 w-full border-t border-[#CBD5E1] bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between text-xs text-[#64748B] font-mono">
          <span>Dynamic QR Registry</span>
          <span>© {new Date().getFullYear()} Yashoo LAB</span>
        </div>
      </footer>

      <CreateQRModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreateSubmit}
      />

      <EditQRModal
        isOpen={!!editingItem}
        item={editingItem}
        onClose={() => setEditingItem(null)}
        onSubmit={handleEditSubmit}
      />

      <DeleteQRModal
        isOpen={!!deletingItem}
        item={deletingItem}
        onClose={() => setDeletingItem(null)}
        onSubmit={handleDeleteSubmit}
      />

      <QRInsightsModal
        isOpen={!!insightsItem}
        item={insightsItem}
        onClose={() => setInsightsItem(null)}
      />
    </div>
  );
};
