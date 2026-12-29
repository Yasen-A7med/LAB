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
      className="min-h-screen min-h-[100dvh] bg-[#F8FAFC] text-[#0F172A] flex flex-col relative overflow-x-hidden select-none font-sans"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.04) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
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
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F172A] text-white text-xs font-semibold shadow-xl"
          >
            <Check size={14} className="text-[#38BDF8] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-20 w-full bg-white/95 backdrop-blur-md border-b border-[#CBD5E1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#334155] hover:text-[#2563EB] border border-[#CBD5E1] text-xs font-semibold transition-all cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to LAB</span>
          </button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#2563EB] text-white flex items-center justify-center">
              <QrCode size={18} />
            </div>
            <span className="font-bold text-base tracking-tight hidden sm:inline text-[#0F172A]">
              Dynamic QR <span className="font-mono text-xs text-[#EA580C] uppercase ml-1">Swiss Grid</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold shadow-sm transition-all cursor-pointer shrink-0"
          >
            <Plus size={16} />
            <span>New Dynamic QR</span>
          </button>
        </div>
      </header>

      {/* Hero / Metrics */}
      <section className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pt-8 pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#CBD5E1] pb-6">
          <div>
            <span className="inline-block font-mono text-[11px] font-bold text-[#EA580C] uppercase tracking-widest mb-2">
              Print &amp; Telemetry Registry
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
              Dynamic QR System.
            </h1>
            <p className="text-sm text-[#475569] mt-2 max-w-xl">
              Print once, route anywhere. Update target URLs anytime with your PIN and export sharp PNG or vector SVG files.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-3 rounded-xl bg-white border border-[#CBD5E1] flex items-center gap-3 shadow-xs">
              <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                <Layers size={16} />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase text-[#64748B]">Active QRs</div>
                <div className="text-lg font-bold font-mono text-[#0F172A] tabular-nums">{items.length}</div>
              </div>
            </div>

            <div className="px-4 py-3 rounded-xl bg-white border border-[#CBD5E1] flex items-center gap-3 shadow-xs">
              <div className="w-8 h-8 rounded-lg bg-[#FFF7ED] text-[#EA580C] flex items-center justify-center">
                <Eye size={16} />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase text-[#64748B]">Total Scans</div>
                <div className="text-lg font-bold font-mono text-[#EA580C] tabular-nums">{totalScans}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Controls */}
      <section className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-96">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              placeholder="Search by title, short link, or destination URL..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-[#CBD5E1] text-xs text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] transition-all"
            />
          </div>

          <button
            type="button"
            onClick={loadData}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white hover:bg-[#F1F5F9] text-[#334155] border border-[#CBD5E1] text-xs font-semibold transition-colors cursor-pointer self-end sm:self-auto"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin text-[#2563EB]' : ''} />
            <span>Refresh</span>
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
                className="rounded-xl p-6 bg-white border border-[#CBD5E1] animate-pulse flex flex-col gap-4 h-64"
              >
                <div className="h-6 bg-[#E2E8F0] rounded w-1/3" />
                <div className="h-32 bg-[#F1F5F9] rounded-lg" />
                <div className="h-8 bg-[#E2E8F0] rounded-lg" />
              </div>
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-[#CBD5E1] rounded-2xl bg-white p-8">
            <div className="w-16 h-16 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-4">
              <QrCode size={32} />
            </div>
            <h3 className="text-xl font-bold text-[#0F172A] mb-2">No Dynamic QRs Found</h3>
            <p className="text-xs text-[#64748B] max-w-sm mb-6">
              {searchQuery
                ? 'No QR codes match your search criteria. Try a different keyword.'
                : 'Create your first dynamic QR code to start tracking scans and updating target links.'}
            </p>
            <button
              type="button"
              onClick={() => setIsCreateOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              <Plus size={16} />
              <span>Create New Dynamic QR</span>
            </button>
          </div>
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
