/**
 * Database Schema for Aetheris
 * This is a documentation/mock schema of the database structure.
 */

export const UsersSchema = {
  id: 'uuid',
  email: 'string (unique)',
  name: 'string',
  password_hash: 'string',
  avatar_url: 'string (optional)',
  created_at: 'timestamp',
  updated_at: 'timestamp'
};

export const ProductsSchema = {
  id: 'uuid',
  name: 'string',
  slug: 'string (unique)',
  description: 'text',
  short_description: 'string',
  price: 'decimal',
  compare_at_price: 'decimal (optional)',
  sku: 'string',
  stock_quantity: 'integer',
  category_id: 'uuid',
  brand: 'string',
  images: 'array of strings',
  tags: 'array of strings',
  specs: 'json',
  is_featured: 'boolean',
  is_active: 'boolean',
  created_at: 'timestamp',
  updated_at: 'timestamp'
};

export const CategoriesSchema = {
  id: 'uuid',
  name: 'string',
  slug: 'string (unique)',
  description: 'text',
  image_url: 'string',
  parent_id: 'uuid (optional)',
  display_order: 'integer'
};

export const OrdersSchema = {
  id: 'uuid',
  user_id: 'uuid',
  status: 'enum (pending, processing, shipped, delivered, cancelled)',
  subtotal: 'decimal',
  tax: 'decimal',
  shipping_cost: 'decimal',
  total: 'decimal',
  shipping_address: 'json',
  billing_address: 'json',
  payment_method: 'string',
  payment_status: 'enum (pending, paid, failed, refunded)',
  tracking_number: 'string (optional)',
  created_at: 'timestamp',
  updated_at: 'timestamp'
};

export const OrderItemsSchema = {
  id: 'uuid',
  order_id: 'uuid',
  product_id: 'uuid',
  quantity: 'integer',
  unit_price: 'decimal',
  total_price: 'decimal'
};

export const CartItemsSchema = {
  id: 'uuid',
  user_id: 'uuid (optional)',
  session_id: 'string (optional)',
  product_id: 'uuid',
  quantity: 'integer',
  created_at: 'timestamp'
};

export const ReviewsSchema = {
  id: 'uuid',
  user_id: 'uuid',
  product_id: 'uuid',
  rating: 'integer (1-5)',
  title: 'string',
  body: 'text',
  is_verified: 'boolean',
  created_at: 'timestamp'
};

export const SAMPLE_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'AetherPods Pro X',
    slug: 'aetherpods-pro-x',
    description: 'Next-generation wireless earbuds with quantum noise cancellation and spatial audio processing. Experience sound like never before.',
    short_description: 'Quantum noise-cancelling wireless earbuds.',
    price: 249.99,
    compareAtPrice: 299.99,
    sku: 'AETH-PODS-X',
    stock: 150,
    categoryId: 'cat-audio',
    brand: 'Aetheris',
    images: ['/products/aetherpods-1.jpg', '/products/aetherpods-2.jpg'],
    tags: ['audio', 'wireless', 'earbuds', 'new'],
    specs: { battery: '24 hours', bluetooth: '5.3', driver: '12mm Graphene' },
    isFeatured: true,
    rating: 4.8,
    reviewCount: 342
  },
  {
    id: 'prod-2',
    name: 'Nexus Phantom',
    slug: 'nexus-phantom',
    description: 'A holographic smartwatch that projects interfaces onto your wrist. Features advanced biometric sensors and AI integration.',
    short_description: 'Holographic smartwatch with AI integration.',
    price: 399.99,
    compareAtPrice: 449.99,
    sku: 'NEX-PHANTOM',
    stock: 85,
    categoryId: 'cat-wearables',
    brand: 'Aetheris',
    images: ['/products/phantom-1.jpg', '/products/phantom-2.jpg'],
    tags: ['wearables', 'smartwatch', 'holographic'],
    specs: { display: 'Holo-Projection', battery: '72 hours', waterproof: '10ATM' },
    isFeatured: true,
    rating: 4.9,
    reviewCount: 218
  },
  {
    id: 'prod-3',
    name: 'Prism AR Glasses',
    slug: 'prism-ar-glasses',
    description: 'Lightweight augmented reality glasses that seamlessly blend digital information with the physical world.',
    short_description: 'Lightweight augmented reality glasses.',
    price: 599.99,
    compareAtPrice: null,
    sku: 'PRISM-AR',
    stock: 45,
    categoryId: 'cat-wearables',
    brand: 'Aetheris',
    images: ['/products/prism-1.jpg', '/products/prism-2.jpg'],
    tags: ['ar', 'glasses', 'future'],
    specs: { weight: '85g', fov: '120 degrees', resolution: '4K per eye' },
    isFeatured: true,
    rating: 4.7,
    reviewCount: 156
  },
  {
    id: 'prod-4',
    name: 'Volt E-Scooter Pro',
    slug: 'volt-escooter-pro',
    description: 'Aerodynamic electric scooter with kinetic energy recovery system and solid-state batteries for ultimate range.',
    short_description: 'Aerodynamic electric scooter with KERS.',
    price: 899.99,
    compareAtPrice: 999.99,
    sku: 'VOLT-ESC',
    stock: 20,
    categoryId: 'cat-mobility',
    brand: 'Aetheris',
    images: ['/products/volt-1.jpg', '/products/volt-2.jpg'],
    tags: ['mobility', 'scooter', 'electric'],
    specs: { topSpeed: '30 mph', range: '45 miles', weight: '28 lbs' },
    isFeatured: false,
    rating: 4.6,
    reviewCount: 89
  },
  {
    id: 'prod-5',
    name: 'Quantum Powerbank',
    slug: 'quantum-powerbank',
    description: 'Ultra-high capacity portable charger utilizing graphene supercapacitors for lightning-fast recharge times.',
    short_description: 'Ultra-high capacity graphene powerbank.',
    price: 129.99,
    compareAtPrice: 149.99,
    sku: 'QUANTUM-PB',
    stock: 300,
    categoryId: 'cat-power',
    brand: 'Aetheris',
    images: ['/products/quantum-1.jpg', '/products/quantum-2.jpg'],
    tags: ['power', 'charging', 'portable'],
    specs: { capacity: '30,000 mAh', output: '100W USB-C PD', rechargeTime: '30 mins' },
    isFeatured: true,
    rating: 4.9,
    reviewCount: 512
  },
  {
    id: 'prod-6',
    name: 'Titan Laptop Stand',
    slug: 'titan-laptop-stand',
    description: 'Precision-milled aerospace-grade aluminum laptop stand with active cooling channels and RGB underglow.',
    short_description: 'Aerospace-grade aluminum laptop stand.',
    price: 89.99,
    compareAtPrice: null,
    sku: 'TITAN-STAND',
    stock: 210,
    categoryId: 'cat-accessories',
    brand: 'Aetheris',
    images: ['/products/titan-1.jpg', '/products/titan-2.jpg'],
    tags: ['accessories', 'stand', 'workspace'],
    specs: { material: 'Aluminum 7075', weight: '1.2 lbs', compatibility: '11" to 17" laptops' },
    isFeatured: false,
    rating: 4.5,
    reviewCount: 124
  },
  {
    id: 'prod-7',
    name: 'Eclipse Wireless Charger',
    slug: 'eclipse-wireless-charger',
    description: 'Levitating wireless charging base that charges devices through magnetic resonance while they float above it.',
    short_description: 'Levitating magnetic resonance charger.',
    price: 179.99,
    compareAtPrice: 199.99,
    sku: 'ECLIPSE-CHG',
    stock: 65,
    categoryId: 'cat-power',
    brand: 'Aetheris',
    images: ['/products/eclipse-1.jpg', '/products/eclipse-2.jpg'],
    tags: ['power', 'charging', 'wireless', 'innovative'],
    specs: { output: '30W Max', compatibility: 'Qi-enabled devices', levitationHeight: '20mm' },
    isFeatured: true,
    rating: 4.4,
    reviewCount: 76
  },
  {
    id: 'prod-8',
    name: 'Helix USB-C Hub',
    slug: 'helix-usbc-hub',
    description: '12-in-1 modular USB-C hub with a transparent casing and liquid cooling for sustained high-speed data transfer.',
    short_description: '12-in-1 modular liquid-cooled USB-C hub.',
    price: 149.99,
    compareAtPrice: 169.99,
    sku: 'HELIX-HUB',
    stock: 140,
    categoryId: 'cat-accessories',
    brand: 'Aetheris',
    images: ['/products/helix-1.jpg', '/products/helix-2.jpg'],
    tags: ['accessories', 'hub', 'usb-c'],
    specs: { ports: '12', bandwidth: '40Gbps', cooling: 'Passive liquid loop' },
    isFeatured: false,
    rating: 4.7,
    reviewCount: 198
  }
];
