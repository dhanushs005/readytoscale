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
  AlertTriangle,
  ArrowRight,
  IndianRupee,
  Package,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { ANALYTICS_SERIES } from '../../data/siteData';
import { useStore } from '../../context/StoreContext';
import type { OrderStatus } from '../../types';

const STATUS_BADGE: Record<OrderStatus, string> = {
  'Order Placed': 'bg-amber-50 text-amber-800 border-amber-200',
  'Payment Confirmed': 'bg-blue-50 text-blue-800 border-blue-200',
  Packed: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  'Out for Delivery': 'bg-neutral-100 text-[#111111] border-neutral-300',
  Delivered: 'bg-emerald-50 text-[#047857] border-emerald-200',
};

interface AdminOverviewProps {
  onGoTab: (tab: 'overview' | 'products' | 'orders' | 'customers' | 'content') => void;
  onAddProduct: () => void;
}

export function AdminOverview({ onGoTab, onAddProduct }: AdminOverviewProps) {
  const { products, orders, storeReviews } = useStore();
  const [chartMetric, setChartMetric] = useState<'revenue' | 'orders'>('revenue');

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter((o) => o.deliveryStatus === 'Order Placed').length;
  const activeProducts = products.filter((p) => p.enabled !== false).length;
  const lowStock = products.filter((p) => p.stock < 15);
  const avgRating =
    storeReviews.length > 0
      ? (storeReviews.reduce((s, r) => s + r.rating, 0) / storeReviews.length).toFixed(1)
      : '5.0';

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Dashboard
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
            Store Overview
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onGoTab('orders')}
            className="min-h-[40px] border border-neutral-300 bg-white px-4 text-xs font-semibold text-[#111111] hover:border-[#111111] cursor-pointer"
          >
            View Orders ({orders.length})
          </button>
          <button
            type="button"
            onClick={onAddProduct}
            className="min-h-[40px] bg-[#111111] px-4 text-xs font-semibold text-white hover:bg-neutral-800 cursor-pointer"
          >
            + Add Product
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {[
          {
            label: 'Total Order Value',
            value: `₹${totalRevenue.toLocaleString('en-IN')}`,
            sub: `${orders.length} active & completed`,
            icon: IndianRupee,
          },
          {
            label: 'Orders Pending',
            value: String(pendingOrders),
            sub: pendingOrders > 0 ? 'Awaiting payment approval' : 'All orders verified',
            icon: ShoppingBag,
          },
          {
            label: 'Active Products',
            value: `${activeProducts} / ${products.length}`,
            sub: `${lowStock.length} low stock SKU${lowStock.length === 1 ? '' : 's'}`,
            icon: Package,
          },
          {
            label: 'Storefront Rating',
            value: `${avgRating} ★`,
            sub: `${storeReviews.length} featured reviews`,
            icon: Star,
          },
        ].map(({ label, value, sub, icon: Icon }) => (
          <div key={label} className="min-w-0 border border-neutral-200 bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-xs font-medium text-neutral-500">{label}</span>
              <Icon className="h-4 w-4 shrink-0 text-neutral-400" />
            </div>
            <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#111111] tabular-nums">
              {value}
            </p>
            <p className="mt-1 truncate text-xs text-neutral-500">{sub}</p>
          </div>
        ))}
      </div>

      {/* Chart + Low Stock */}
      <div className="grid gap-6 xl:grid-cols-[1.55fr_1fr]">
        <div className="min-w-0 border border-neutral-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-[#111111]">
                Weekly Performance
              </h2>
              <p className="text-xs text-neutral-500">Demo telemetry across the last 7 days</p>
            </div>
            <div className="flex border border-neutral-300 text-xs">
              {(['revenue', 'orders'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setChartMetric(m)}
                  className={`min-h-[34px] px-3 py-1 font-semibold capitalize cursor-pointer ${
                    chartMetric === m ? 'bg-[#111111] text-white' : 'bg-white text-neutral-600'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_SERIES} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="adminAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#111111" stopOpacity={0.14} />
                    <stop offset="95%" stopColor="#111111" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tickMargin={8} tick={{ fill: '#6b7280', fontSize: 11 }} />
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
                <Area
                  type="monotone"
                  dataKey={chartMetric}
                  stroke="#111111"
                  strokeWidth={2}
                  fill="url(#adminAreaGrad)"
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Low Stock Alert Card */}
        <div className="min-w-0 border border-neutral-200 bg-white p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#111111]">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              Inventory Watch
            </h2>
            <button
              type="button"
              onClick={() => onGoTab('products')}
              className="text-xs font-semibold text-[#1d4ed8] hover:underline cursor-pointer"
            >
              Manage
            </button>
          </div>

          <div className="mt-4 flex-1 space-y-3">
            {lowStock.length === 0 ? (
              <p className="text-sm text-neutral-500 py-8 text-center">
                All SKUs are well stocked (15+ units).
              </p>
            ) : (
              lowStock.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 border border-neutral-200 bg-[#f5f5f7]/60 p-3"
                >
                  <img src={item.image} alt={item.name} className="h-12 w-12 object-cover shrink-0 bg-white" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#111111]">{item.name}</p>
                    <p className="text-xs text-neutral-500">{item.category}</p>
                  </div>
                  <span className="shrink-0 bg-[#b91c1c]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#b91c1c]">
                    {item.stock} left
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="border border-neutral-200 bg-white">
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <h2 className="font-display text-base font-bold text-[#111111]">Recent Orders</h2>
          <button
            type="button"
            onClick={() => onGoTab('orders')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] hover:underline cursor-pointer"
          >
            All Orders <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="divide-y divide-neutral-100">
          {orders.slice(0, 5).map((order) => (
            <div
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm"
            >
              <div className="min-w-0">
                <p className="font-mono text-xs font-bold text-[#111111]">#{order.id}</p>
                <p className="truncate text-xs text-neutral-500">
                  {order.customerName} · {order.items.reduce((s, i) => s + i.quantity, 0)} item(s) ·{' '}
                  {order.createdAt}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${STATUS_BADGE[order.deliveryStatus]}`}
                >
                  {order.deliveryStatus}
                </span>
                <span className="font-mono text-sm font-bold text-[#111111] tabular-nums">
                  ₹{order.total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
