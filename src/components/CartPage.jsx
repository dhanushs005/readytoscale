import { useState } from 'react';
import {
  ShoppingBag,
  ArrowRight,
  Minus,
  Plus,
  Trash2,
  CheckCircle2,
  Truck,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { ProductStudioVisual } from './BrandMark';

const FREE_DELIVERY_THRESHOLD = 200;
const STANDARD_DELIVERY_FEE = 30;

export default function CartPage({
  items,
  pincode,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseProducts,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const mrpTotal = items.reduce(
    (sum, item) => sum + (item.mrp || item.unitPrice) * item.quantity,
    0
  );
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discountSaved = Math.max(0, mrpTotal - subtotal);

  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = items.length === 0 || qualifiesFreeDelivery ? 0 : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  const handleCheckout = () => {
    setOrderPlaced(true);
    onClearCart();
  };

  return (
    <section className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Shopping Cart {totalCount > 0 ? `(${totalCount})` : ''}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Delivering to <strong className="text-slate-800 dark:text-slate-200">{pincode}</strong>
          </p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={onBrowseProducts}
            className="text-xs sm:text-sm font-bold text-[#059669] dark:text-emerald-400 hover:underline"
          >
            + Add more products
          </button>
        )}
      </div>

      {orderPlaced ? (
        <div className="bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-xl p-10 sm:p-14 text-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-[#059669] dark:text-emerald-400 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
            Order confirmed!
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-6">
            Thank you for shopping with Ready to Scale. Connect your payment and Firebase order collection to process live orders.
          </p>
          <button
            type="button"
            onClick={() => {
              setOrderPlaced(false);
              onBrowseProducts();
            }}
            className="inline-flex items-center gap-2 bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors"
          >
            Continue Shopping
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-xl p-10 sm:p-14 text-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-[#059669] dark:text-emerald-400 flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mb-1.5">
            Your Ready to Scale Cart is empty
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 max-w-sm mx-auto">
            Explore our Natural Dish Wash, 1L Eco Refills, and Kitchen Bundles starting at ₹50.
          </p>
          <button
            type="button"
            onClick={onBrowseProducts}
            className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 text-sm font-bold px-6 py-3 rounded-xl transition-colors"
          >
            Shop Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Cart Items */}
          <div className="lg:col-span-8 space-y-3.5">
            <div className="bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                <Truck className="w-4 h-4 text-[#059669] dark:text-emerald-400 shrink-0" />
                {qualifiesFreeDelivery ? (
                  <span className="text-[#059669] dark:text-emerald-400">
                    Your order qualifies for FREE Delivery!
                  </span>
                ) : (
                  <span>
                    Add <strong className="tabular-nums">₹{remainingForFree}</strong> more to unlock FREE Delivery
                  </span>
                )}
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-[#059669] dark:bg-emerald-400 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {items.map((item) => (
              <div
                key={`${item.id}-${item.weight}`}
                className="bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="w-24 h-24 rounded-xl bg-[#F1F4F2] dark:bg-[#1A2A2F] p-2 shrink-0 flex items-center justify-center">
                  <ProductStudioVisual productId={item.id} selectedWeight={item.weight} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                        {item.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Pack: <strong className="text-slate-700 dark:text-slate-300">{item.weight}</strong> · Expected by{' '}
                        <strong className="text-[#059669] dark:text-emerald-400">
                          {item.deliveryEta || 'Tomorrow'}
                        </strong>
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block font-extrabold text-base sm:text-lg tabular-nums text-slate-900 dark:text-white">
                        ₹{item.unitPrice * item.quantity}
                      </span>
                      {item.mrp && item.mrp > item.unitPrice && (
                        <span className="block text-xs text-slate-400 line-through tabular-nums">
                          ₹{item.mrp * item.quantity}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="inline-flex items-center border border-slate-200 dark:border-slate-700 rounded-lg p-0.5 bg-slate-50 dark:bg-[#0C1214]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.weight, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.name} ${item.weight}`}
                        className="p-1.5 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold tabular-nums text-slate-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.weight, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.name} ${item.weight}`}
                        className="p-1.5 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id, item.weight)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Price Details Card */}
          <aside className="lg:col-span-4 bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden sticky top-32">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Price Details
              </h2>
            </div>

            <div className="p-5 space-y-3 text-sm">
              <div className="flex justify-between text-slate-700 dark:text-slate-300">
                <span>Price ({totalCount} {totalCount === 1 ? 'item' : 'items'})</span>
                <span className="font-semibold tabular-nums">₹{mrpTotal}</span>
              </div>

              {discountSaved > 0 && (
                <div className="flex justify-between text-[#059669] dark:text-emerald-400">
                  <span>Discount</span>
                  <span className="font-semibold tabular-nums">− ₹{discountSaved}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-700 dark:text-slate-300">
                <span>Delivery Charges</span>
                <span className="font-semibold tabular-nums">
                  {deliveryFee === 0 ? (
                    <span className="text-[#059669] dark:text-emerald-400">FREE</span>
                  ) : (
                    `₹${deliveryFee}`
                  )}
                </span>
              </div>

              <div className="border-t border-dashed border-slate-200 dark:border-slate-700 pt-3 flex justify-between items-baseline">
                <span className="text-base font-extrabold text-slate-900 dark:text-white">
                  Total Amount
                </span>
                <span className="text-xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                  ₹{total}
                </span>
              </div>

              {discountSaved > 0 && (
                <p className="text-xs font-bold text-[#059669] dark:text-emerald-400 pt-1">
                  You will save ₹{discountSaved} on this order
                </p>
              )}

              <button
                type="button"
                onClick={handleCheckout}
                className="w-full mt-2 bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 font-extrabold py-3 px-5 rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <Zap className="w-4 h-4 fill-slate-950" />
                Place Order · ₹{total}
              </button>

              <div className="flex items-center gap-2 pt-2 text-[11px] text-slate-500 dark:text-slate-400">
                <ShieldCheck className="w-4 h-4 text-[#059669] dark:text-emerald-400 shrink-0" />
                <span>Safe &amp; verified checkout · Direct from Ready to Scale</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
