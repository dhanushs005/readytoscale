import { ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const CATEGORY_CARDS = [
  { name: 'Home Care', image: '/images/product-dishwash.jpg', subtitle: 'Eco refills' },
  { name: 'Footwear', image: '/images/product-sneaker.jpg', subtitle: 'Knit comfort' },
  { name: 'Skincare', image: '/images/product-serum.jpg', subtitle: 'Botanical care' },
  { name: 'Audio', image: '/images/product-speaker.jpg', subtitle: 'Spatial sound' },
  { name: 'Pantry', image: '/images/product-coffee.jpg', subtitle: 'Single-origin' },
  { name: 'Lifestyle', image: '/images/product-tumbler.jpg', subtitle: 'Daily carry' },
];

export function CategoryRail() {
  const { navigate, products } = useStore();

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Browse
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111111]">
            Shop by Category
          </h2>
        </div>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#111111] hover:underline underline-offset-4 cursor-pointer shrink-0"
        >
          View All
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Horizontal snap rail on small phones, crisp 3-col grid on tablet (768px), 6-col on desktop */}
      <div className="no-scrollbar mt-7 flex gap-3.5 overflow-x-auto pb-2 snap-x snap-mandatory md:grid md:grid-cols-3 md:gap-5 md:overflow-visible lg:grid-cols-6">
        {CATEGORY_CARDS.map((cat) => {
          const count = products.filter((p) => p.category === cat.name).length;
          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => navigate(`/shop?category=${encodeURIComponent(cat.name)}`)}
              className="group w-[42vw] min-w-[138px] max-w-[196px] shrink-0 snap-start text-left md:w-auto md:min-w-0 md:max-w-none cursor-pointer"
            >
              <div className="aspect-square overflow-hidden bg-[#f5f5f7]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-2.5 font-display text-[14px] font-semibold text-[#111111] group-hover:underline underline-offset-4">
                {cat.name}
              </p>
              <p className="text-[12px] text-neutral-500">
                {cat.subtitle} · {count} {count === 1 ? 'item' : 'items'}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
