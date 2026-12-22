import { useStore } from '../context/StoreContext';
import { BRANDS } from '../data/siteData';
import { HomeHero } from '../components/home/HomeHero';
import { CategoryRail } from '../components/home/CategoryRail';
import { ProductShelf } from '../components/home/ProductShelf';
import { CollectionsGrid } from '../components/home/CollectionsGrid';
import { CommerceOsBanner } from '../components/home/CommerceOsBanner';
import { TrustReviewsSection } from '../components/home/TrustReviewsSection';
import { NewsletterBand } from '../components/home/NewsletterBand';

export function HomePage() {
  const { products, recentlyViewed } = useStore();

  const activeProducts = products.filter((p) => p.enabled !== false);
  const taggedNew = activeProducts.filter((p) => p.isNew || p.isLiveAdded);
  const newArrivals =
    taggedNew.length >= 4
      ? taggedNew.slice(0, 4)
      : [...taggedNew, ...activeProducts.filter((p) => !taggedNew.includes(p))].slice(0, 4);

  const taggedBest = activeProducts.filter((p) => p.isBestSeller);
  const bestSellers =
    taggedBest.length >= 4
      ? taggedBest.slice(0, 4)
      : [...taggedBest, ...activeProducts.filter((p) => !taggedBest.includes(p))].slice(0, 4);

  const recSeed = activeProducts.filter((p) => recentlyViewed.includes(p.id) || !p.isNew);
  const recommended =
    recSeed.length >= 4
      ? recSeed.slice(0, 4)
      : [...recSeed, ...activeProducts.filter((p) => !recSeed.includes(p))].slice(0, 4);

  return (
    <div>
      <HomeHero />

      {/* Clean Partner Strip */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-5 sm:px-6 lg:px-10">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Brands scaling with us
          </span>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {BRANDS.map((brand) => (
              <span
                key={brand.name}
                className="font-display text-sm font-semibold tracking-tight text-neutral-700"
              >
                {brand.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <CategoryRail />

      <ProductShelf
        eyebrow="Just landed"
        title="New Arrivals"
        products={newArrivals.length >= 2 ? newArrivals : products.slice(0, 4)}
        ctaLabel="Shop New In"
        ctaTo="/shop?filter=new"
        subtleBg
      />

      <CollectionsGrid />

      <ProductShelf
        eyebrow="Most loved"
        title="Best Sellers"
        products={bestSellers.length >= 2 ? bestSellers : products.slice(0, 4)}
        ctaLabel="Shop Best Sellers"
        ctaTo="/shop?filter=bestsellers"
      />

      <CommerceOsBanner />

      <ProductShelf
        eyebrow="Curated for you"
        title="Recommended Essentials"
        products={recommended.length >= 4 ? recommended : products.slice(0, 4)}
        ctaLabel="Explore Full Catalog"
        ctaTo="/shop"
        subtleBg
      />

      <TrustReviewsSection />

      <NewsletterBand />
    </div>
  );
}
export default HomePage;
