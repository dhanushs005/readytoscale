import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../../context/StoreContext';

export function HomeHero() {
  const { navigate } = useStore();

  return (
    <section className="relative overflow-hidden bg-[#f2f1ed]">
      {/* Ultrawide / Desktop (xl: 1280px+) true edge-to-edge background campaign photography */}
      <div className="hidden xl:block absolute inset-0 pointer-events-none">
        <img
          src="/images/hero-lifestyle.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-[72%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f2f1ed]/82 via-[#f2f1ed]/30 to-transparent" />
      </div>

      {/* Container */}
      <div className="relative z-10 mx-auto max-w-[1440px] lg:grid lg:grid-cols-[0.95fr_1.05fr] lg:items-center xl:flex xl:min-h-[640px] xl:items-center">
        {/* Editorial Headline & CTAs */}
        <div className="w-full px-4 pt-10 pb-8 sm:px-6 md:pt-14 md:pb-10 lg:py-16 lg:pr-8 xl:px-10 xl:max-w-[600px]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-lg"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-700">
              Winter Edition · Live Storefront
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.15rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#111111]">
              Thoughtful Goods. Built To Scale.
            </h1>
            <p className="mt-4 max-w-md text-[14.5px] sm:text-[15.5px] leading-[1.6] text-neutral-700">
              Clean home care, everyday footwear, cold-pressed skincare, and studio essentials —
              served on a storefront powered by Ready To Scale Commerce OS.
            </p>

            {/* Full-width stacked on tiny <420px phones, clean side-by-side above */}
            <div className="mt-7 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap bg-[#111111] px-6 py-3 text-[13.5px] font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
              >
                Shop Collection
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/platform')}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap border border-[#111111] bg-white/85 px-6 py-3 text-[13.5px] font-semibold text-[#111111] transition hover:bg-[#111111] hover:text-white cursor-pointer"
              >
                Explore Platform
              </button>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5 text-[12px] font-medium text-neutral-700">
              <li>Free delivery over ₹499</li>
              <li>Live order tracking</li>
              <li>30-day easy returns</li>
            </ul>
          </motion.div>
        </div>

        {/* Mobile / Tablet / 1024px Laptop crisp un-overlapped editorial photo */}
        <div className="aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[460px] xl:hidden">
          <img
            src="/images/hero-lifestyle.jpg"
            alt="Minimalist everyday essentials arranged on pale travertine stone in morning light"
            className="h-full w-full object-cover object-[76%_center]"
          />
        </div>
      </div>
    </section>
  );
}
