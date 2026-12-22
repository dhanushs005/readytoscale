import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  MapPin,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { ORDER_FLOW_STAGES } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import type { DemoOrder, OrderStatus } from '../../types';

const STATUS_STYLE: Record<OrderStatus, string> = {
  'Order Placed': 'border-amber-200 bg-amber-50 text-amber-800',
  'Payment Confirmed': 'border-blue-200 bg-blue-50 text-blue-800',
  Packed: 'border-indigo-200 bg-indigo-50 text-indigo-800',
  'Out for Delivery': 'border-neutral-300 bg-neutral-100 text-[#111111]',
  Delivered: 'border-emerald-200 bg-emerald-50 text-[#047857]',
};

/**
 * Replaces the live admin's manual "Show Orders" trap & "out for_delivery" bug!
 * Auto-loads ALL orders immediately with search, status pills, detail drawer,
 * payment approval, reversible status dropdown, and print view.
 */
export function AdminOrders() {
  const { orders, setOrderStatus, approveOrderPayment } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const selectedOrder: DemoOrder | null =
    orders.find((o) => o.id === selectedOrderId) ?? null;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      const sOk = statusFilter === 'All' || o.deliveryStatus === statusFilter;
      const qOk =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.items.some((i) => i.name.toLowerCase().includes(q));
      return sOk && qOk;
    });
  }, [orders, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Fulfillment · Auto-synced
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
            Order Management ({orders.length})
          </h1>
        </div>
      </div>

      {/* Search + Status Filter Pills */}
      <div className="space-y-3 border border-neutral-200 bg-white p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <label htmlFor="admin-order-search" className="sr-only">
            Search orders
          </label>
          <input
            id="admin-order-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID, customer name, or item…"
            className="w-full border border-neutral-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-[#111111]"
          />
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
          {(['All', ...ORDER_FLOW_STAGES] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`whitespace-nowrap shrink-0 border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                statusFilter === status
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-neutral-200 bg-[#f5f5f7] text-neutral-700 hover:border-neutral-400'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto border border-neutral-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-200 bg-[#f5f5f7] text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-600">
            <tr>
              <th className="px-5 py-3.5">Order</th>
              <th className="px-4 py-3.5">Customer</th>
              <th className="px-4 py-3.5">Items</th>
              <th className="px-4 py-3.5">Payment</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Total</th>
              <th className="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {filtered.map((order) => (
              <tr key={order.id} className="hover:bg-[#f5f5f7]/45">
                <td className="px-5 py-3.5 whitespace-nowrap">
                  <p className="font-mono text-xs font-bold text-[#111111]">#{order.id}</p>
                  <p className="text-[11px] text-neutral-500">{order.createdAt}</p>
                </td>
                <td className="px-4 py-3.5 text-xs font-medium text-[#111111]">
                  {order.customerName}
                </td>
                <td className="px-4 py-3.5 text-xs text-neutral-600">
                  {order.items.reduce((s, i) => s + i.quantity, 0)} item(s)
                </td>
                <td className="px-4 py-3.5 text-xs text-neutral-600 whitespace-nowrap">
                  {order.paymentStatus}
                </td>
                <td className="px-4 py-3.5">
                  <select
                    aria-label={`Status for order ${order.id}`}
                    value={order.deliveryStatus}
                    onChange={(e) => setOrderStatus(order.id, e.target.value as OrderStatus)}
                    className={`border px-2 py-1 text-[11.5px] font-semibold outline-none cursor-pointer ${STATUS_STYLE[order.deliveryStatus]}`}
                  >
                    {ORDER_FLOW_STAGES.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3.5 text-right font-mono text-xs font-bold text-[#111111] tabular-nums whitespace-nowrap">
                  ₹{order.total.toLocaleString('en-IN')}
                </td>
                <td className="px-5 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => setSelectedOrderId(order.id)}
                    className="border border-neutral-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#111111] hover:border-[#111111] cursor-pointer whitespace-nowrap"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="grid gap-3 md:hidden">
        {filtered.map((order) => (
          <div key={order.id} className="border border-neutral-200 bg-white p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-sm font-bold text-[#111111]">#{order.id}</p>
                <p className="text-xs text-neutral-500">
                  {order.customerName} · {order.createdAt}
                </p>
              </div>
              <p className="font-mono text-sm font-bold text-[#111111] tabular-nums">
                ₹{order.total.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label={`Status for order ${order.id}`}
                value={order.deliveryStatus}
                onChange={(e) => setOrderStatus(order.id, e.target.value as OrderStatus)}
                className={`flex-1 border px-2.5 py-2 text-xs font-semibold outline-none ${STATUS_STYLE[order.deliveryStatus]}`}
              >
                {ORDER_FLOW_STAGES.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setSelectedOrderId(order.id)}
                className="min-h-[38px] border border-[#111111] px-4 text-xs font-semibold text-[#111111] cursor-pointer"
              >
                Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="border border-neutral-200 bg-white p-12 text-center text-sm text-neutral-500">
          No orders match your filter.
        </div>
      )}

      {/* Order Detail Drawer */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-[100] flex justify-end" role="dialog" aria-modal="true" aria-label={`Order ${selectedOrder.id} details`}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrderId(null)}
              className="fixed inset-0 bg-black/45"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="relative z-10 flex h-[100dvh] w-full max-w-md flex-col bg-white shadow-2xl overscroll-contain"
            >
              <div className="flex h-16 items-center justify-between border-b border-neutral-200 px-5">
                <div>
                  <p className="font-mono text-sm font-bold text-[#111111]">#{selectedOrder.id}</p>
                  <p className="text-[11px] text-neutral-500">{selectedOrder.createdAt}</p>
                </div>
                <button
                  type="button"
                  aria-label="Close order details"
                  onClick={() => setSelectedOrderId(null)}
                  className="flex h-9 w-9 items-center justify-center text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                {selectedOrder.deliveryStatus === 'Order Placed' && (
                  <button
                    type="button"
                    onClick={() => approveOrderPayment(selectedOrder.id)}
                    className="flex min-h-[42px] w-full items-center justify-center gap-2 bg-[#047857] text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#065f46] cursor-pointer"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Approve Payment &amp; Confirm Order
                  </button>
                )}

                <div>
                  <label htmlFor="drawer-status" className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    Delivery Status
                  </label>
                  <select
                    id="drawer-status"
                    value={selectedOrder.deliveryStatus}
                    onChange={(e) => setOrderStatus(selectedOrder.id, e.target.value as OrderStatus)}
                    className="mt-2 w-full border border-neutral-300 bg-white px-3 py-2.5 text-sm font-semibold text-[#111111] outline-none focus:border-[#111111]"
                  >
                    {ORDER_FLOW_STAGES.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedOrder.shippingAddress && (
                  <div className="border border-neutral-200 bg-[#f5f5f7] p-4 text-xs leading-relaxed text-neutral-700">
                    <p className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-neutral-500">
                      <MapPin className="h-3.5 w-3.5" />
                      Shipping Address
                    </p>
                    <p className="mt-2 font-semibold text-sm text-[#111111]">
                      {selectedOrder.shippingAddress.fullName}
                    </p>
                    <p>{selectedOrder.shippingAddress.line1}</p>
                    <p>
                      {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state}{' '}
                      {selectedOrder.shippingAddress.pincode}
                    </p>
                    <p className="mt-1 font-mono">{selectedOrder.shippingAddress.phone}</p>
                  </div>
                )}

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                    Line Items
                  </p>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 border-b border-neutral-100 pb-3">
                        <img src={item.image} alt={item.name} className="h-12 w-12 object-cover bg-[#f5f5f7]" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-[#111111]">{item.name}</p>
                          <p className="text-[11px] text-neutral-500">
                            {item.variantLabel} × {item.quantity}
                          </p>
                        </div>
                        <span className="font-mono text-xs font-bold tabular-nums">
                          ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-neutral-200 pt-4 text-xs tabular-nums">
                  <div className="flex justify-between text-neutral-600">
                    <span>Subtotal</span>
                    <span>₹{selectedOrder.subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {selectedOrder.discount > 0 && (
                    <div className="flex justify-between text-[#047857]">
                      <span>Discount {selectedOrder.promoCode ? `(${selectedOrder.promoCode})` : ''}</span>
                      <span>-₹{selectedOrder.discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-neutral-600">
                    <span>Delivery</span>
                    <span>{selectedOrder.shippingFee === 0 ? 'Free' : `₹${selectedOrder.shippingFee}`}</span>
                  </div>
                  <div className="flex justify-between border-t border-neutral-200 pt-2 text-sm font-bold text-[#111111]">
                    <span>Total ({selectedOrder.paymentStatus})</span>
                    <span>₹{selectedOrder.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-neutral-200 p-4">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex min-h-[42px] w-full items-center justify-center gap-2 border border-[#111111] text-xs font-semibold text-[#111111] hover:bg-[#111111] hover:text-white cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  Print Order Summary
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
