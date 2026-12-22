import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy, ExternalLink, LayoutGrid, Store, X } from 'lucide-react';
import { toast } from 'sonner';
import { ADMIN_DEMO_CREDS, SITE_LINKS } from '../../data/siteData';
import { useStore } from '../../context/StoreContext';

export function DemoModal() {
  const { isDemoModalOpen, setDemoModalOpen, navigate } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDemoModalOpen(false);
    };
    if (isDemoModalOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isDemoModalOpen, setDemoModalOpen]);

  const copy = (value: string, label: string) => {
    navigator.clipboard?.writeText(value);
    toast.success(`${label} copied`);
  };

  return (
    <AnimatePresence>
      {isDemoModalOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center overflow-y-auto p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-heading"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDemoModalOpen(false)}
            className="fixed inset-0 bg-black/50"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 my-auto max-h-[92dvh] w-full max-w-lg overflow-y-auto overscroll-contain bg-white p-5 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close demo dialog"
              onClick={() => setDemoModalOpen(false)}
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center text-neutral-500 hover:bg-neutral-100 hover:text-[#111111] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
              Live Demo Access
            </p>
            <h2
              id="demo-modal-heading"
              className="mt-1.5 font-display text-2xl font-bold text-[#111111]"
            >
              Explore Storefront &amp; Admin Panel
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
              Browse this redesigned storefront to place a demo order, or open the live external
              admin panel to manage catalog items, confirm payment status, and update delivery.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setDemoModalOpen(false);
                  navigate('/shop');
                }}
                className="flex items-center justify-center gap-2 bg-[#111111] px-4 py-3 text-sm font-semibold text-white hover:bg-neutral-800 cursor-pointer"
              >
                <Store className="h-4 w-4" />
                Browse Storefront
              </button>
              <button
                type="button"
                onClick={() => {
                  setDemoModalOpen(false);
                  navigate('/admin');
                }}
                className="flex items-center justify-center gap-2 border border-[#111111] bg-white px-4 py-3 text-sm font-semibold text-[#111111] hover:bg-[#111111] hover:text-white cursor-pointer"
              >
                <LayoutGrid className="h-4 w-4" />
                Admin Console
              </button>
            </div>

            <div className="mt-6 border border-neutral-200 bg-[#f5f5f7] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-600">
                  Admin Demo Credentials
                </p>
                <a
                  href={SITE_LINKS.adminPanelLive}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1d4ed8] hover:underline"
                >
                  Original Admin
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="flex items-center justify-between gap-2 bg-white px-3 py-2 border border-neutral-200">
                <span className="truncate font-mono text-xs text-[#111111]">
                  {ADMIN_DEMO_CREDS.email}
                </span>
                <button
                  type="button"
                  onClick={() => copy(ADMIN_DEMO_CREDS.email, 'Username')}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1d4ed8] cursor-pointer"
                >
                  <Copy className="h-3 w-3" /> Copy
                </button>
              </div>
              <div className="flex items-center justify-between gap-2 bg-white px-3 py-2 border border-neutral-200">
                <span className="font-mono text-xs text-[#111111]">
                  {ADMIN_DEMO_CREDS.password}
                </span>
                <button
                  type="button"
                  onClick={() => copy(ADMIN_DEMO_CREDS.password, 'Password')}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1d4ed8] cursor-pointer"
                >
                  <Copy className="h-3 w-3" /> Copy
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
