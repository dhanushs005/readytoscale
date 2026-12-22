import { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function AnnouncementBar() {
  const { navigate } = useStore();
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-[#111111] text-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto] items-center gap-2 px-3 py-1 text-[11.5px] sm:text-[12px] sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        <span className="hidden lg:inline text-white/60">
          Powered by Ready To Scale Commerce OS
        </span>
        <p className="text-left sm:text-center font-medium tracking-[0.01em]">
          <span className="sm:hidden">Free shipping ₹499+ · Code </span>
          <span className="hidden sm:inline">Free express delivery over ₹499 · Use code </span>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="inline-block py-1 font-mono font-semibold underline underline-offset-2 hover:text-white/80 cursor-pointer"
          >
            SCALE10
          </button>
          <span className="hidden sm:inline"> for 10% off</span>
        </p>
        <div className="flex justify-end">
          <button
            type="button"
            aria-label="Dismiss announcement"
            onClick={() => setVisible(false)}
            className="flex h-8 w-8 items-center justify-center -mr-1.5 text-white/75 transition hover:text-white cursor-pointer shrink-0"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
