export const PRODUCTS = [
  {
    id: 'natural-dish-wash',
    name: 'Natural Dish Wash — Citrus Burst',
    category: 'Dish Care',
    badge: 'Bestseller',
    tagline: 'Plant-based grease cutting that stays gentle on hands.',
    description:
      'Eco-friendly, plant-based dishwashing liquid formulated to cut through stubborn kitchen grease and food residue. Free from harsh synthetic chemicals, parabens, and artificial dyes.',
    rating: 4.8,
    reviewCount: 142,
    deliveryEta: 'Tomorrow',
    highlights: [
      '100% biodegradable plant-derived surfactants',
      'Zero parabens, phosphates, or synthetic dyes',
      'pH-balanced formula gentle on everyday hands',
    ],
    specs: [
      { label: 'Brand', value: 'Ready to Scale' },
      { label: 'Form', value: 'Concentrated Liquid Gel' },
      { label: 'Fragrance', value: 'Natural Cold-Pressed Citrus' },
      { label: 'Safety', value: 'Paraben & Phosphate Free' },
      { label: 'Origin', value: 'Bengaluru, India' },
    ],
    weights: [
      { id: '250g', label: '250g', subtitle: 'Starter Bottle', price: 50, mrp: 60 },
      {
        id: '500g',
        label: '500g',
        subtitle: 'Value Pack',
        price: 95,
        mrp: 115,
        savingsLabel: 'Save ₹5',
      },
    ],
  },
  {
    id: 'dish-wash-twin-combo',
    name: 'Natural Dish Wash — Twin Value Pack (2 × 500g)',
    category: 'Bundles',
    badge: 'Top Rated',
    tagline: 'Double 500g value packs for busy family kitchens.',
    description:
      'Stock up and save with two 500g packs of our plant-based Citrus Burst Natural Dish Wash. Built for daily Indian cooking grease, steel utensils, and non-stick cookware.',
    rating: 4.9,
    reviewCount: 86,
    deliveryEta: 'Tomorrow',
    highlights: [
      '1 kg total plant-based cleaning power',
      'Saves ₹15 over single-pack purchase',
      'Safe for baby bottles, steel, and ceramic cookware',
    ],
    specs: [
      { label: 'Brand', value: 'Ready to Scale' },
      { label: 'Net Quantity', value: '1000g (2 × 500g)' },
      { label: 'Fragrance', value: 'Natural Citrus' },
      { label: 'Skin Safe', value: 'Yes, pH-Balanced' },
    ],
    weights: [{ id: '1kg', label: '2 × 500g', subtitle: 'Family Combo', price: 175, mrp: 210 }],
  },
  {
    id: 'dish-wash-refill-1l',
    name: 'Natural Dish Wash — Eco Refill Pouch (1 Litre)',
    category: 'Refills',
    badge: 'Eco Saver',
    tagline: '70% less plastic refill pouch for your existing dispenser.',
    description:
      'Refill your kitchen pump bottle effortlessly while reducing single-use plastic waste. Same concentrated biodegradable formula at a lower per-ml cost.',
    rating: 4.7,
    reviewCount: 64,
    deliveryEta: 'In 2 days',
    highlights: [
      '70% lower plastic footprint than rigid bottles',
      'Easy-pour spout with resealable cap',
      'Concentrated formula lasts up to 8 weeks',
    ],
    specs: [
      { label: 'Brand', value: 'Ready to Scale' },
      { label: 'Net Volume', value: '1000 ml' },
      { label: 'Packaging', value: 'Recyclable Spout Pouch' },
      { label: 'Formula', value: 'Plant-Based Concentrate' },
    ],
    weights: [{ id: '1l', label: '1L Pouch', subtitle: 'Eco Refill', price: 169, mrp: 199 }],
  },
  {
    id: 'kitchen-surface-spray',
    name: 'Plant-Based Kitchen Counter & Stove Cleaner',
    category: 'Dish Care',
    badge: 'New Arrival',
    tagline: 'Streak-free botanical mist for granite, steel, and hobs.',
    description:
      'Quick-action plant-derived kitchen degreaser spray that lifts cooking oil splatters from countertops, chimneys, and stovetops without ammonia fumes.',
    rating: 4.6,
    reviewCount: 39,
    deliveryEta: 'Tomorrow',
    highlights: [
      'Food-surface safe botanical actives',
      'Zero ammonia or harsh synthetic solvents',
      'Fresh lemongrass & citrus aroma',
    ],
    specs: [
      { label: 'Brand', value: 'Ready to Scale' },
      { label: 'Volume', value: '500 ml Trigger Spray' },
      { label: 'Suitable For', value: 'Granite, Quartz, Stainless Steel' },
      { label: 'Fumes', value: 'Ammonia-Free' },
    ],
    weights: [{ id: '500ml', label: '500ml', subtitle: 'Spray Bottle', price: 129, mrp: 149 }],
  },
  {
    id: 'coir-scrub-pack',
    name: 'Natural Coconut Coir & Sisal Dish Scrubbers (Pack of 3)',
    category: 'Accessories',
    badge: 'Plastic-Free',
    tagline: 'Compostable non-scratch scrub pads for daily dishwashing.',
    description:
      'Hand-stitched coconut coir and natural sisal scrubbers that tackle baked-on food without scratching non-stick pans or shedding microplastics into drains.',
    rating: 4.5,
    reviewCount: 51,
    deliveryEta: 'In 2 days',
    highlights: [
      '100% plastic-free & home compostable',
      'Safe on cast iron, steel, and non-stick surfaces',
      'Quick-drying breathable plant fiber weave',
    ],
    specs: [
      { label: 'Brand', value: 'Ready to Scale' },
      { label: 'Pack Count', value: '3 Scrubbers' },
      { label: 'Material', value: 'Coconut Coir & Sisal Fiber' },
      { label: 'Disposal', value: 'Biodegradable' },
    ],
    weights: [{ id: '3pack', label: 'Pack of 3', subtitle: 'Zero Plastic', price: 89, mrp: 110 }],
  },
  {
    id: 'starter-kitchen-bundle',
    name: 'Complete Eco Kitchen Starter Kit (3-in-1 Bundle)',
    category: 'Bundles',
    badge: 'Combo Deal',
    tagline: 'Dish Wash 500g + Counter Spray 500ml + 3 Coir Scrubbers.',
    description:
      'Everything needed to switch your kitchen to plant-based, toxin-free cleaning in one value bundle—qualifies immediately for Free Delivery.',
    rating: 4.9,
    reviewCount: 73,
    deliveryEta: 'Tomorrow',
    highlights: [
      'Includes Dish Wash 500g, Counter Spray & 3 Scrubbers',
      'Instant Free Delivery unlocked (₹299)',
      'Save ₹60 compared to buying individually',
    ],
    specs: [
      { label: 'Brand', value: 'Ready to Scale' },
      { label: 'Items Included', value: '3 Full-Size Essentials' },
      { label: 'Delivery', value: 'Free Express Dispatch' },
    ],
    weights: [{ id: 'bundle', label: '3-Piece Kit', subtitle: 'Free Delivery', price: 299, mrp: 359 }],
  },
];

export const CATEGORIES = ['All', 'Dish Care', 'Refills', 'Bundles', 'Accessories'];

export const PROMO_SLIDES = [
  {
    id: 'slide-dishwash',
    tag: 'FLAGSHIP BESTSELLER',
    title: 'Natural Dish Wash starting at ₹50',
    subtitle: 'Plant-based citrus grease-cutter — zero parabens, gentle on hands.',
    cta: 'Shop Dish Care',
    targetCategory: 'Dish Care',
    productId: 'natural-dish-wash',
  },
  {
    id: 'slide-bundle',
    tag: 'FREE DELIVERY UNLOCKED',
    title: 'Complete Eco Kitchen Bundle at ₹299',
    subtitle: 'Dish Wash 500g + Counter Spray + 3 Coir Scrubbers — Save ₹60 today.',
    cta: 'Explore Bundles',
    targetCategory: 'Bundles',
    productId: 'starter-kitchen-bundle',
  },
  {
    id: 'slide-refill',
    tag: '70% LESS PLASTIC',
    title: '1L Concentrate Refill Pouch at ₹169',
    subtitle: 'Top up your bottle at home and cut down single-use plastic waste.',
    cta: 'Shop Refills',
    targetCategory: 'Refills',
    productId: 'dish-wash-refill-1l',
  },
];

export const TRUST_PILLARS = [
  {
    id: 'plant-based',
    title: 'Plant-Derived Actives',
    description: 'Formulated from renewable botanical cleansers that break down grease naturally.',
  },
  {
    id: 'skin-gentle',
    title: 'Gentle on Skin',
    description: 'Free from SLS, parabens, and harsh bleaching agents for everyday dishwashing.',
  },
  {
    id: 'registered',
    title: 'Verified & Compliant',
    description: 'FSSAI and Karnataka Professional Tax registered for transparent, dependable commerce.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'pt-form4',
    title: 'Karnataka Professional Tax Enrollment',
    authority: 'Commercial Taxes Department · Form 4',
    reference: 'Verified Active Enrollment (FY 2025–2026)',
    location: 'Bengaluru, Karnataka',
    summary:
      'Registered business entity enrolled under the Karnataka Tax on Professions, Trades, Callings and Employments Act, 1976. Sensitive personal identifiers are masked in public previews.',
  },
  {
    id: 'fssai',
    title: 'FSSAI State Registration',
    authority: 'Food Safety & Standards Authority of India (FoSCoS)',
    reference: 'Karnataka State Retail & Trade Filing',
    location: 'Vijayanagara, Bengaluru 560023',
    summary:
      'Active regulatory filing recorded on the FoSCoS portal for retail and trade operations in Bengaluru, Karnataka.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'studio-bottle',
    title: 'Small-Batch Botanical Blending',
    caption: 'Formulated without synthetic thickeners or artificial fragrances.',
    variant: 'formulation',
  },
  {
    id: 'citrus-extract',
    title: 'Natural Citrus Essential Oils',
    caption: 'Fresh, clean aroma derived from cold-pressed citrus peel.',
    variant: 'citrus',
  },
  {
    id: 'eco-packaging',
    title: 'Recyclable Refill-Ready Packs',
    caption: 'Available in 250g everyday bottles, 500g tubs, and 1L pouches.',
    variant: 'packaging',
  },
];

export const REVIEWS = [
  {
    id: 'rev-1',
    name: 'Ananya Rao',
    city: 'Bengaluru',
    rating: 5,
    verified: true,
    title: 'Cuts oil without drying hands',
    comment:
      'Cuts through oil on steel pans easily without leaving that chemical smell or drying out my hands.',
  },
  {
    id: 'rev-2',
    name: 'Karthik Menon',
    city: 'Mysuru',
    rating: 5,
    verified: true,
    title: 'Great lather and easy rinse',
    comment:
      'Switched to the 500g pack last month. A few drops lather cleanly and rinse off much faster than store brands.',
  },
  {
    id: 'rev-3',
    name: 'Priya Nair',
    city: 'Bengaluru',
    rating: 4,
    verified: true,
    title: 'Mild citrus scent & honest price',
    comment:
      'Very mild citrus scent and great value at ₹50 for 250g. Ordered the 1L refill pouch this week.',
  },
];
