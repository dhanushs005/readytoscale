import { ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function CollectionsGrid() {
  const { navigate } = useStore();

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-stretch">
        {/* Large Left Editorial Card */}
        <button
          type="button"
          onClick={() => navigate('/shop?filter=eco')}
          className="group relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[480px] lg:h-full w-full overflow-hidden bg-[#eaecef] text-left cursor-pointer"
        >
          <img
            src="/images/collection-essentials.jpg"
            alt="Minimalist skincare, linen towel, stone tray, and portable speaker"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">
              Curated Collection
            </p>
            <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Quiet Studio Essentials
            </h3>
            <p className="mt-1.5 max-w-sm text-sm text-white/85">
              Low-impact formulas and machined objects designed to anchor calm daily rituals.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider underline underline-offset-4">
              Explore Collection
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </button>

        {/* Right Stacked Pair */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 lg:h-full">
          <button
            type="button"
            onClick={() => navigate('/shop?category=Home%20Care')}
            className="group relative overflow-hidden bg-[#17191c] text-left min-h-[230px] cursor-pointer"
          >
            <img
              src="/images/product-dishwash.jpg"
              alt="Plant-based Natural Dish Wash amber bottle"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-right opacity-85 transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/62 to-black/15" />
            <div className="relative flex h-full flex-col justify-end p-6 sm:p-7 text-white">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/75">
                Live Demo SKU · Starting ₹50
              </p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold">
                Natural Home Care Refills
              </h3>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-4">
                Shop Home Care <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/shop?category=Footwear')}
            className="group relative overflow-hidden bg-[#1b222c] text-left min-h-[240px] cursor-pointer"
          >
            <img
              src="/images/product-sneaker.jpg"
              alt="CloudRunner Lite knit sneaker"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-right opacity-90 transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/62 to-black/15" />
            <div className="relative flex h-full flex-col justify-end p-6 sm:p-7 text-white">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/75">
                Lightweight 240g Knit
              </p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold">
                CloudRunner Lite Collection
              </h3>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-4">
                Shop Footwear <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
