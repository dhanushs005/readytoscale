import { ArrowRight } from 'lucide-react';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../layout/ProductCard';

interface ProductShelfProps {
  eyebrow: string;
  title: string;
  products: Product[];
  ctaLabel?: string;
  ctaTo?: string;
  subtleBg?: boolean;
}

export function ProductShelf({
  eyebrow,
  title,
  products,
  ctaLabel = 'Shop All',
  ctaTo = '/shop',
  subtleBg = false,
}: ProductShelfProps) {
  const { navigate } = useStore();

  return (
    <section className={subtleBg ? 'bg-[#f5f5f7]/60' : 'bg-white'}>
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
              {eyebrow}
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111111]">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate(ctaTo)}
            className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap text-[13px] font-semibold text-[#111111] hover:underline underline-offset-4 cursor-pointer shrink-0"
          >
            {ctaLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
