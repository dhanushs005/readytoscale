import { BrandLogo } from './BrandMark';
import { MapPin, ShieldCheck, Leaf, ArrowUp } from 'lucide-react';

export default function Footer({ onNavigate, onSelectCategory }) {
  return (
    <footer className="mt-14 bg-[#0F292E] dark:bg-[#08171A] text-slate-200 border-t border-white/10">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-full py-2.5 bg-[#183B42] dark:bg-[#0E2429] hover:bg-[#1F4A52] text-xs font-semibold text-slate-200 flex items-center justify-center gap-1.5 transition-colors"
      >
        <ArrowUp className="w-3.5 h-3.5 text-emerald-400" />
        Back to top
      </button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-3">
              <BrandLogo className="w-8 h-8" />
              <div>
                <span className="block text-base font-extrabold text-white leading-tight">
                  Ready to Scale
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-widest text-emerald-400">
                  Eco Marketplace
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-300/85 leading-relaxed max-w-sm">
              Plant-based, biodegradable kitchen &amp; home care crafted to clean tough grease while staying gentle on hands and waterways.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
              Shop &amp; Info
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('All');
                    onNavigate('products');
                  }}
                  className="text-left text-slate-300 hover:text-white transition-colors"
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('Bundles');
                    onNavigate('products');
                  }}
                  className="text-left text-slate-300 hover:text-white transition-colors"
                >
                  Value Packs &amp; Bundles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-left text-slate-300 hover:text-white transition-colors"
                >
                  About Us &amp; Certifications
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('cart')}
                  className="text-left text-slate-300 hover:text-white transition-colors"
                >
                  Shopping Cart
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
              Verified Details
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Vijayanagara, Bengaluru, Karnataka 560023</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>FSSAI &amp; Karnataka Professional Tax Registered</span>
              </li>
              <li className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Paraben-Free · Biodegradable Formula</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Ready to Scale. All rights reserved.</p>
          <p>Eco Marketplace · Built for fast, transparent shopping.</p>
        </div>
      </div>
    </footer>
  );
}
