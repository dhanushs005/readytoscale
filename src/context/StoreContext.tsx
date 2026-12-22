import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { INITIAL_PRODUCTS, ORDER_FLOW_STAGES, PROMO_CODES } from '../data/products';
import { ADMIN_DEMO_CREDS, EDITORIAL_REVIEWS } from '../data/siteData';
import type {
  AboutContent,
  CartItem,
  DemoOrder,
  DemoUser,
  OrderStatus,
  Product,
  ProductReview,
  ShippingAddress,
  StoreReview,
  SyncEvent,
} from '../types';

export interface ParsedRoute {
  path: string;
  productId?: string;
  query: URLSearchParams;
}

function parseHashRoute(): ParsedRoute {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const query = new URLSearchParams(queryPart || '');

  const prodMatch = path.match(/^\/product\/([^/]+)$/);
  if (prodMatch) {
    return { path: '/product', productId: decodeURIComponent(prodMatch[1]), query };
  }
  return { path, query };
}

interface StoreContextValue {
  route: ParsedRoute;
  navigate: (to: string) => void;

  products: Product[];
  addSimulatedProduct: (payload: {
    name: string;
    category: string;
    price: number;
    stock: number;
    image?: string;
  }) => Product;
  upsertProduct: (product: Product) => void;
  toggleProductEnabled: (productId: string) => void;
  deleteProduct: (productId: string) => void;
  addProductReview: (productId: string, review: Omit<ProductReview, 'id' | 'date' | 'verified'>) => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  recentlyViewed: string[];
  trackRecentlyViewed: (productId: string) => void;

  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  promoCode: string;
  promoDiscount: number;
  applyPromoCode: (code: string) => boolean;
  clearPromoCode: () => void;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (productId: string, variantIndex: number, quantity?: number, openDrawer?: boolean) => void;
  updateCartQuantity: (productId: string, variantIndex: number, delta: number) => void;
  removeFromCart: (productId: string, variantIndex: number) => void;
  clearCart: () => void;

  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  quickViewProductId: string | null;
  setQuickViewProductId: (id: string | null) => void;

  addresses: ShippingAddress[];
  addAddress: (address: Omit<ShippingAddress, 'id'>) => ShippingAddress;

  orders: DemoOrder[];
  placeOrder: (payload: {
    paymentMethod: 'Paid (UPI Demo)' | 'Paid (Card Demo)' | 'Cash on Delivery (Demo)';
    shippingAddress: ShippingAddress;
    expressShipping?: boolean;
  }) => DemoOrder | null;
  advanceOrderStatus: (orderId: string) => void;
  setOrderStatus: (orderId: string, status: OrderStatus) => void;
  approveOrderPayment: (orderId: string) => void;

  aboutContent: AboutContent;
  updateAboutContent: (next: AboutContent) => void;

  storeReviews: StoreReview[];
  addStoreReview: (review: Omit<StoreReview, 'id' | 'date'>) => void;
  updateStoreReview: (review: StoreReview) => void;
  deleteStoreReview: (reviewId: string) => void;

  syncEvents: SyncEvent[];
  pushSyncEvent: (event: Omit<SyncEvent, 'id' | 'timestamp'>) => void;

  user: DemoUser | null;
  signInDemo: (name: string, email: string) => void;
  signOutDemo: () => void;

  isAdminAuthenticated: boolean;
  loginAdmin: (email: string, password: string) => boolean;
  logoutAdmin: () => void;

  isDemoModalOpen: boolean;
  setDemoModalOpen: (open: boolean) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const nowTime = () =>
  new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false });

const safeLoad = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const INITIAL_ABOUT: AboutContent = {
  companyTitle: 'Ready To Scale',
  tagline: 'Everyday Utility Meets Modern Commerce Infrastructure.',
  body:
    "Ready To Scale combines thoughtful product curation with enterprise-grade commerce software built by Gentrobyte AI Labs in Bengaluru. Whether you're shopping refillable essentials or launching your own digital flagship, clarity and trust guide every detail.",
  heroImage: '/images/collection-essentials.jpg',
  gallery: ['/images/hero-lifestyle.jpg', '/images/collection-essentials.jpg', '/images/commerce-showcase.jpg'],
};

const INITIAL_STORE_REVIEWS: StoreReview[] = EDITORIAL_REVIEWS.map((r) => ({
  ...r,
  date: 'Dec 2026',
}));

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHashRoute());
  const [products, setProducts] = useState<Product[]>(() =>
    INITIAL_PRODUCTS.map((p) => ({ ...p, enabled: true })),
  );

  const [wishlist, setWishlist] = useState<string[]>(() => safeLoad('rts_wishlist', []));
  const [cart, setCart] = useState<CartItem[]>(() => safeLoad('rts_cart', []));
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    safeLoad('rts_recent', ['natural-dish-wash', 'cloudrunner-sneaker']),
  );
  const [promoCode, setPromoCode] = useState<string>('');
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);
  const [isDemoModalOpen, setDemoModalOpen] = useState(false);

  const [aboutContent, setAboutContent] = useState<AboutContent>(INITIAL_ABOUT);
  const [storeReviews, setStoreReviews] = useState<StoreReview[]>(INITIAL_STORE_REVIEWS);

  const [addresses, setAddresses] = useState<ShippingAddress[]>([
    {
      id: 'addr-1',
      label: 'Office',
      fullName: 'Aarav Menon',
      phone: '+91 98450 11223',
      line1: '9th Floor, Block D3, Manyata Tech Park, Thanisandra',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560045',
    },
  ]);

  const [orders, setOrders] = useState<DemoOrder[]>([
    {
      id: 'RTS-4822',
      createdAt: 'Today, 10:15 AM',
      customerName: 'Divya Krishnan',
      items: [
        {
          name: 'Botanical Glow Serum',
          variantLabel: '50ml',
          quantity: 1,
          unitPrice: 1399,
          image: '/images/product-serum.jpg',
        },
        {
          name: 'Aero Steel Tumbler',
          variantLabel: '500ml',
          quantity: 1,
          unitPrice: 899,
          image: '/images/product-tumbler.jpg',
        },
      ],
      subtotal: 2298,
      discount: 230,
      shippingFee: 0,
      total: 2068,
      promoCode: 'SCALE10',
      shippingAddress: {
        id: 'addr-divya',
        label: 'Home',
        fullName: 'Divya Krishnan',
        phone: '+91 98801 44512',
        line1: '14, 12th Main Road, Indiranagar',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560038',
      },
      paymentStatus: 'Cash on Delivery (Demo)',
      deliveryStatus: 'Order Placed',
      eta: 'Pending payment verification',
    },
    {
      id: 'RTS-4821',
      createdAt: 'Today, 09:42 AM',
      customerName: 'Aarav Menon',
      items: [
        {
          name: 'Natural Dish Wash',
          variantLabel: '500g',
          quantity: 2,
          unitPrice: 95,
          image: '/images/product-dishwash.jpg',
        },
        {
          name: 'Estate Roast Coffee',
          variantLabel: '250g Whole Bean',
          quantity: 1,
          unitPrice: 420,
          image: '/images/product-coffee.jpg',
        },
      ],
      subtotal: 610,
      discount: 0,
      shippingFee: 0,
      total: 610,
      shippingAddress: {
        id: 'addr-1',
        label: 'Office',
        fullName: 'Aarav Menon',
        phone: '+91 98450 11223',
        line1: '9th Floor, Block D3, Manyata Tech Park, Thanisandra',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560045',
      },
      paymentStatus: 'Paid (UPI Demo)',
      deliveryStatus: 'Out for Delivery',
      eta: 'Today, 6:30 PM',
    },
    {
      id: 'RTS-4818',
      createdAt: 'Yesterday, 04:18 PM',
      customerName: 'Karthik Iyer',
      items: [
        {
          name: 'CloudRunner Lite',
          variantLabel: 'UK 9',
          quantity: 1,
          unitPrice: 2499,
          image: '/images/product-sneaker.jpg',
        },
      ],
      subtotal: 2499,
      discount: 0,
      shippingFee: 0,
      total: 2499,
      shippingAddress: {
        id: 'addr-karthik',
        label: 'Home',
        fullName: 'Karthik Iyer',
        phone: '+91 97400 88219',
        line1: '22, 4th Block, Koramangala',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560034',
      },
      paymentStatus: 'Paid (Card Demo)',
      deliveryStatus: 'Delivered',
      eta: 'Delivered yesterday',
    },
  ]);

  const [syncEvents, setSyncEvents] = useState<SyncEvent[]>([
    {
      id: 'evt-0',
      timestamp: '10:15',
      source: 'customer',
      title: 'Order #RTS-4822 awaiting review',
      detail: 'Botanical Glow Serum + Tumbler · ₹2,068',
    },
    {
      id: 'evt-1',
      timestamp: '09:42',
      source: 'customer',
      title: 'Order #RTS-4821 placed',
      detail: 'Payment verified via UPI · ₹610',
    },
    {
      id: 'evt-2',
      timestamp: '09:48',
      source: 'admin',
      title: 'Catalog inventory synced',
      detail: 'Natural Dish Wash · 240 units live',
    },
  ]);

  const [user, setUser] = useState<DemoUser | null>(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    safeLoad('rts_admin_auth', false),
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('rts_wishlist', JSON.stringify(wishlist));
    } catch {
      /* ignore */
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('rts_cart', JSON.stringify(cart));
    } catch {
      /* ignore */
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('rts_recent', JSON.stringify(recentlyViewed));
    } catch {
      /* ignore */
    }
  }, [recentlyViewed]);

  useEffect(() => {
    try {
      localStorage.setItem('rts_admin_auth', JSON.stringify(isAdminAuthenticated));
    } catch {
      /* ignore */
    }
  }, [isAdminAuthenticated]);

  const navigate = useCallback((to: string) => {
    const normalized = to.startsWith('/') ? to : `/${to}`;
    if (window.location.hash === `#${normalized}`) {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = `#${normalized}`;
  }, []);

  const pushSyncEvent = useCallback((event: Omit<SyncEvent, 'id' | 'timestamp'>) => {
    setSyncEvents((prev) =>
      [{ ...event, id: `evt-${Date.now()}-${Math.random()}`, timestamp: nowTime() }, ...prev].slice(0, 10),
    );
  }, []);

  const addSimulatedProduct = useCallback(
    ({ name, category, price, stock, image }: { name: string; category: string; price: number; stock: number; image?: string }) => {
      const newProduct: Product = {
        id: `live-${Date.now()}`,
        name,
        brand: 'Ready To Scale Live Sync',
        category,
        collection: 'New Arrivals',
        tagline: 'Published live from Admin Simulator',
        description: `${name} was just created inside the Admin Panel and published instantaneously across the storefront, search index, and listing pages.`,
        image: image || '/images/product-speaker.jpg',
        badge: 'Just Synced',
        rating: 5.0,
        reviews: 1,
        stock,
        enabled: true,
        isNew: true,
        isLiveAdded: true,
        variants: [
          { label: 'Standard', price, compareAt: Math.round(price * 1.25), sku: `LIVE-${Date.now().toString().slice(-4)}` },
          { label: 'Value Pack', price: Math.round(price * 1.8), compareAt: Math.round(price * 2.2) },
        ],
        highlights: [
          'Published in real time from Admin Panel',
          'Instant search & category visibility',
          'Live inventory count synced',
        ],
        specs: [
          { label: 'Sync Source', value: 'Admin Console' },
          { label: 'Category', value: category },
          { label: 'Available Stock', value: `${stock} units` },
        ],
        customerReviews: [],
      };
      setProducts((prev) => [newProduct, ...prev]);
      pushSyncEvent({
        source: 'admin',
        title: `Product live: ${name}`,
        detail: `₹${price.toLocaleString('en-IN')} · ${stock} units synced`,
      });
      return newProduct;
    },
    [pushSyncEvent],
  );

  const upsertProduct = useCallback(
    (incoming: Product) => {
      setProducts((prev) => {
        const exists = prev.some((p) => p.id === incoming.id);
        if (exists) {
          pushSyncEvent({
            source: 'admin',
            title: `Product updated: ${incoming.name}`,
            detail: `${incoming.variants.length} variant(s) · ${incoming.stock} in stock`,
          });
          return prev.map((p) => (p.id === incoming.id ? incoming : p));
        }
        pushSyncEvent({
          source: 'admin',
          title: `Product added: ${incoming.name}`,
          detail: `Published to ${incoming.category} catalog`,
        });
        return [incoming, ...prev];
      });
    },
    [pushSyncEvent],
  );

  const toggleProductEnabled = useCallback(
    (productId: string) => {
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id !== productId) return p;
          const nextEnabled = p.enabled === false ? true : false;
          pushSyncEvent({
            source: 'admin',
            title: `${p.name} ${nextEnabled ? 'enabled' : 'hidden'}`,
            detail: nextEnabled ? 'Now visible on storefront' : 'Removed from active catalog',
          });
          toast.success(`${p.name} is now ${nextEnabled ? 'active on storefront' : 'hidden'}`);
          return { ...p, enabled: nextEnabled };
        }),
      );
    },
    [pushSyncEvent],
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      const target = products.find((p) => p.id === productId);
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      setCart((prev) => prev.filter((c) => c.productId !== productId));
      setWishlist((prev) => prev.filter((id) => id !== productId));
      if (target) {
        pushSyncEvent({
          source: 'admin',
          title: `Product deleted: ${target.name}`,
          detail: 'Removed from catalog and active carts',
        });
        toast.success(`Deleted "${target.name}"`);
      }
    },
    [products, pushSyncEvent],
  );

  const addProductReview = useCallback(
    (productId: string, review: Omit<ProductReview, 'id' | 'date' | 'verified'>) => {
      const dateStr = new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const entry: ProductReview = {
        ...review,
        id: `rv-${Date.now()}`,
        date: dateStr,
        verified: true,
      };
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id !== productId) return p;
          const nextReviews = [entry, ...p.customerReviews];
          const totalCount = p.reviews + 1;
          const avg = Number(((p.rating * p.reviews + review.rating) / totalCount).toFixed(1));
          return { ...p, reviews: totalCount, rating: avg, customerReviews: nextReviews };
        }),
      );
      toast.success('Review published — thank you!');
    },
    [],
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = products.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          toast('Removed from wishlist', { description: product?.name });
          return prev.filter((id) => id !== productId);
        }
        toast.success('Saved to wishlist', { description: product?.name });
        return [productId, ...prev];
      });
    },
    [products],
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const trackRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 6));
  }, []);

  const addToCart = useCallback(
    (productId: string, variantIndex: number, quantity = 1, openDrawer = false) => {
      const product = products.find((p) => p.id === productId);
      if (!product) return;
      const variant = product.variants[variantIndex] ?? product.variants[0];
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === productId && item.variantIndex === variantIndex,
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
          return next;
        }
        return [...prev, { productId, variantIndex, quantity }];
      });
      toast.success(`Added to bag: ${product.name}`, {
        description: `${variant.label} × ${quantity} · ₹${(variant.price * quantity).toLocaleString('en-IN')}`,
      });
      pushSyncEvent({
        source: 'customer',
        title: 'Cart updated',
        detail: `${product.name} (${variant.label}) ×${quantity}`,
      });
      if (openDrawer) setCartOpen(true);
    },
    [products, pushSyncEvent],
  );

  const updateCartQuantity = useCallback((productId: string, variantIndex: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantIndex === variantIndex
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeFromCart = useCallback((productId: string, variantIndex: number) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantIndex === variantIndex)),
    );
    toast('Removed item from bag');
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode('');
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const p = products.find((prod) => prod.id === item.productId);
        const v = p?.variants[item.variantIndex] ?? p?.variants[0];
        return sum + (v ? v.price * item.quantity : 0);
      }, 0),
    [cart, products],
  );

  const promoDiscount = useMemo(() => {
    const rule = PROMO_CODES[promoCode];
    if (!rule || cartSubtotal === 0) return 0;
    if (promoCode === 'READY15' && cartSubtotal < 1500) return 0;
    return Math.round((cartSubtotal * rule.discountPct) / 100);
  }, [cartSubtotal, promoCode]);

  const applyPromoCode = useCallback(
    (rawCode: string) => {
      const code = rawCode.trim().toUpperCase();
      const rule = PROMO_CODES[code];
      if (!rule) {
        toast.error('Invalid promo code', { description: 'Try SCALE10 or READY15' });
        return false;
      }
      if (code === 'READY15' && cartSubtotal < 1500) {
        toast.error('Minimum order ₹1,500 required for READY15');
        return false;
      }
      setPromoCode(code);
      toast.success(`Code ${code} applied`, { description: rule.label });
      return true;
    },
    [cartSubtotal],
  );

  const clearPromoCode = useCallback(() => setPromoCode(''), []);

  const addAddress = useCallback((addr: Omit<ShippingAddress, 'id'>) => {
    const created: ShippingAddress = { ...addr, id: `addr-${Date.now()}` };
    setAddresses((prev) => [created, ...prev]);
    return created;
  }, []);

  const placeOrder = useCallback(
    ({
      paymentMethod,
      shippingAddress,
      expressShipping = false,
    }: {
      paymentMethod: 'Paid (UPI Demo)' | 'Paid (Card Demo)' | 'Cash on Delivery (Demo)';
      shippingAddress: ShippingAddress;
      expressShipping?: boolean;
    }) => {
      if (cart.length === 0) return null;
      const lineItems = cart
        .map((item) => {
          const product = products.find((p) => p.id === item.productId);
          if (!product) return null;
          const variant = product.variants[item.variantIndex] ?? product.variants[0];
          return {
            name: product.name,
            variantLabel: variant.label,
            quantity: item.quantity,
            unitPrice: variant.price,
            image: product.image,
          };
        })
        .filter(Boolean) as DemoOrder['items'];

      const subtotal = lineItems.reduce((sum, li) => sum + li.unitPrice * li.quantity, 0);
      const shippingFee = expressShipping ? 99 : subtotal >= 499 ? 0 : 49;
      const discount = promoDiscount;
      const total = Math.max(0, subtotal - discount + shippingFee);
      const id = `RTS-${Math.floor(5000 + Math.random() * 4900)}`;

      const created: DemoOrder = {
        id,
        createdAt: `Today, ${nowTime()}`,
        customerName: shippingAddress.fullName || user?.name || 'Demo Shopper',
        items: lineItems,
        subtotal,
        discount,
        shippingFee,
        total,
        promoCode: promoCode || undefined,
        shippingAddress,
        paymentStatus: paymentMethod,
        deliveryStatus: paymentMethod === 'Cash on Delivery (Demo)' ? 'Order Placed' : 'Payment Confirmed',
        eta: expressShipping ? 'Tomorrow by 2:00 PM' : 'Arriving in 2–4 business days',
      };
      setOrders((prev) => [created, ...prev]);
      setCart([]);
      setPromoCode('');
      setCartOpen(false);
      pushSyncEvent({
        source: 'customer',
        title: `New order #${id}`,
        detail: `₹${total.toLocaleString('en-IN')} · ${paymentMethod}`,
      });
      return created;
    },
    [cart, products, promoCode, promoDiscount, pushSyncEvent, user],
  );

  const setOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setOrders((prev) =>
        prev.map((order) => {
          if (order.id !== orderId) return order;
          return {
            ...order,
            deliveryStatus: status,
            eta:
              status === 'Delivered'
                ? 'Delivered just now'
                : status === 'Out for Delivery'
                  ? 'Arriving today'
                  : order.eta === 'Delivered just now'
                    ? 'In progress'
                    : order.eta,
          };
        }),
      );
      pushSyncEvent({
        source: 'admin',
        title: `Order #${orderId} updated`,
        detail: `Status changed to ${status}`,
      });
      toast.success(`Order #${orderId} marked ${status}`);
    },
    [pushSyncEvent],
  );

  const approveOrderPayment = useCallback(
    (orderId: string) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? { ...o, deliveryStatus: 'Payment Confirmed', eta: 'Confirmed · Preparing dispatch' }
            : o,
        ),
      );
      pushSyncEvent({
        source: 'admin',
        title: `Payment approved #${orderId}`,
        detail: 'Moved to Payment Confirmed',
      });
      toast.success(`Order #${orderId} approved & confirmed`);
    },
    [pushSyncEvent],
  );

  const advanceOrderStatus = useCallback(
    (orderId: string) => {
      const target = orders.find((o) => o.id === orderId);
      if (!target) return;
      const idx = ORDER_FLOW_STAGES.indexOf(target.deliveryStatus);
      const nextIdx = Math.min(idx + 1, ORDER_FLOW_STAGES.length - 1);
      const nextStatus: OrderStatus = ORDER_FLOW_STAGES[nextIdx];
      if (nextStatus !== target.deliveryStatus) {
        setOrderStatus(orderId, nextStatus);
      }
    },
    [orders, setOrderStatus],
  );

  const updateAboutContent = useCallback(
    (next: AboutContent) => {
      setAboutContent(next);
      pushSyncEvent({
        source: 'admin',
        title: 'About page updated',
        detail: `"${next.companyTitle}" synced live`,
      });
      toast.success('About Us page saved & updated live');
    },
    [pushSyncEvent],
  );

  const addStoreReview = useCallback((review: Omit<StoreReview, 'id' | 'date'>) => {
    const created: StoreReview = {
      ...review,
      id: `sr-${Date.now()}`,
      date: new Date().toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }),
    };
    setStoreReviews((prev) => [created, ...prev]);
    toast.success('Storefront review added');
  }, []);

  const updateStoreReview = useCallback((updated: StoreReview) => {
    setStoreReviews((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
    toast.success('Review updated');
  }, []);

  const deleteStoreReview = useCallback((reviewId: string) => {
    setStoreReviews((prev) => prev.filter((r) => r.id !== reviewId));
    toast.success('Review deleted');
  }, []);

  const signInDemo = useCallback((name: string, email: string) => {
    setUser({ name, email, phone: '+91 98450 11223', joined: 'Member since 2026' });
    toast.success(`Welcome, ${name}`, { description: `Signed in as ${email} (demo session)` });
  }, []);

  const signOutDemo = useCallback(() => {
    setUser(null);
    toast('Signed out');
  }, []);

  const loginAdmin = useCallback((email: string, password: string) => {
    const ok =
      email.trim().toLowerCase() === ADMIN_DEMO_CREDS.email.toLowerCase() &&
      password === ADMIN_DEMO_CREDS.password;
    if (ok) {
      setIsAdminAuthenticated(true);
      toast.success('Signed in to Admin Console');
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthenticated(false);
    toast('Signed out of Admin Console');
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      route,
      navigate,
      products,
      addSimulatedProduct,
      upsertProduct,
      toggleProductEnabled,
      deleteProduct,
      addProductReview,
      wishlist,
      toggleWishlist,
      isWishlisted,
      recentlyViewed,
      trackRecentlyViewed,
      cart,
      cartCount,
      cartSubtotal,
      promoCode,
      promoDiscount,
      applyPromoCode,
      clearPromoCode,
      isCartOpen,
      setCartOpen,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      isSearchOpen,
      setSearchOpen,
      quickViewProductId,
      setQuickViewProductId,
      addresses,
      addAddress,
      orders,
      placeOrder,
      advanceOrderStatus,
      setOrderStatus,
      approveOrderPayment,
      aboutContent,
      updateAboutContent,
      storeReviews,
      addStoreReview,
      updateStoreReview,
      deleteStoreReview,
      syncEvents,
      pushSyncEvent,
      user,
      signInDemo,
      signOutDemo,
      isAdminAuthenticated,
      loginAdmin,
      logoutAdmin,
      isDemoModalOpen,
      setDemoModalOpen,
    }),
    [
      route,
      navigate,
      products,
      addSimulatedProduct,
      upsertProduct,
      toggleProductEnabled,
      deleteProduct,
      addProductReview,
      wishlist,
      toggleWishlist,
      isWishlisted,
      recentlyViewed,
      trackRecentlyViewed,
      cart,
      cartCount,
      cartSubtotal,
      promoCode,
      promoDiscount,
      applyPromoCode,
      clearPromoCode,
      isCartOpen,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      isSearchOpen,
      quickViewProductId,
      addresses,
      addAddress,
      orders,
      placeOrder,
      advanceOrderStatus,
      setOrderStatus,
      approveOrderPayment,
      aboutContent,
      updateAboutContent,
      storeReviews,
      addStoreReview,
      updateStoreReview,
      deleteStoreReview,
      syncEvents,
      pushSyncEvent,
      user,
      signInDemo,
      signOutDemo,
      isAdminAuthenticated,
      loginAdmin,
      logoutAdmin,
      isDemoModalOpen,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
