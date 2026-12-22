import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function AdminCustomers() {
  const { orders } = useStore();
  const [search, setSearch] = useState('');

  const customers = useMemo(() => {
    const map = new Map<
      string,
      { name: string; phone: string; city: string; orderCount: number; totalSpent: number; lastOrder: string }
    >();
    orders.forEach((order) => {
      const key = order.customerName.trim().toLowerCase();
      const prev = map.get(key);
      if (prev) {
        prev.orderCount += 1;
        prev.totalSpent += order.total;
      } else {
        map.set(key, {
          name: order.customerName,
          phone: order.shippingAddress?.phone || '—',
          city: order.shippingAddress?.city || 'India',
          orderCount: 1,
          totalSpent: order.total,
          lastOrder: order.createdAt,
        });
      }
    });
    const list = Array.from(map.values());
    const q = search.trim().toLowerCase();
    return q ? list.filter((c) => c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q)) : list;
  }, [orders, search]);

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
          Directory · Derived from live orders
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
          Customers ({customers.length})
        </h1>
      </div>

      <div className="border border-neutral-200 bg-white p-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <label htmlFor="admin-cust-search" className="sr-only">
            Search customers
          </label>
          <input
            id="admin-cust-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or city…"
            className="w-full border border-neutral-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-[#111111]"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {customers.map((c) => (
          <div key={c.name} className="border border-neutral-200 bg-white p-5 space-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111111] font-display text-xs font-bold text-white shrink-0">
                {c.name
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold text-[#111111]">{c.name}</p>
                <p className="text-xs text-neutral-500">
                  {c.city} · {c.phone}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 border-t border-neutral-100 pt-3 text-xs tabular-nums">
              <div>
                <span className="text-neutral-500">Orders</span>
                <p className="font-mono text-sm font-bold text-[#111111]">{c.orderCount}</p>
              </div>
              <div>
                <span className="text-neutral-500">Total Spent</span>
                <p className="font-mono text-sm font-bold text-[#111111]">
                  ₹{c.totalSpent.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
            <p className="text-[11px] text-neutral-400">Last order: {c.lastOrder}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
