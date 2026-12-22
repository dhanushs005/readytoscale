import { useState } from 'react';
import { ArrowRight, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/layout/ProductCard';

export function CartPage() {
  const {
    cart,
    products,
    cartSubtotal,
    promoCode,
    promoDiscount,
    applyPromoCode,
    clearPromoCode,
    updateCartQuantity,
    removeFromCart,
    toggleWishlist,
    isWishlisted,
    navigate,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const shippingFee = cartSubtotal === 0 || cartSubtotal >= 499 ? 0 : 49;
  const total = Math.max(0, cartSubtotal - promoDiscount + shippingFee);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (applyPromoCode(codeInput)) {
      setCodeInput('');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-md border border-neutral-200 bg-[#f5f5f7]/60 px-8 py-16 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-neutral-400" />
          <h1 className="mt-4 font-display text-2xl font-bold text-[#111111]">
            Your shopping bag is empty
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            Looks like you haven&apos;t added anything yet. Browse our curated essentials to get
            started.
          </p>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="mt-6 bg-[#111111] px-7 py-3 text-sm font-semibold text-white hover:bg-neutral-800 cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>

        <section className="mt-16">
          <h2 className="font-display text-xl font-bold text-[#111111]">Popular Right Now</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {products.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111111]">
        Shopping Bag
      </h1>
      <p className="mt-1 text-sm text-neutral-500">
        {(() => {
          const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
          return `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
        })()} ·{' '}
        {shippingFee === 0 ? 'Eligible for free express delivery' : `Add ₹${499 - cartSubtotal} more for free delivery`}
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        {/* Items */}
        <div className="divide-y divide-neutral-200 border-y border-neutral-200">
          {cart.map((item) => {
            const product = products.find((p) => p.id === item.productId);
            if (!product) return null;
            const variant = product.variants[item.variantIndex] ?? product.variants[0];
            const saved = isWishlisted(product.id);
            return (
              <div
                key={`${item.productId}-${item.variantIndex}`}
                className="flex flex-row gap-3.5 py-5 sm:gap-5 sm:py-6 items-start"
              >
                <button
                  type="button"
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="h-24 w-20 sm:h-32 sm:w-28 shrink-0 overflow-hidden bg-[#f5f5f7] cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                        {product.brand}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate(`/product/${product.id}`)}
                        className="mt-0.5 text-left font-display text-lg font-semibold text-[#111111] hover:underline cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <p className="mt-1 text-xs text-neutral-600">
                        Option: <span className="font-medium">{variant.label}</span>
                      </p>
                      <p className="mt-1 text-xs text-[#047857]">In stock · Dispatches within 24h</p>
                    </div>
                    <div className="text-right tabular-nums">
                      <p className="font-display text-lg font-bold text-[#111111]">
                        ₹{(variant.price * item.quantity).toLocaleString('en-IN')}
                      </p>
                      {variant.compareAt && (
                        <p className="text-xs text-neutral-400 line-through">
                          ₹{(variant.compareAt * item.quantity).toLocaleString('en-IN')}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center border border-neutral-300">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => updateCartQuantity(item.productId, item.variantIndex, -1)}
                        className="flex h-9 w-9 items-center justify-center hover:bg-neutral-100 cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => updateCartQuantity(item.productId, item.variantIndex, 1)}
                        className="flex h-9 w-9 items-center justify-center hover:bg-neutral-100 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-medium text-neutral-600">
                      <button
                        type="button"
                        onClick={() => {
                          if (!saved) toggleWishlist(product.id);
                          removeFromCart(item.productId, item.variantIndex);
                        }}
                        className="inline-flex items-center gap-1 hover:text-[#111111] cursor-pointer"
                      >
                        <Heart className="h-3.5 w-3.5" />
                        Save for later
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variantIndex)}
                        className="inline-flex items-center gap-1 hover:text-[#b91c1c] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Column */}
        <aside className="self-start border border-neutral-200 bg-[#f5f5f7] p-6 space-y-5 lg:sticky lg:top-24">
          <h2 className="font-display text-lg font-bold text-[#111111]">Order Summary</h2>

          {/* Promo Input */}
          <form onSubmit={handlePromo} className="space-y-2">
            <label htmlFor="cart-promo" className="flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
              <Tag className="h-3.5 w-3.5" />
              Promo Code
            </label>
            <div className="flex gap-2">
              <input
                id="cart-promo"
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder="SCALE10 or READY15"
                className="flex-1 border border-neutral-300 bg-white px-3 py-2 text-xs uppercase text-[#111111] outline-none focus:border-[#111111]"
              />
              <button
                type="submit"
                className="bg-[#111111] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Apply
              </button>
            </div>
            {promoCode && (
              <div className="flex items-center justify-between bg-white px-3 py-1.5 text-xs border border-[#047857]/30">
                <span className="font-mono font-semibold text-[#047857]">{promoCode} applied</span>
                <button
                  type="button"
                  onClick={clearPromoCode}
                  aria-label="Remove promo code"
                  className="text-neutral-500 hover:text-[#111111] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </form>

          <div className="space-y-2.5 border-t border-neutral-200 pt-4 text-sm tabular-nums">
            <div className="flex justify-between text-neutral-600">
              <span>Subtotal</span>
              <span className="font-medium text-[#111111]">₹{cartSubtotal.toLocaleString('en-IN')}</span>
            </div>
            {promoDiscount > 0 && (
              <div className="flex justify-between text-[#047857]">
                <span>Discount ({promoCode})</span>
                <span className="font-medium">-₹{promoDiscount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between text-neutral-600">
              <span>Estimated Delivery</span>
              <span className="font-medium text-[#111111]">
                {shippingFee === 0 ? 'Free' : `₹${shippingFee}`}
              </span>
            </div>
            <div className="flex justify-between border-t border-neutral-300 pt-3 text-base font-bold text-[#111111]">
              <span>Total</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="flex w-full items-center justify-center gap-2 bg-[#111111] py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
          >
            Proceed to Checkout
            <ArrowRight className="h-4 w-4" />
          </button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-500">
            <ShieldCheck className="h-3.5 w-3.5 text-[#047857]" />
            Taxes included · 30-day easy returns
          </p>
        </aside>
      </div>
    </div>
  );
}
export default CartPage;
