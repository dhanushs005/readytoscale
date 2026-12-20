import { useState, useEffect } from 'react';
import { ShieldCheck, MapPin, Star, FileText, X, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS, GALLERY_ITEMS, REVIEWS } from '../data/storeData';
import { GalleryIllustration } from './BrandMark';

export default function AboutPage() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e) => e.key === 'Escape' && setSelectedCert(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCert]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-12">
      {/* Header Banner */}
      <section className="rounded-2xl bg-gradient-to-r from-[#0F292E] via-[#153940] to-[#0E4A3E] text-white border border-slate-700/50 p-8 sm:p-12">
        <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 mb-2">
          About Ready to Scale
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
          Transparent, plant-based home essentials built to grow with your household.
        </h1>
        <p className="text-slate-200 max-w-2xl text-base sm:text-lg leading-relaxed">
          From small-batch natural dish care in Bengaluru to a streamlined online marketplace, our focus is simple: honest ingredients, fair everyday pricing, and full regulatory transparency.
        </p>
      </section>

      {/* Our Story Split Section */}
      <section className="bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-[#F1F4F2] dark:bg-[#1A2A2F]">
          <GalleryIllustration variant="formulation" />
        </div>
        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#059669] dark:text-emerald-400 mb-2">
            Our Story
          </span>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
            Clean kitchens without harsh synthetic trade-offs
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            Ready to Scale started with a practical goal: making eco-conscious, biodegradable dishwashing liquid accessible at everyday Indian household prices—starting at just ₹50 for a 250g pack.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
            Every batch prioritizes plant-derived surfactants and cold-pressed citrus notes so cookware comes out grease-free while hands stay comfortable.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Inside Our Process
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            A closer look at our formulation standards and pack formats.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_ITEMS.map((item) => (
            <article
              key={item.id}
              className="bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden"
            >
              <div className="aspect-[16/11] bg-[#F1F4F2] dark:bg-[#1A2A2F]">
                <GalleryIllustration variant={item.variant} />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-base text-slate-900 dark:text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Certifications & Licenses */}
      <section>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Certifications &amp; Licenses
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Active business and food-safety registrations verified for customer trust.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800"
            >
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#059669] dark:text-emerald-400 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                    {cert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {cert.authority}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#059669] dark:text-emerald-400 mt-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {cert.reference}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-[#059669] dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors shrink-0"
              >
                <FileText className="w-4 h-4" />
                View Summary
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Location */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#F59E0B]" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Location
            </h2>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Vijayanagara, Bengaluru, Karnataka 560023
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
          <iframe
            title="Ready to Scale Business Location in Bengaluru"
            src="https://www.google.com/maps?q=12.972073,77.5515566&z=16&hl=en&output=embed"
            className="w-full h-[340px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* Customer Reviews */}
      <section>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
          Customer Reviews
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-3.5">
                <div className="w-10 h-10 rounded-full bg-[#0F292E] text-emerald-300 flex items-center justify-center font-bold text-sm">
                  {review.name[0]}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {review.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#059669] text-white text-[10px] font-bold">
                      {review.rating}.0
                      <Star className="w-2.5 h-2.5 fill-white" />
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {review.city}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {review.comment}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Safe Certificate Summary Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <div
            className="bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Close verification summary"
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4 pr-8">
              <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#059669] dark:text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3
                  id="cert-modal-title"
                  className="font-bold text-lg text-slate-900 dark:text-white"
                >
                  {selectedCert.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedCert.authority}
                </p>
              </div>
            </div>

            <div className="space-y-3 rounded-xl bg-slate-50 dark:bg-[#0C1214] border border-slate-200 dark:border-slate-800 p-4 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400">Status</span>
                <span className="font-semibold text-[#059669] dark:text-emerald-400">
                  {selectedCert.reference}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400">Registered Area</span>
                <span className="font-medium text-slate-900 dark:text-white text-right">
                  {selectedCert.location}
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedCert.summary}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
