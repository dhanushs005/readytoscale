import { useEffect, useState } from 'react';
import {
  Check,
  ChevronRight,
  Heart,
  Leaf,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/layout/ProductCard';

export function ProductDetailPage({ productId }: { productId: string }) {
  const {
    products,
    navigate,
    addToCart,
    isWishlisted,
    toggleWishlist,
    trackRecentlyViewed,
    addProductReview,
    user,
  } = useStore();

  const product = products.find((p) => p.id === productId);
  const [variantIdx, setVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'shipping'>('details');
  const [pincode, setPincode] = useState('560045');
  const [deliveryMsg, setDeliveryMsg] = useState<string | null>(null);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number } | null>(null);

  // Review form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    setVariantIdx(0);
    setQty(1);
    setDeliveryMsg(null);
    if (product) trackRecentlyViewed(product.id);
  }, [product?.id, trackRecentlyViewed]);

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-[#111111]">Product not found</h1>
        <p className="mt-2 text-sm text-neutral-600">
          This item may have been moved or removed from the catalog.
        </p>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="mt-6 bg-[#111111] px-6 py-3 text-sm font-semibold text-white cursor-pointer"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const variant = product.variants[variantIdx] ?? product.variants[0];
  const discount = variant.compareAt
    ? Math.round(((variant.compareAt - variant.price) / variant.compareAt) * 100)
    : 0;
  const wishlisted = isWishlisted(product.id);
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      toast.error('Enter a valid 6-digit Indian pincode.');
      return;
    }
    setDeliveryMsg(`Express delivery available to ${pincode.trim()} · Arrives in 2–3 business days.`);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) {
      toast.error('Please add a title and short comment for your review.');
      return;
    }
    addProductReview(product.id, {
      author: user?.name || 'Verified Shopper',
      rating: reviewRating,
      title: reviewTitle.trim(),
      comment: reviewComment.trim(),
      variantLabel: variant.label,
    });
    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-500">
        <button type="button" onClick={() => navigate('/')} className="hover:text-[#111111] cursor-pointer">
          Home
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <button
          type="button"
          onClick={() => navigate(`/shop?category=${encodeURIComponent(product.category)}`)}
          className="hover:text-[#111111] cursor-pointer"
        >
          {product.category}
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-[#111111]">{product.name}</span>
      </nav>

      {/* Main Product Grid — 2-col already on tablet (768px) so image never dwarfs buying module! */}
      <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        {/* Left: Sticky Gallery with Interactive Hover Zoom */}
        <div className="md:sticky md:top-24 md:self-start space-y-3">
          <div
            className="relative aspect-square overflow-hidden bg-[#f5f5f7] cursor-crosshair"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setZoomOrigin({
                x: ((e.clientX - rect.left) / rect.width) * 100,
                y: ((e.clientY - rect.top) / rect.height) * 100,
              });
            }}
            onMouseLeave={() => setZoomOrigin(null)}
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-200 ease-out"
              style={
                zoomOrigin
                  ? {
                      transform: 'scale(1.65)',
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    }
                  : undefined
              }
            />
            {product.badge && (
              <span className="pointer-events-none absolute top-4 left-4 bg-white/95 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#111111]">
                {product.badge}
              </span>
            )}
          </div>
          <p className="text-[11px] text-neutral-500 text-center hidden lg:block">
            Hover over image to inspect detail
          </p>
        </div>

        {/* Right: Buying Module */}
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            {product.brand} · {product.category}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111111]">
            {product.name}
          </h1>
          <p className="mt-1.5 text-[15px] text-neutral-600">{product.tagline}</p>

          {/* Rating */}
          <div className="mt-4 flex items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1 font-semibold text-[#111111]">
              <Star className="h-4 w-4 fill-[#111111]" />
              {product.rating.toFixed(1)}
            </span>
            <button
              type="button"
              onClick={() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-neutral-600 underline underline-offset-4 hover:text-[#111111] cursor-pointer"
            >
              {product.reviews} verified reviews
            </button>
            {variant.sku && (
              <span className="font-mono text-xs text-neutral-400">SKU: {variant.sku}</span>
            )}
          </div>

          {/* Price */}
          <div className="mt-6 flex flex-wrap items-baseline gap-3 border-y border-neutral-200 py-5 tabular-nums">
            <span className="font-display text-3xl font-bold text-[#111111]">
              ₹{variant.price.toLocaleString('en-IN')}
            </span>
            {variant.compareAt && (
              <span className="text-base text-neutral-400 line-through">
                ₹{variant.compareAt.toLocaleString('en-IN')}
              </span>
            )}
            {discount > 0 && (
              <span className="bg-[#b91c1c]/10 px-2 py-0.5 text-xs font-semibold text-[#b91c1c]">
                Save {discount}%
              </span>
            )}
            <span className="ml-auto text-xs text-neutral-500">Inclusive of all taxes</span>
          </div>

          {/* Variants */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-700">
                Select Option: <span className="text-[#111111]">{variant.label}</span>
              </span>
              {product.fitNote && (
                <span className="text-xs text-neutral-500">{product.fitNote}</span>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.variants.map((v, idx) => (
                <button
                  key={v.label}
                  type="button"
                  onClick={() => setVariantIdx(idx)}
                  className={`min-w-[84px] border px-4 py-2.5 text-xs font-semibold transition cursor-pointer ${
                    idx === variantIdx
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-neutral-300 bg-white text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stock & Eco notes */}
          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs">
            <span
              className={`inline-flex items-center gap-1.5 font-semibold ${
                product.stock < 15 ? 'text-[#b91c1c]' : 'text-[#047857]'
              }`}
            >
              <Check className="h-3.5 w-3.5" />
              {product.stock < 15
                ? `Low stock — only ${product.stock} left`
                : `In stock (${product.stock} available)`}
            </span>
            {product.ecoNote && (
              <span className="inline-flex items-center gap-1.5 text-neutral-600">
                <Leaf className="h-3.5 w-3.5 text-[#047857]" />
                {product.ecoNote}
              </span>
            )}
          </div>

          {/* Qty + Actions */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="inline-flex h-12 items-center justify-between border border-neutral-300 sm:w-28 lg:w-32 shrink-0">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-full w-9 lg:w-10 items-center justify-center text-[#111111] hover:bg-neutral-100 cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="font-semibold text-sm tabular-nums">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => Math.min(20, q + 1))}
                className="flex h-full w-9 lg:w-10 items-center justify-center text-[#111111] hover:bg-neutral-100 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product.id, variantIdx, qty, true)}
              className="flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap bg-[#111111] px-4 lg:px-6 text-sm font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" />
              <span>Add to Bag</span>
              <span className="hidden xl:inline">· ₹{(variant.price * qty).toLocaleString('en-IN')}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className="flex h-12 w-full sm:w-12 items-center justify-center border border-neutral-300 text-[#111111] transition hover:border-[#111111] cursor-pointer shrink-0"
            >
              <Heart className={`h-4.5 w-4.5 ${wishlisted ? 'fill-[#111111]' : ''}`} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              addToCart(product.id, variantIdx, qty, false);
              navigate('/checkout');
            }}
            className="mt-3 w-full border border-[#111111] py-3 text-sm font-semibold text-[#111111] transition hover:bg-[#111111] hover:text-white cursor-pointer"
          >
            Buy Now
          </button>

          {/* Myntra-style Pincode Delivery Estimator */}
          <form onSubmit={checkPincode} className="mt-7 border border-neutral-200 bg-[#f5f5f7]/60 p-4">
            <label
              htmlFor="pdp-pincode"
              className="flex items-center gap-1.5 text-xs font-semibold text-[#111111]"
            >
              <MapPin className="h-3.5 w-3.5" />
              Check Delivery Availability
            </label>
            <div className="mt-2.5 flex gap-2">
              <input
                id="pdp-pincode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter 6-digit pincode"
                className="flex-1 border border-neutral-300 bg-white px-3 py-2 font-mono text-xs text-[#111111] outline-none focus:border-[#111111]"
              />
              <button
                type="submit"
                className="bg-[#111111] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Check
              </button>
            </div>
            {deliveryMsg && (
              <p className="mt-2 text-xs font-medium text-[#047857]">{deliveryMsg}</p>
            )}
          </form>

          {/* Mini Trust Badges */}
          <div className="mt-6 grid grid-cols-3 gap-3 text-center text-[11.5px] text-neutral-600">
            <div className="border border-neutral-200 py-3 px-2">
              <Truck className="mx-auto h-4 w-4 text-[#111111]" />
              <p className="mt-1.5 font-medium">Free over ₹499</p>
            </div>
            <div className="border border-neutral-200 py-3 px-2">
              <RotateCcw className="mx-auto h-4 w-4 text-[#111111]" />
              <p className="mt-1.5 font-medium">30-day returns</p>
            </div>
            <div className="border border-neutral-200 py-3 px-2">
              <ShieldCheck className="mx-auto h-4 w-4 text-[#111111]" />
              <p className="mt-1.5 font-medium">Secure checkout</p>
            </div>
          </div>

          {/* Info Tabs */}
          <div className="mt-8 border-t border-neutral-200">
            <div className="no-scrollbar flex overflow-x-auto border-b border-neutral-200">
              {[
                { id: 'details' as const, label: 'Description' },
                { id: 'specs' as const, label: 'Specifications' },
                { id: 'shipping' as const, label: 'Shipping & Returns' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap shrink-0 border-b-2 px-3 sm:px-4 py-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.07em] transition cursor-pointer ${
                    activeTab === tab.id
                      ? 'border-[#111111] text-[#111111]'
                      : 'border-transparent text-neutral-500 hover:text-[#111111]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="py-5 text-sm leading-relaxed text-neutral-700">
              {activeTab === 'details' && (
                <div className="space-y-4">
                  <p>{product.description}</p>
                  <ul className="space-y-2">
                    {product.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'specs' && (
                <dl className="divide-y divide-neutral-200">
                  {product.specs.map((row) => (
                    <div key={row.label} className="grid grid-cols-1 gap-0.5 py-2.5 text-sm sm:grid-cols-2 sm:gap-4">
                      <dt className="font-medium text-neutral-500">{row.label}</dt>
                      <dd className="text-[#111111]">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {activeTab === 'shipping' && (
                <div className="space-y-2.5">
                  <p>
                    Orders placed before 2:00 PM IST dispatch the same business day from our
                    Bengaluru fulfillment center.
                  </p>
                  <p>
                    Standard delivery takes 2–4 business days across India. Free express delivery
                    applies automatically on orders of ₹499 and above.
                  </p>
                  <p>
                    Unopened or unworn products qualify for easy 30-day returns or variant
                    exchanges directly from your Account dashboard.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews + Write Review */}
      <section id="reviews" className="mt-20 scroll-mt-20 border-t border-neutral-200 pt-14">
        <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#111111]">
              Customer Reviews ({product.reviews})
            </h2>
            <div className="mt-6 space-y-5">
              {product.customerReviews.length === 0 ? (
                <p className="text-sm text-neutral-500">
                  No written reviews yet. Be the first to share your experience.
                </p>
              ) : (
                product.customerReviews.map((rev) => (
                  <article key={rev.id} className="border-b border-neutral-200 pb-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="flex gap-0.5 text-[#111111]">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-[#111111]" />
                          ))}
                        </div>
                        <span className="text-sm font-semibold text-[#111111]">{rev.title}</span>
                      </div>
                      <span className="text-xs text-neutral-500">{rev.date}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-700">{rev.comment}</p>
                    <p className="mt-2 text-xs text-neutral-500">
                      {rev.author}
                      {rev.verified && <span className="ml-2 text-[#047857] font-medium">✓ Verified Buyer</span>}
                      {rev.variantLabel && <span className="ml-2">· {rev.variantLabel}</span>}
                    </p>
                  </article>
                ))
              )}
            </div>
          </div>

          {/* Write a review */}
          <form onSubmit={handleReviewSubmit} className="border border-neutral-200 bg-[#f5f5f7] p-6 space-y-4 self-start">
            <h3 className="font-display text-base font-bold text-[#111111]">Write a Review</h3>
            <div>
              <span className="block text-xs font-medium text-neutral-600 mb-1.5">Rating</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    aria-label={`Rate ${star} stars`}
                    onClick={() => setReviewRating(star)}
                    className="cursor-pointer"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        star <= reviewRating ? 'fill-[#111111] text-[#111111]' : 'text-neutral-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="rev-title" className="block text-xs font-medium text-neutral-600">
                Headline
              </label>
              <input
                id="rev-title"
                type="text"
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                placeholder="Great everyday quality"
                className="mt-1 w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-[#111111] outline-none focus:border-[#111111]"
              />
            </div>
            <div>
              <label htmlFor="rev-comment" className="block text-xs font-medium text-neutral-600">
                Review
              </label>
              <textarea
                id="rev-comment"
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share what you liked or how you use it…"
                className="mt-1 w-full resize-none border border-neutral-300 bg-white px-3 py-2 text-sm text-[#111111] outline-none focus:border-[#111111]"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#111111] py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-neutral-800 cursor-pointer"
            >
              Submit Review
            </button>
          </form>
        </div>
      </section>

      {/* Related Products */}
      <section className="mt-20 border-t border-neutral-200 pt-14">
        <h2 className="font-display text-2xl font-bold text-[#111111]">You Might Also Like</h2>
        <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
export default ProductDetailPage;
