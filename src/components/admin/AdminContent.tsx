import { useState } from 'react';
import { Pencil, Star, Trash2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { StoreReview } from '../../types';

/**
 * Replaces the live admin's buggy About Us + Reviews tab:
 * - Zero native alert() calls (uses Sonner toasts)
 * - Confirmed gallery image deletion (no accidental 1-click delete)
 * - Interactive 1–5 star rating picker (fixes hardcoded 5!)
 * - Full Edit & Delete support on reviews (fixes undeletable "TEST" review!)
 * - Syncs live to #/about and #/ Customer Reviews!
 */
export function AdminContent() {
  const {
    aboutContent,
    updateAboutContent,
    storeReviews,
    addStoreReview,
    updateStoreReview,
    deleteStoreReview,
  } = useStore();

  const [companyTitle, setCompanyTitle] = useState(aboutContent.companyTitle);
  const [tagline, setTagline] = useState(aboutContent.tagline);
  const [body, setBody] = useState(aboutContent.body);
  const [heroImage, setHeroImage] = useState(aboutContent.heroImage);
  const [gallery, setGallery] = useState<string[]>(aboutContent.gallery);
  const [pendingDeleteGalleryIdx, setPendingDeleteGalleryIdx] = useState<number | null>(null);

  // Review editor state
  const [editingReview, setEditingReview] = useState<StoreReview | null>(null);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('Verified Buyer');
  const [quote, setQuote] = useState('');
  const [rating, setRating] = useState(5);

  const handleAboutSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateAboutContent({
      companyTitle: companyTitle.trim() || 'Ready To Scale',
      tagline: tagline.trim(),
      body: body.trim(),
      heroImage,
      gallery,
    });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !quote.trim()) return;
    if (editingReview) {
      updateStoreReview({
        ...editingReview,
        author: author.trim(),
        role: role.trim() || 'Verified Buyer',
        quote: quote.trim(),
        rating,
      });
      setEditingReview(null);
    } else {
      addStoreReview({
        author: author.trim(),
        role: role.trim() || 'Verified Buyer',
        quote: quote.trim(),
        rating,
      });
    }
    setAuthor('');
    setRole('Verified Buyer');
    setQuote('');
    setRating(5);
  };

  const startEditReview = (r: StoreReview) => {
    setEditingReview(r);
    setAuthor(r.author);
    setRole(r.role);
    setQuote(r.quote);
    setRating(r.rating);
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
          Storefront CMS · Live synced
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
          Content &amp; Reviews
        </h1>
      </div>

      {/* About Us Management */}
      <form onSubmit={handleAboutSave} className="border border-neutral-200 bg-white p-5 sm:p-7 space-y-5">
        <div className="border-b border-neutral-200 pb-4">
          <h2 className="font-display text-lg font-bold text-[#111111]">About Us Page</h2>
          <p className="text-xs text-neutral-500">Changes reflect immediately on #/about</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ab-title" className="block text-xs font-semibold text-neutral-700">
              Company Title
            </label>
            <input
              id="ab-title"
              type="text"
              value={companyTitle}
              onChange={(e) => setCompanyTitle(e.target.value)}
              className="mt-1.5 w-full border border-neutral-300 px-3 py-2.5 text-sm outline-none focus:border-[#111111]"
            />
          </div>
          <div>
            <label htmlFor="ab-tag" className="block text-xs font-semibold text-neutral-700">
              Headline Tagline
            </label>
            <input
              id="ab-tag"
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="mt-1.5 w-full border border-neutral-300 px-3 py-2.5 text-sm outline-none focus:border-[#111111]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="ab-body" className="block text-xs font-semibold text-neutral-700">
            About Us Copy
          </label>
          <textarea
            id="ab-body"
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="mt-1.5 w-full border border-neutral-300 px-3 py-2.5 text-sm outline-none focus:border-[#111111]"
          />
        </div>

        {/* Hero banner preview & switcher */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-neutral-700">Hero Image</span>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <img src={heroImage} alt="About banner preview" className="h-24 w-40 object-cover border border-neutral-200 bg-[#f5f5f7]" />
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Studio Essentials', url: '/images/collection-essentials.jpg' },
                { label: 'Lifestyle Hero', url: '/images/hero-lifestyle.jpg' },
                { label: 'Commerce OS', url: '/images/commerce-showcase.jpg' },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setHeroImage(opt.url)}
                  className={`border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                    heroImage === opt.url
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-neutral-300 bg-white text-neutral-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery with confirmed delete */}
        <div>
          <span className="block text-xs font-semibold text-neutral-700 mb-2">
            Gallery Images ({gallery.length})
          </span>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {gallery.map((imgUrl, idx) => (
              <div key={`${imgUrl}-${idx}`} className="relative border border-neutral-200 bg-[#f5f5f7]">
                <img src={imgUrl} alt={`Gallery ${idx + 1}`} className="h-28 w-full object-cover" />
                {pendingDeleteGalleryIdx === idx ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/75 p-2 text-center">
                    <span className="text-[11px] font-semibold text-white">Remove image?</span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setGallery((prev) => prev.filter((_, i) => i !== idx));
                          setPendingDeleteGalleryIdx(null);
                        }}
                        className="bg-[#b91c1c] px-2.5 py-1 text-[10.5px] font-semibold text-white cursor-pointer"
                      >
                        Remove
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDeleteGalleryIdx(null)}
                        className="bg-white px-2.5 py-1 text-[10.5px] font-semibold text-[#111111] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    aria-label={`Remove gallery image ${idx + 1}`}
                    onClick={() => setPendingDeleteGalleryIdx(idx)}
                    className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center bg-white/95 text-[#b91c1c] shadow-sm hover:bg-[#b91c1c] hover:text-white cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="min-h-[42px] bg-[#111111] px-6 text-xs font-semibold uppercase tracking-wider text-white hover:bg-neutral-800 cursor-pointer"
        >
          Save About Us Information
        </button>
      </form>

      {/* Reviews Management */}
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="border border-neutral-200 bg-white p-5 sm:p-7 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#111111]">
            Featured Customer Reviews ({storeReviews.length})
          </h2>
          <div className="divide-y divide-neutral-200">
            {storeReviews.map((r) => (
              <article key={r.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5 text-[#111111]" aria-label={`${r.rating} stars`}>
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#111111] text-[#111111]" />
                      ))}
                    </div>
                    <span className="text-sm font-bold text-[#111111]">{r.author}</span>
                    <span className="text-xs text-neutral-500">· {r.role}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Edit review by ${r.author}`}
                      onClick={() => startEditReview(r)}
                      className="inline-flex h-8 w-8 items-center justify-center border border-neutral-300 text-neutral-700 hover:border-[#111111] hover:text-[#111111] cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete review by ${r.author}`}
                      onClick={() => deleteStoreReview(r.id)}
                      className="inline-flex h-8 w-8 items-center justify-center border border-[#b91c1c]/35 text-[#b91c1c] hover:bg-[#b91c1c] hover:text-white cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed">&ldquo;{r.quote}&rdquo;</p>
              </article>
            ))}
          </div>
        </div>

        {/* Add / Edit Review Form WITH interactive 1-5 star selector */}
        <form onSubmit={handleReviewSubmit} className="border border-neutral-200 bg-white p-5 sm:p-6 space-y-4 self-start">
          <h3 className="font-display text-base font-bold text-[#111111]">
            {editingReview ? 'Edit Review' : 'Add Review'}
          </h3>
          <div>
            <span className="block text-xs font-semibold text-neutral-700 mb-1.5">Rating</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-label={`Rate ${s} star${s === 1 ? '' : 's'}`}
                  aria-pressed={s <= rating}
                  onClick={() => setRating(s)}
                  className="p-1 cursor-pointer"
                >
                  <Star
                    className={`h-5 w-5 ${
                      s <= rating ? 'fill-[#111111] text-[#111111]' : 'text-neutral-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="rv-author" className="block text-xs font-semibold text-neutral-700">
              Reviewer Name
            </label>
            <input
              id="rv-author"
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Priya Subramanian"
              className="mt-1 w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#111111]"
            />
          </div>
          <div>
            <label htmlFor="rv-role" className="block text-xs font-semibold text-neutral-700">
              Role / Brand
            </label>
            <input
              id="rv-role"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Verified Buyer"
              className="mt-1 w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#111111]"
            />
          </div>
          <div>
            <label htmlFor="rv-quote" className="block text-xs font-semibold text-neutral-700">
              Review Description
            </label>
            <textarea
              id="rv-quote"
              rows={3}
              required
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              className="mt-1 w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#111111]"
            />
          </div>
          <div className="flex gap-2">
            {editingReview && (
              <button
                type="button"
                onClick={() => {
                  setEditingReview(null);
                  setAuthor('');
                  setRole('Verified Buyer');
                  setQuote('');
                  setRating(5);
                }}
                className="min-h-[40px] border border-neutral-300 px-4 text-xs font-semibold text-[#111111] cursor-pointer"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="min-h-[40px] flex-1 bg-[#111111] px-4 text-xs font-semibold uppercase tracking-wider text-white hover:bg-neutral-800 cursor-pointer"
            >
              {editingReview ? 'Save Review' : 'Add Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
