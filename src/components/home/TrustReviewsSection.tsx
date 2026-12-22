import { RotateCcw, ShieldCheck, Star, Truck, Headphones } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const TRUST_PILLARS = [
  {
    icon: Truck,
    title: 'Fast Nationwide Delivery',
    desc: 'Free express shipping on orders above ₹499 with live tracking.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Payments',
    desc: 'UPI, cards, and COD supported over managed SSL checkout.',
  },
  {
    icon: RotateCcw,
    title: '30-Day Easy Returns',
    desc: 'Hassle-free replacements on unopened items and sizing exchanges.',
  },
  {
    icon: Headphones,
    title: 'Direct Support',
    desc: 'Real team support on WhatsApp, phone, and email every day.',
  },
];

export function TrustReviewsSection() {
  const { storeReviews } = useStore();
  return (
    <section className="border-t border-neutral-200 bg-white">
      {/* Trust Row */}
      <div className="mx-auto grid max-w-[1440px] gap-8 border-b border-neutral-200 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
        {TRUST_PILLARS.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5f5f7] text-[#111111]">
              <Icon className="h-4.5 w-4.5" />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-[#111111]">{title}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-neutral-600">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Reviews */}
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
              Trusted by Brands &amp; Buyers
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111111]">
              Customer Reviews
            </h2>
          </div>
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111]">
            <Star className="h-4 w-4 fill-[#111111]" />
            4.8 / 5 average across 1,100+ verified orders
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {storeReviews.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col justify-between border border-neutral-200 bg-[#f5f5f7]/55 p-6"
            >
              <div>
                <div className="flex gap-0.5 text-[#111111]" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-[#111111]" />
                  ))}
                </div>
                <p className="mt-4 text-[14.5px] leading-[1.65] text-neutral-800">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 border-t border-neutral-200 pt-4">
                <p className="font-display text-sm font-semibold text-[#111111]">{review.author}</p>
                <p className="text-xs text-neutral-500">{review.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
