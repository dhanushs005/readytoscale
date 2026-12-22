export type OrderStatus =
  | 'Order Placed'
  | 'Payment Confirmed'
  | 'Packed'
  | 'Out for Delivery'
  | 'Delivered';

export interface ProductVariant {
  label: string;
  price: number;
  compareAt?: number;
  sku?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  date: string;
  rating: number;
  title: string;
  comment: string;
  verified: boolean;
  variantLabel?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  collection: 'New Arrivals' | 'Best Sellers' | 'Everyday Essentials' | 'Studio Picks';
  tagline: string;
  description: string;
  image: string;
  badge?: string;
  ecoNote?: string;
  fitNote?: string;
  rating: number;
  reviews: number;
  stock: number;
  enabled?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  variants: ProductVariant[];
  highlights: string[];
  specs: Array<{ label: string; value: string }>;
  customerReviews: ProductReview[];
  isLiveAdded?: boolean;
}

export interface AboutContent {
  companyTitle: string;
  tagline: string;
  body: string;
  heroImage: string;
  gallery: string[];
}

export interface StoreReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
  date: string;
}

export interface CartItem {
  productId: string;
  variantIndex: number;
  quantity: number;
}

export interface ShippingAddress {
  id: string;
  fullName: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
  label: 'Home' | 'Office' | 'Other';
}

export interface DemoOrder {
  id: string;
  createdAt: string;
  customerName: string;
  items: Array<{
    name: string;
    variantLabel: string;
    quantity: number;
    unitPrice: number;
    image: string;
  }>;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  promoCode?: string;
  shippingAddress?: ShippingAddress;
  paymentStatus: 'Paid (UPI Demo)' | 'Paid (Card Demo)' | 'Cash on Delivery (Demo)';
  deliveryStatus: OrderStatus;
  eta: string;
}

export interface SyncEvent {
  id: string;
  timestamp: string;
  source: 'admin' | 'customer' | 'system';
  title: string;
  detail: string;
}

export interface DemoUser {
  name: string;
  email: string;
  phone?: string;
  joined?: string;
}
