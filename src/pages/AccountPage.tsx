import { CheckCircle2, LogOut, MapPin, Package, Truck, User } from 'lucide-react';
import { ORDER_FLOW_STAGES } from '../data/products';
import { useStore } from '../context/StoreContext';

export function AccountPage() {
  const { user, signOutDemo, orders, advanceOrderStatus, addresses, navigate } = useStore();

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="flex flex-col gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Account &amp; Orders
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#111111]">
            {user ? `Hello, ${user.name}` : 'Order Tracking & Demo Account'}
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            {user ? user.email : 'Viewing live demo orders. Sign in for personalized profile details.'}
          </p>
        </div>

        <div className="flex gap-2.5">
          {user ? (
            <button
              type="button"
              onClick={signOutDemo}
              className="inline-flex items-center gap-1.5 border border-neutral-300 px-4 py-2 text-xs font-semibold text-[#111111] hover:border-[#111111] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="inline-flex items-center gap-1.5 bg-[#111111] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              <User className="h-3.5 w-3.5" />
              Sign In
            </button>
          )}
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
        {/* Orders History & Live Tracker */}
        <section>
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-[#111111]" />
            <h2 className="font-display text-xl font-bold text-[#111111]">
              Order History ({orders.length})
            </h2>
          </div>

          <div className="mt-5 space-y-5">
            {orders.map((order) => {
              const stageIdx = ORDER_FLOW_STAGES.indexOf(order.deliveryStatus);
              const delivered = stageIdx >= ORDER_FLOW_STAGES.length - 1;
              return (
                <article key={order.id} className="border border-neutral-200 bg-white p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-200 pb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-sm font-bold text-[#111111]">#{order.id}</span>
                        <span className="bg-[#047857]/10 px-2 py-0.5 text-[11px] font-semibold text-[#047857]">
                          {order.paymentStatus}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-neutral-500">
                        {order.createdAt} · {order.customerName}
                      </p>
                    </div>
                    <div className="text-left sm:text-right tabular-nums">
                      <p className="font-display text-xl font-bold text-[#111111]">
                        ₹{order.total.toLocaleString('en-IN')}
                      </p>
                      <p className="text-xs text-neutral-600">{order.eta}</p>
                    </div>
                  </div>

                  {/* Linear Status Tracker */}
                  <div className="mt-5 grid grid-cols-5 gap-2">
                    {ORDER_FLOW_STAGES.map((stage, i) => (
                      <div key={stage} className="space-y-1.5">
                        <div
                          className={`h-1.5 w-full transition-colors ${
                            i <= stageIdx ? 'bg-[#111111]' : 'bg-neutral-200'
                          }`}
                        />
                        <p
                          className={`hidden sm:block text-[11px] font-medium ${
                            i <= stageIdx ? 'text-[#111111]' : 'text-neutral-400'
                          }`}
                        >
                          {stage}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 border border-neutral-200 bg-[#f5f5f7] px-3 py-2">
                        <img src={item.image} alt={item.name} className="h-11 w-10 object-cover" />
                        <div>
                          <p className="text-xs font-semibold text-[#111111]">{item.name}</p>
                          <p className="text-[11px] text-neutral-500">
                            {item.variantLabel} × {item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111]">
                      <CheckCircle2 className="h-4 w-4 text-[#047857]" />
                      {order.deliveryStatus}
                    </span>

                    <button
                      type="button"
                      disabled={delivered}
                      onClick={() => advanceOrderStatus(order.id)}
                      className="inline-flex items-center gap-1.5 bg-[#111111] px-4 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-40 cursor-pointer"
                    >
                      <Truck className="h-3.5 w-3.5" />
                      {delivered
                        ? 'Delivered'
                        : `Simulate Admin → ${ORDER_FLOW_STAGES[stageIdx + 1]}`}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Saved Addresses */}
        <aside className="space-y-4">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-[#111111]" />
            <h2 className="font-display text-lg font-bold text-[#111111]">Saved Addresses</h2>
          </div>
          {addresses.map((addr) => (
            <div key={addr.id} className="border border-neutral-200 bg-[#f5f5f7] p-4 text-xs leading-relaxed text-neutral-700">
              <span className="inline-block bg-white border border-neutral-300 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#111111]">
                {addr.label}
              </span>
              <p className="mt-2 font-semibold text-sm text-[#111111]">{addr.fullName}</p>
              <p className="mt-1">{addr.line1}</p>
              <p>
                {addr.city}, {addr.state} - {addr.pincode}
              </p>
              <p className="mt-1 font-mono">{addr.phone}</p>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
export default AccountPage;
