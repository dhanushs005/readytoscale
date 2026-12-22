export const SITE_LINKS = {
  userPortalLive: 'https://user.readytoscale.in/',
  adminPanelLive: 'https://admin.readytoscale.in/',
  gentrobyte: 'https://gentrobyte.com/',
  instagram: 'https://www.instagram.com/readytoscaleyourbusiness/',
  x: 'https://x.com/ready_to_scale',
  youtube: 'https://www.youtube.com/@ReadyToScale',
  email: 'mailto:info@readytoscale.in',
  phone: 'tel:+919659245977',
  whatsapp:
    'https://wa.me/919659245977?text=Hi%20Ready%20To%20Scale%20team%2C%20I%20want%20to%20launch%20my%20online%20store.%20Please%20guide%20me%20with%20pricing%2C%20demo%2C%20and%20setup%20details.',
};

export const ADMIN_DEMO_CREDS = {
  email: 'admin@readytoscale.in',
  password: '12345678',
};

export const CONTACT_INFO = {
  phoneDisplay: '(+91) 9659245977',
  emailDisplay: 'info@readytoscale.in',
  company: 'Ready To Scale by Gentrobyte AI Labs',
  address:
    '9th floor, BLOCK D3, Manyata Tech Park Rd, Manayata Tech Park, Thanisandra, Bengaluru, Karnataka 560045',
  gst: '33DKUPP4601K1ZR',
};

export const BRANDS = [
  { name: 'Luna Boutique', sector: 'Fashion & Apparel' },
  { name: 'Urban Cart', sector: 'D2C Retail' },
  { name: 'Bloom Foods', sector: 'Organic Pantry' },
  { name: 'Kraft Lab', sector: 'Handmade Goods' },
  { name: 'Thrupthi Foods', sector: 'Regional Foods' },
];

export const METRICS = [
  { value: '100+', label: 'Active businesses', detail: 'Launched & selling online' },
  { value: '50K+', label: 'Orders processed', detail: 'Real-time checkout & sync' },
  { value: '99.9%', label: 'Platform uptime', detail: 'Managed cloud infrastructure' },
  { value: '24/7', label: 'Managed hosting', detail: 'SSL, monitoring & backups' },
];

export const PAIN_POINTS = [
  {
    title: 'Expensive custom development',
    detail: 'Months of agency retainers before accepting your very first order.',
  },
  {
    title: 'Ongoing technical maintenance',
    detail: 'Plugin conflicts, security patches, and unexpected downtime steal focus.',
  },
  {
    title: 'Fragmented software subscriptions',
    detail: 'Separate bills for storefront, inventory, analytics, SEO, and tracking.',
  },
  {
    title: 'Painful traffic scaling',
    detail: 'Slow checkouts and database bottlenecks whenever demand spikes.',
  },
  {
    title: 'Disconnected buyer updates',
    detail: 'Customers left guessing about payment confirmation and delivery status.',
  },
];

export const SOLUTION_PILLARS = [
  'Branded Storefront',
  'Admin Control Panel',
  'Customer Portal',
  'Custom Domain',
  'Inventory & Variants',
  'Live Order Tracking',
  'Payment Ready',
  'Revenue Analytics',
  'SEO Architecture',
  'Managed Hosting',
];

export const FEATURES = [
  {
    id: 'builder',
    title: 'Store Builder',
    description:
      'Launch a branded, mobile-first online storefront tailored to your identity without writing a line of code.',
    tag: 'No-Code',
  },
  {
    id: 'products',
    title: 'Product Management',
    description:
      'Organize products, weights, variants, categories, offers, and live stock counts from a single dashboard.',
    tag: 'Real-Time',
  },
  {
    id: 'orders',
    title: 'Live Order Tracking',
    description:
      'Track every order from cart to payment verification, packing, dispatch, and live doorstep updates.',
    tag: 'Live Sync',
  },
  {
    id: 'customers',
    title: 'Customer Management',
    description:
      'Keep shopper profiles, order history, repeat purchase insights, and saved addresses neatly unified.',
    tag: 'CRM Built-In',
  },
  {
    id: 'analytics',
    title: 'Analytics Dashboard',
    description:
      'Monitor revenue velocity, conversion rate, top SKUs, and inventory health with clear visual reports.',
    tag: 'Intelligence',
  },
  {
    id: 'seo',
    title: 'SEO & Performance',
    description:
      'Ship fast-loading pages with clean semantic metadata, structured schema, custom domains, and managed SSL.',
    tag: 'Discoverability',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Admin adds products',
    description: 'Upload images, pricing, variants, stock, and SEO metadata directly from the admin panel.',
  },
  {
    step: '02',
    title: 'Storefront updates',
    description: 'Every published product appears instantly in the customer catalog with responsive product pages.',
  },
  {
    step: '03',
    title: 'Customer places order',
    description: 'Shoppers configure variants, apply offers, add to bag, and complete checkout seamlessly.',
  },
  {
    step: '04',
    title: 'Admin manages dispatch',
    description: 'Orders arrive immediately in admin with payment status, shipping address, and fulfillment controls.',
  },
  {
    step: '05',
    title: 'Live buyer updates',
    description: 'Every status change updates the customer order tracker in real time from packing to delivery.',
  },
];

export const ANALYTICS_SERIES = [
  { day: 'Mon', revenue: 18400, orders: 42 },
  { day: 'Tue', revenue: 24900, orders: 58 },
  { day: 'Wed', revenue: 22100, orders: 51 },
  { day: 'Thu', revenue: 31800, orders: 74 },
  { day: 'Fri', revenue: 39200, orders: 91 },
  { day: 'Sat', revenue: 48600, orders: 112 },
  { day: 'Sun', revenue: 54300, orders: 128 },
];

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For brands launching their first serious online store',
    price: '₹6,999',
    cadence: 'per plan',
    highlighted: false,
    cta: 'Choose Starter',
    features: [
      'Up to 100 products',
      'Up to 1,000 orders a day',
      'Design customization available',
      'Managed hosting, storefront & admin panel',
      'Own custom domain & SSL ready',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'For fast-moving stores with higher daily order volume',
    price: '₹14,999',
    cadence: 'per plan',
    highlighted: true,
    badge: 'Most Popular',
    cta: 'Choose Growth',
    features: [
      'Up to 200 products',
      'Up to 5,000 orders a day',
      'Design customization available',
      'Full analytics & live order workflows',
      'Priority onboarding & SEO setup',
    ],
  },
  {
    id: 'scale',
    name: 'Scale',
    tagline: 'For brands ready for unlimited catalog and order growth',
    price: '₹24,999',
    cadence: 'per plan',
    highlighted: false,
    cta: 'Choose Scale',
    features: [
      'Unlimited products & variants',
      'Unlimited daily orders',
      'Design customization available',
      'Priority scaling & infrastructure support',
      'Dedicated performance monitoring',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Edition',
    tagline: 'For global supply operations and custom commerce architecture',
    price: 'Custom',
    cadence: 'tailored quote',
    highlighted: false,
    cta: 'Contact Sales',
    isContact: true,
    features: [
      'Worldwide supply & multi-region operations',
      'High-scale cloud architecture planning',
      'Bespoke UI, integrations & workflows',
      'Dedicated solution engineering consultation',
      'Custom SLA & 24/7 support channel',
    ],
  },
];

export const FAQS = [
  {
    q: 'What is Ready To Scale?',
    a: 'Ready To Scale is a complete eCommerce operating system that helps businesses launch an online store with a customer storefront, admin panel, product management, order management, payments, live delivery updates, analytics, SEO, and managed hosting.',
  },
  {
    q: 'Can I manage products and orders from one admin panel?',
    a: 'Yes. The admin panel lets you add products, update images, variants, pricing and stock counts, inspect customer orders, verify payment status, and push live delivery updates directly to buyers.',
  },
  {
    q: 'Does Ready To Scale include a customer portal?',
    a: 'Yes. Every store includes a dedicated, mobile-ready customer portal where shoppers can browse products, sign up, manage their cart, place orders, and track delivery status in real time.',
  },
  {
    q: 'Is design customization available?',
    a: 'Yes. Design customization is available across all Ready To Scale plans so your storefront, typography, colors, and product presentation seamlessly match your brand identity.',
  },
  {
    q: 'Does Ready To Scale support custom domain, hosting, and SEO?',
    a: 'Yes. Ready To Scale supports custom business domain setup, SSL security, fully managed cloud hosting, and SEO-ready storefront architecture out of the box.',
  },
  {
    q: 'How fast can we test the live workflow?',
    a: 'Browse the storefront directly, add a product via the interactive Admin ↔ Storefront simulator on the Platform page, or open the live external staging links with the provided demo credentials.',
  },
];

export const EDITORIAL_REVIEWS = [
  {
    id: 'er-1',
    quote:
      'Checkout is effortless and the live order status updates saved us dozens of "where is my parcel?" support messages every week.',
    author: 'Priya Subramanian',
    role: 'Founder, Luna Boutique',
    rating: 5,
  },
  {
    id: 'er-2',
    quote:
      'Product pages finally feel clean and trustworthy. Variant selection, clear pricing, and fast mobile loading lifted repeat orders almost immediately.',
    author: 'Siddharth Rao',
    role: 'Operations Lead, Thrupthi Foods',
    rating: 5,
  },
  {
    id: 'er-3',
    quote:
      'Everything from adding seasonal stock to confirming UPI orders and marking deliveries happens in one crisp workspace.',
    author: 'Meera Joshi',
    role: 'Co-founder, Kraft Lab',
    rating: 5,
  },
];
