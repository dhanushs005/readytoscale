import { useState } from 'react';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  PackagePlus,
  Plus,
  Minus,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  ADMIN_DEMO_CREDS,
  ANALYTICS_SERIES,
  FAQS,
  FEATURES,
  METRICS,
  PAIN_POINTS,
  PRICING_PLANS,
  PROCESS_STEPS,
  SITE_LINKS,
  SOLUTION_PILLARS,
} from '../data/siteData';
import { useStore } from '../context/StoreContext';

/**
 * Clean, architectural SaaS Platform page preserving 100% of Ready To Scale's
 * marketing content, pricing, demo credentials, FAQ, analytics preview, and
 * interactive Admin -> Storefront live sync simulator.
 */
export function PlatformPage() {
  const { addSimulatedProduct, navigate, setDemoModalOpen } = useStore();
  const [name, setName] = useState('Eco Floor Cleaner');
  const [price, setPrice] = useState('499');
  const [stock, setStock] = useState('150');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [chartMetric, setChartMetric] = useState<'revenue' | 'orders'>('revenue');

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim() || 'New Product';
    addSimulatedProduct({
      name: trimmed,
      category: 'Home Care',
      price: Math.max(1, Number(price) || 499),
      stock: Math.max(1, Number(stock) || 150),
      image: '/images/product-dishwash.jpg',
    });
    toast.success(`"${trimmed}" published live!`, {
      description: 'Now visible at the top of the Shop catalog & Search results.',
    });
  };

  const copy = (value: string, label: string) => {
    navigator.clipboard?.writeText(value);
    toast.success(`${label} copied`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#111111] text-white">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
              Ready To Scale Commerce OS
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.035em]">
              Launch Your Online Store In Minutes.
            </h1>
            <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-neutral-300">
              One managed operating system uniting your branded storefront, admin control panel,
              inventory, payments, SEO, hosting, and live customer delivery tracking.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap">
              <button
                type="button"
                onClick={() => setDemoModalOpen(true)}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap bg-white px-6 py-3 text-sm font-semibold text-[#111111] hover:bg-neutral-200 cursor-pointer"
              >
                Access Live Demo
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:border-white cursor-pointer"
              >
                Inspect Storefront
              </button>
            </div>
          </div>

          <div className="overflow-hidden border border-white/12 bg-black">
            <img
              src="/images/commerce-showcase.jpg"
              alt="Ready To Scale tablet dashboard and mobile storefront"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <div className="border-b border-neutral-200 bg-[#f5f5f7]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-10">
          {METRICS.map((m) => (
            <div key={m.label}>
              <p className="font-display text-3xl font-bold text-[#111111] tabular-nums">{m.value}</p>
              <p className="mt-1 text-sm font-semibold text-[#111111]">{m.label}</p>
              <p className="text-xs text-neutral-500">{m.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Problem vs Solution */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#111111]">
          Growing Online Shouldn&apos;t Be Complicated
        </h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="border border-neutral-200 bg-[#f5f5f7] p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b91c1c]">
              The Old Way
            </p>
            <ul className="mt-5 space-y-4">
              {PAIN_POINTS.map((p) => (
                <li key={p.title} className="flex items-start gap-3">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]" />
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">{p.title}</p>
                    <p className="text-xs text-neutral-600 mt-0.5">{p.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#111111] bg-white p-7 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#047857]">
                One Managed Platform
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#111111]">
                Everything unified from day one
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                Your storefront, domain, products, customers, orders, analytics, payments, SEO, and
                hosting live inside one dependable system.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {SOLUTION_PILLARS.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 border border-neutral-200 bg-[#f5f5f7] px-3 py-1.5 text-xs font-medium text-[#111111]"
                  >
                    <Check className="h-3.5 w-3.5 text-[#047857]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Feature Grid */}
      <section className="border-t border-neutral-200 bg-[#f5f5f7]/60">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Complete Commerce Stack
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#111111]">
            Everything You Need In One Platform
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.id} className="border border-neutral-200 bg-white p-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-neutral-500">
                  {f.tag}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-[#111111]">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Admin -> Storefront Sync Simulator + Analytics Chart */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-2 items-start">
          {/* Simulator */}
          <div className="min-w-0 border border-neutral-200 bg-white p-5 sm:p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1d4ed8]">
              Interactive Sync Test
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#111111]">
              Publish a Product Directly to the Storefront
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Try adding a live item below — it instantly appears inside the Shop catalog and Search
              suggestions.
            </p>

            <form onSubmit={handlePublish} className="mt-6 space-y-4">
              <div>
                <label htmlFor="pl-name" className="block text-xs font-semibold text-neutral-700">
                  Product Name
                </label>
                <input
                  id="pl-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#111111]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pl-price" className="block text-xs font-semibold text-neutral-700">
                    Price (₹)
                  </label>
                  <input
                    id="pl-price"
                    type="number"
                    min={1}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="mt-1.5 w-full border border-neutral-300 px-3.5 py-2.5 font-mono text-sm outline-none focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label htmlFor="pl-stock" className="block text-xs font-semibold text-neutral-700">
                    Stock Units
                  </label>
                  <input
                    id="pl-stock"
                    type="number"
                    min={1}
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="mt-1.5 w-full border border-neutral-300 px-3.5 py-2.5 font-mono text-sm outline-none focus:border-[#111111]"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#111111] px-6 py-3 text-sm font-semibold text-white hover:bg-neutral-800 cursor-pointer"
                >
                  <PackagePlus className="h-4 w-4" />
                  Publish Live
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/shop')}
                  className="inline-flex items-center gap-1.5 border border-neutral-300 px-5 py-3 text-sm font-semibold text-[#111111] hover:border-[#111111] cursor-pointer"
                >
                  View in Shop
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>

            {/* Admin Demo Creds */}
            <div className="mt-7 border-t border-neutral-200 pt-5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold uppercase tracking-wider text-neutral-500">
                  Live Admin Credentials
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/admin')}
                    className="font-semibold text-[#111111] underline underline-offset-4 cursor-pointer"
                  >
                    Open Admin Console
                  </button>
                  <a
                    href={SITE_LINKS.adminPanelLive}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#1d4ed8] hover:underline break-all"
                  >
                    Original
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => copy(ADMIN_DEMO_CREDS.email, 'Username')}
                  className="inline-flex max-w-full items-center gap-1.5 break-all border border-neutral-200 bg-[#f5f5f7] px-3 py-2 text-left cursor-pointer"
                >
                  <span className="truncate">{ADMIN_DEMO_CREDS.email}</span>
                  <Copy className="h-3 w-3 shrink-0 text-neutral-500" />
                </button>
                <button
                  type="button"
                  onClick={() => copy(ADMIN_DEMO_CREDS.password, 'Password')}
                  className="inline-flex items-center gap-1.5 border border-neutral-200 bg-[#f5f5f7] px-3 py-2 cursor-pointer"
                >
                  {ADMIN_DEMO_CREDS.password} <Copy className="h-3 w-3 shrink-0 text-neutral-500" />
                </button>
              </div>
            </div>
          </div>

          {/* Analytics Preview */}
          <div className="min-w-0 border border-neutral-200 bg-[#f5f5f7] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                  Built-In Telemetry
                </p>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#111111]">
                  Weekly Store Performance
                </h2>
              </div>
              <div className="flex shrink-0 border border-neutral-300 bg-white text-xs">
                {(['revenue', 'orders'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setChartMetric(m)}
                    className={`min-h-[34px] px-3 py-1.5 font-semibold capitalize cursor-pointer ${
                      chartMetric === m ? 'bg-[#111111] text-white' : 'text-neutral-600'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 h-[240px] w-full bg-white border border-neutral-200 p-2 sm:p-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={ANALYTICS_SERIES} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="rtsLightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#111111" stopOpacity={0.18} />
                      <stop offset="95%" stopColor="#111111" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 11 }} />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#6b7280', fontSize: 10 }}
                    tickFormatter={(v) => (chartMetric === 'revenue' ? `₹${Math.round(v / 1000)}k` : `${v}`)}
                  />
                  <Tooltip
                    formatter={(val) => [
                      chartMetric === 'revenue'
                        ? `₹${Number(Array.isArray(val) ? val[0] : (val ?? 0)).toLocaleString('en-IN')}`
                        : `${Array.isArray(val) ? val[0] : (val ?? 0)} orders`,
                      chartMetric === 'revenue' ? 'Revenue' : 'Orders',
                    ]}
                  />
                  <Area type="monotone" dataKey={chartMetric} stroke="#111111" strokeWidth={2} fill="url(#rtsLightGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
              {PROCESS_STEPS.map((s) => (
                <div key={s.step} className="min-w-0 bg-white border border-neutral-200 p-3">
                  <span className="font-mono text-[10px] font-semibold text-neutral-500">{s.step}</span>
                  <p className="mt-1 text-[11.5px] font-semibold text-[#111111] leading-snug">{s.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="border-t border-neutral-200 bg-[#f5f5f7]">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Plans &amp; Pricing
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#111111]">
            Start Small. Scale Without Limits.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col justify-between p-6 ${
                  plan.highlighted
                    ? 'border-2 border-[#111111] bg-white shadow-sm'
                    : 'border border-neutral-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 min-h-[24px]">
                    <h3 className="font-display text-lg font-bold text-[#111111]">{plan.name}</h3>
                    {plan.badge && (
                      <span className="bg-[#111111] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 min-h-[36px] text-xs text-neutral-500">{plan.tagline}</p>
                  <div className="mt-5 border-y border-neutral-200 py-4 tabular-nums">
                    <span className="font-display text-3xl font-bold text-[#111111]">{plan.price}</span>
                    <span className="ml-2 text-xs text-neutral-500">{plan.cadence}</span>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-neutral-700">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#047857]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => (plan.isContact ? navigate('/contact') : setDemoModalOpen(true))}
                  className={`mt-7 w-full py-3 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                    plan.highlighted
                      ? 'bg-[#111111] text-white hover:bg-neutral-800'
                      : 'border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-24">
        <h2 className="font-display text-3xl font-bold text-[#111111] text-center">
          Frequently Asked Questions
        </h2>
        <div className="mt-10 divide-y divide-neutral-200 border-y border-neutral-200">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                >
                  <span className="font-display text-base font-semibold text-[#111111]">{item.q}</span>
                  {isOpen ? (
                    <Minus className="h-4 w-4 shrink-0 text-[#111111]" />
                  ) : (
                    <Plus className="h-4 w-4 shrink-0 text-neutral-500" />
                  )}
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm leading-relaxed text-neutral-600">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
export default PlatformPage;
