import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/layout/ProductCard';

export function WishlistPage() {
  const { wishlist, products, toggleWishlist, addToCart, navigate } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111111]">
        Wishlist ({savedProducts.length})
      </h1>
      <p className="mt-1 text-sm text-neutral-500">
        Save favorites to compare or move directly into your bag anytime.
      </p>

      {savedProducts.length === 0 ? (
        <div className="mt-10 border border-neutral-200 bg-[#f5f5f7]/60 px-6 py-20 text-center">
          <Heart className="mx-auto h-10 w-10 text-neutral-300" />
          <h2 className="mt-4 font-display text-xl font-bold text-[#111111]">
            No saved items yet
          </h2>
          <p className="mt-1.5 text-sm text-neutral-600">
            Tap the heart icon on any product to save it here.
          </p>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="mt-6 bg-[#111111] px-7 py-3 text-sm font-semibold text-white cursor-pointer"
          >
            Explore Catalog
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <div key={product.id} className="flex flex-col">
              <ProductCard product={product} compact />
              <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
                <button
                  type="button"
                  onClick={() => addToCart(product.id, 0, 1, true)}
                  className="flex items-center justify-center gap-1.5 bg-[#111111] py-2.5 text-xs font-semibold text-white hover:bg-neutral-800 cursor-pointer"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Move to Bag
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${product.name}`}
                  onClick={() => toggleWishlist(product.id)}
                  className="flex w-10 items-center justify-center border border-neutral-300 text-neutral-600 hover:border-[#b91c1c] hover:text-[#b91c1c] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default WishlistPage;
