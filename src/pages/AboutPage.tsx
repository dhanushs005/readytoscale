import { Award, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import { useStore } from '../context/StoreContext';

export function AboutPage() {
  const { navigate, aboutContent } = useStore();

  return (
    <div>
      <section className="bg-[#f3f2ee]">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-10 items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-600">
              {aboutContent.companyTitle} · Our Story
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold leading-tight tracking-[-0.03em] text-[#111111]">
              {aboutContent.tagline}
            </h1>
            <p className="mt-4 text-[15.5px] leading-relaxed text-neutral-700">
              {aboutContent.body}
            </p>
          </div>
          <div className="aspect-[16/10] overflow-hidden bg-neutral-200">
            <img
              src={aboutContent.heroImage}
              alt={`${aboutContent.companyTitle} collection`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Leaf,
              title: 'Responsible Formulations',
              desc: 'Plant-derived ingredients, recycled knit uppers, and reusable steel built to replace disposables.',
            },
            {
              icon: Truck,
              title: 'Real-Time Fulfillment',
              desc: 'Every parcel syncs from dispatch desk to buyer order tracker with zero guesswork.',
            },
            {
              icon: ShieldCheck,
              title: 'Built For Reliability',
              desc: 'Managed hosting, SSL security, and clean checkout flows running at 99.9% uptime.',
            },
            {
              icon: Award,
              title: 'Crafted in India',
              desc: `${CONTACT_INFO.company} partners with growing local and D2C brands nationwide.`,
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="border border-neutral-200 bg-white p-6">
              <Icon className="h-5 w-5 text-[#111111]" />
              <h2 className="mt-4 font-display text-base font-bold text-[#111111]">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border border-neutral-200 bg-[#f5f5f7] p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-xl font-bold text-[#111111]">Explore our full catalog</p>
            <p className="mt-1 text-sm text-neutral-600">{CONTACT_INFO.address}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="bg-[#111111] px-7 py-3 text-sm font-semibold text-white shrink-0 cursor-pointer"
          >
            Shop Now
          </button>
        </div>
      </section>
    </div>
  );
}
export default AboutPage;
