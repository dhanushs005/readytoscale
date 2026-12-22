import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const FREE_DELIVERY_THRESHOLD = 499;

export function MiniCartDrawer() {
  const {
    isCartOpen,
    setCartOpen,
    cart,
    products,
    cartSubtotal,
    promoDiscount,
    updateCartQuantity,
    removeFromCart,
    navigate,
  } = useStore();

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const shippingFee = cartSubtotal === 0 || cartSubtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 49;
  const total = Math.max(0, cartSubtotal - promoDiscount + shippingFee);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-[95] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/45"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[100dvh] w-full max-w-[420px] flex-col bg-white shadow-2xl overscroll-contain"
          >
            {/* Header */}
            <div className="flex h-16 items-center justify-between border-b border-neutral-200 px-6">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-4.5 w-4.5 text-[#111111]" />
                <h2 className="font-display text-base font-bold text-[#111111]">
                  Your Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close bag"
                onClick={() => setCartOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-sm text-neutral-600 transition hover:bg-neutral-100 hover:text-[#111111] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            {cart.length > 0 && (
              <div className="border-b border-neutral-100 bg-[#f5f5f7] px-6 py-3">
                <p className="text-xs text-neutral-700">
                  {remaining === 0 ? (
                    <span className="font-semibold text-[#047857]">
                      You&apos;ve unlocked free express delivery.
                    </span>
                  ) : (
                    <>
                      Add <span className="font-semibold tabular-nums">₹{remaining}</span> more for
                      free express delivery
                    </>
                  )}
                </p>
                <div className="mt-2 h-1 w-full bg-neutral-200">
                  <div
                    className="h-full bg-[#111111] transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-10">
                  <ShoppingBag className="h-10 w-10 text-neutral-300" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-[#111111]">
                    Your bag is empty
                  </h3>
                  <p className="mt-1 max-w-[240px] text-sm text-neutral-500">
                    Discover everyday essentials crafted for comfort and durability.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      navigate('/shop');
                    }}
                    className="mt-6 bg-[#111111] px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
                  >
                    Shop Collection
                  </button>
                </div>
              ) : (
                cart.map((item) => {
                  const product = products.find((p) => p.id === item.productId);
                  if (!product) return null;
                  const variant = product.variants[item.variantIndex] ?? product.variants[0];
                  return (
                    <div
                      key={`${item.productId}-${item.variantIndex}`}
                      className="flex gap-4 border-b border-neutral-100 pb-5 last:border-0"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setCartOpen(false);
                          navigate(`/product/${product.id}`);
                        }}
                        className="h-24 w-20 shrink-0 overflow-hidden bg-[#f5f5f7] cursor-pointer"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </button>

                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[11px] text-neutral-500">{product.brand}</p>
                            <button
                              type="button"
                              onClick={() => {
                                setCartOpen(false);
                                navigate(`/product/${product.id}`);
                              }}
                              className="truncate text-left text-sm font-semibold text-[#111111] hover:underline cursor-pointer block max-w-full"
                            >
                              {product.name}
                            </button>
                            <p className="mt-0.5 text-xs text-neutral-500">{variant.label}</p>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${product.name}`}
                            onClick={() => removeFromCart(item.productId, item.variantIndex)}
                            className="text-neutral-400 transition hover:text-[#b91c1c] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-neutral-200">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.variantIndex, -1)
                              }
                              className="flex h-7 w-7 items-center justify-center text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.variantIndex, 1)
                              }
                              className="flex h-7 w-7 items-center justify-center text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[#111111] tabular-nums">
                            ₹{(variant.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-neutral-200 bg-[#f5f5f7] p-6 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-neutral-600">
                    <span>Subtotal</span>
                    <span className="font-medium text-[#111111] tabular-nums">
                      ₹{cartSubtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-[#047857]">
                      <span>Promo discount</span>
                      <span className="font-medium tabular-nums">
                        -₹{promoDiscount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-neutral-600">
                    <span>Delivery</span>
                    <span className="font-medium text-[#111111] tabular-nums">
                      {shippingFee === 0 ? 'Free' : `₹${shippingFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-neutral-200 pt-2.5 text-base font-bold text-[#111111]">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="grid gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      navigate('/checkout');
                    }}
                    className="flex w-full items-center justify-center gap-2 bg-[#111111] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
                  >
                    Checkout
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      navigate('/cart');
                    }}
                    className="w-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#111111] transition hover:border-[#111111] cursor-pointer"
                  >
                    View Full Bag &amp; Apply Promo
                  </button>
                </div>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#047857]" />
                  Secure demo checkout · No real payment charged
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
