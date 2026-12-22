import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { METRICS } from '../../data/siteData';

/**
 * Stark carbon-black architectural contrast band (Apple Pro / Samsung flagship pattern)
 * presenting Ready To Scale's actual Commerce OS platform without neon SaaS clichés.
 */
export function CommerceOsBanner() {
  const { navigate, setDemoModalOpen, syncEvents } = useStore();

  return (
    <section className="bg-[#111111] text-white">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
            <Layers className="h-3.5 w-3.5" />
            Ready To Scale Commerce OS
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
            Want a storefront like this for your own brand?
          </h2>
          <p className="mt-4 max-w-xl text-[15.5px] leading-[1.65] text-neutral-300">
            Every product, variant, order, payment verification, and live delivery status on this
            store syncs inside one managed operating system — complete with custom domain, SEO,
            analytics, and hosting starting at ₹6,999.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 border-y border-white/12 py-6">
            {METRICS.map((m) => (
              <div key={m.label}>
                <p className="font-display text-2xl font-bold text-white tabular-nums">{m.value}</p>
                <p className="mt-0.5 text-xs text-neutral-400">{m.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/platform')}
              className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-sm font-semibold text-[#111111] transition hover:bg-neutral-200 cursor-pointer"
            >
              View Platform &amp; Pricing
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setDemoModalOpen(true)}
              className="inline-flex items-center gap-2 border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 cursor-pointer"
            >
              Try Admin Demo
            </button>
          </div>
        </div>

        {/* Right: Clean editorial hardware visual + live sync feed */}
        <div className="space-y-4">
          <div className="overflow-hidden border border-white/12 bg-black">
            <img
              src="/images/commerce-showcase.jpg"
              alt="Ready To Scale tablet analytics dashboard and mobile storefront"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="border border-white/12 bg-white/[0.04] p-4">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-neutral-400">
              <span>Live Commerce Sync Feed</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Connected
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {syncEvents.slice(0, 3).map((evt) => (
                <div
                  key={evt.id}
                  className="flex items-center justify-between gap-3 border-t border-white/8 pt-2 text-xs"
                >
                  <span className="flex items-center gap-2 text-neutral-200 truncate">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate font-medium">{evt.title}</span>
                    <span className="hidden sm:inline text-neutral-500 truncate">· {evt.detail}</span>
                  </span>
                  <span className="font-mono text-[10.5px] text-neutral-500 shrink-0">
                    {evt.timestamp}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
