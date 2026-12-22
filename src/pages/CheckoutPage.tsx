import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Smartphone,
  Truck,
  Wallet,
} from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../context/StoreContext';
import type { DemoOrder, ShippingAddress } from '../types';

export function CheckoutPage() {
  const {
    cart,
    products,
    cartSubtotal,
    promoDiscount,
    promoCode,
    user,
    addresses,
    addAddress,
    placeOrder,
    navigate,
  } = useStore();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [express, setExpress] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<
    'Paid (UPI Demo)' | 'Paid (Card Demo)' | 'Cash on Delivery (Demo)'
  >('Paid (UPI Demo)');
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrder | null>(null);

  const defaultAddr = addresses[0];
  const [fullName, setFullName] = useState(user?.name || defaultAddr?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || defaultAddr?.phone || '');
  const [line1, setLine1] = useState(defaultAddr?.line1 || '');
  const [city, setCity] = useState(defaultAddr?.city || 'Bengaluru');
  const [stateName, setStateName] = useState(defaultAddr?.state || 'Karnataka');
  const [pincode, setPincode] = useState(defaultAddr?.pincode || '560045');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const shippingFee = express ? 99 : cartSubtotal >= 499 ? 0 : 49;
  const total = Math.max(0, cartSubtotal - promoDiscount + shippingFee);

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#047857]/10 text-[#047857]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#047857]">
          Demo Order Confirmed
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#111111]">
          Thank you, {confirmedOrder.customerName}!
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Order <span className="font-mono font-semibold text-[#111111]">#{confirmedOrder.id}</span>{' '}
          has been recorded and synced to your live order tracker.
        </p>

        <div className="mt-8 border border-neutral-200 bg-[#f5f5f7] p-6 text-left space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-600">Payment Method</span>
            <span className="font-medium text-[#111111]">{confirmedOrder.paymentStatus}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Delivery Estimate</span>
            <span className="font-medium text-[#111111]">{confirmedOrder.eta}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Shipping To</span>
            <span className="font-medium text-[#111111] text-right max-w-[260px]">
              {confirmedOrder.shippingAddress?.line1}, {confirmedOrder.shippingAddress?.city}{' '}
              {confirmedOrder.shippingAddress?.pincode}
            </span>
          </div>
          <div className="flex justify-between border-t border-neutral-300 pt-3 font-bold text-[#111111] tabular-nums">
            <span>Total Paid</span>
            <span>₹{confirmedOrder.total.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/account')}
            className="bg-[#111111] px-7 py-3 text-sm font-semibold text-white hover:bg-neutral-800 cursor-pointer"
          >
            Track Live Order
          </button>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="border border-neutral-300 px-7 py-3 text-sm font-semibold text-[#111111] hover:border-[#111111] cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-[#111111]">Nothing to check out</h1>
        <p className="mt-2 text-sm text-neutral-600">Add items to your bag before proceeding to checkout.</p>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="mt-6 bg-[#111111] px-6 py-3 text-sm font-semibold text-white cursor-pointer"
        >
          Browse Shop
        </button>
      </div>
    );
  }

  const validateStep1 = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Full name is required';
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) next.phone = 'Enter a valid 10-digit phone number';
    if (!line1.trim()) next.line1 = 'Street address is required';
    if (!city.trim()) next.city = 'City is required';
    if (!/^\d{6}$/.test(pincode.trim())) next.pincode = 'Enter a valid 6-digit pincode';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePlaceOrder = () => {
    if (!validateStep1()) {
      setStep(1);
      toast.error('Please review your shipping details.');
      return;
    }
    const existingAddr = addresses.find(
      (a) =>
        a.line1.trim().toLowerCase() === line1.trim().toLowerCase() &&
        a.pincode.trim() === pincode.trim(),
    );
    const addr: ShippingAddress = existingAddr
      ? existingAddr
      : addAddress({
          label: 'Home',
          fullName: fullName.trim(),
          phone: phone.trim(),
          line1: line1.trim(),
          city: city.trim(),
          state: stateName.trim(),
          pincode: pincode.trim(),
        });
    const order = placeOrder({
      paymentMethod,
      shippingAddress: addr,
      expressShipping: express,
    });
    if (order) {
      setConfirmedOrder(order);
      toast.success(`Order #${order.id} placed!`);
    }
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <button
        type="button"
        onClick={() => navigate('/cart')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-[#111111] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Bag
      </button>

      <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#111111]">
        Checkout
      </h1>

      {/* Progress Steps */}
      <div className="mt-6 flex items-center gap-4 border-b border-neutral-200 pb-4 text-xs font-semibold uppercase tracking-[0.1em]">
        {[
          { num: 1 as const, label: '1. Shipping' },
          { num: 2 as const, label: '2. Delivery' },
          { num: 3 as const, label: '3. Payment' },
        ].map((s) => (
          <button
            key={s.num}
            type="button"
            onClick={() => {
              if (s.num <= step || validateStep1()) setStep(s.num);
            }}
            className={`cursor-pointer ${
              step === s.num
                ? 'text-[#111111] underline underline-offset-8 decoration-2'
                : step > s.num
                  ? 'text-[#047857]'
                  : 'text-neutral-400'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          {/* Step 1: Address */}
          {step === 1 && (
            <div className="border border-neutral-200 bg-white p-4 sm:p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-[#111111]">Shipping Address</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="co-name" className="block text-xs font-semibold text-neutral-700">
                    Full Name
                  </label>
                  <input
                    id="co-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1.5 w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#111111]"
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-[#b91c1c]">{errors.fullName}</p>}
                </div>
                <div>
                  <label htmlFor="co-phone" className="block text-xs font-semibold text-neutral-700">
                    Phone Number
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#111111]"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-[#b91c1c]">{errors.phone}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="co-line1" className="block text-xs font-semibold text-neutral-700">
                    Street Address / Apartment / Landmark
                  </label>
                  <input
                    id="co-line1"
                    type="text"
                    value={line1}
                    onChange={(e) => setLine1(e.target.value)}
                    className="mt-1.5 w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#111111]"
                  />
                  {errors.line1 && <p className="mt-1 text-xs text-[#b91c1c]">{errors.line1}</p>}
                </div>
                <div>
                  <label htmlFor="co-city" className="block text-xs font-semibold text-neutral-700">
                    City
                  </label>
                  <input
                    id="co-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1.5 w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#111111]"
                  />
                  {errors.city && <p className="mt-1 text-xs text-[#b91c1c]">{errors.city}</p>}
                </div>
                <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
                  <div>
                    <label htmlFor="co-state" className="block text-xs font-semibold text-neutral-700">
                      State
                    </label>
                    <input
                      id="co-state"
                      type="text"
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      className="mt-1.5 w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label htmlFor="co-pin" className="block text-xs font-semibold text-neutral-700">
                      Pincode
                    </label>
                    <input
                      id="co-pin"
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="mt-1.5 w-full border border-neutral-300 px-3.5 py-2.5 font-mono text-sm outline-none focus:border-[#111111]"
                    />
                    {errors.pincode && <p className="mt-1 text-xs text-[#b91c1c]">{errors.pincode}</p>}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (validateStep1()) setStep(2);
                }}
                className="bg-[#111111] px-8 py-3 text-sm font-semibold text-white hover:bg-neutral-800 cursor-pointer"
              >
                Continue to Delivery
              </button>
            </div>
          )}

          {/* Step 2: Delivery Method */}
          {step === 2 && (
            <div className="border border-neutral-200 bg-white p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#111111]">Choose Delivery Speed</h2>
              {[
                {
                  express: false,
                  title: 'Standard Tracked Delivery',
                  desc: '2–4 business days with live SMS & portal updates',
                  price: cartSubtotal >= 499 ? 'Free' : '₹49',
                },
                {
                  express: true,
                  title: 'Priority Next-Day Express',
                  desc: 'Dispatched same day · Arrives tomorrow by 2:00 PM',
                  price: '₹99',
                },
              ].map((opt) => (
                <button
                  key={String(opt.express)}
                  type="button"
                  onClick={() => setExpress(opt.express)}
                  className={`flex w-full items-center justify-between border p-4 text-left transition cursor-pointer ${
                    express === opt.express
                      ? 'border-[#111111] bg-[#f5f5f7]'
                      : 'border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Truck className="h-5 w-5 text-[#111111]" />
                    <div>
                      <p className="text-sm font-semibold text-[#111111]">{opt.title}</p>
                      <p className="text-xs text-neutral-500">{opt.desc}</p>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#111111]">{opt.price}</span>
                </button>
              ))}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="border border-neutral-300 px-6 py-3 text-sm font-medium text-[#111111] cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="bg-[#111111] px-8 py-3 text-sm font-semibold text-white hover:bg-neutral-800 cursor-pointer"
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="border border-neutral-200 bg-white p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#111111]">Payment Method (Demo)</h2>
              <p className="text-xs text-neutral-500">
                No real card or UPI transaction occurs — this demonstrates the end-to-end order flow.
              </p>
              <div className="space-y-3">
                {[
                  { id: 'Paid (UPI Demo)' as const, label: 'UPI (GPay / PhonePe / Paytm)', icon: Smartphone },
                  { id: 'Paid (Card Demo)' as const, label: 'Credit / Debit Card', icon: CreditCard },
                  { id: 'Cash on Delivery (Demo)' as const, label: 'Cash on Delivery', icon: Wallet },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPaymentMethod(id)}
                    className={`flex w-full items-center gap-3 border p-4 text-left text-sm font-semibold transition cursor-pointer ${
                      paymentMethod === id
                        ? 'border-[#111111] bg-[#f5f5f7] text-[#111111]'
                        : 'border-neutral-200 text-neutral-700 hover:border-neutral-400'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                    {label}
                  </button>
                ))}
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="border border-neutral-300 px-6 py-3 text-sm font-medium text-[#111111] cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="flex-1 bg-[#111111] px-8 py-3.5 text-sm font-semibold text-white hover:bg-neutral-800 cursor-pointer"
                >
                  Place Demo Order · ₹{total.toLocaleString('en-IN')}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <aside className="self-start border border-neutral-200 bg-[#f5f5f7] p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-[#111111]">
            Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {cart.map((item) => {
              const p = products.find((prod) => prod.id === item.productId);
              if (!p) return null;
              const v = p.variants[item.variantIndex] ?? p.variants[0];
              return (
                <div key={`${item.productId}-${item.variantIndex}`} className="flex items-center gap-3">
                  <img src={p.image} alt={p.name} className="h-14 w-12 object-cover bg-white" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-[#111111]">{p.name}</p>
                    <p className="text-[11px] text-neutral-500">
                      {v.label} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-xs font-semibold tabular-nums">
                    ₹{(v.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="space-y-2 border-t border-neutral-300 pt-4 text-sm tabular-nums">
            <div className="flex justify-between text-neutral-600">
              <span>Subtotal</span>
              <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
            </div>
            {promoDiscount > 0 && (
              <div className="flex justify-between text-[#047857]">
                <span>Promo ({promoCode})</span>
                <span>-₹{promoDiscount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between text-neutral-600">
              <span>Shipping</span>
              <span>{shippingFee === 0 ? 'Free' : `₹${shippingFee}`}</span>
            </div>
            <div className="flex justify-between border-t border-neutral-300 pt-2.5 text-base font-bold text-[#111111]">
              <span>Total</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>
          <p className="flex items-center gap-1.5 text-[11px] text-neutral-500">
            <ShieldCheck className="h-3.5 w-3.5 text-[#047857]" />
            Simulated checkout — no real money charged
          </p>
        </aside>
      </div>
    </div>
  );
}
export default CheckoutPage;
