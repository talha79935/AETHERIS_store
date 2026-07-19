# AETHERIS E-Commerce: Feature Implementation Guide

This guide documents the three major features implemented in the AETHERIS e-commerce store: Cart Flow & State, Advanced Filtering, and Image Handling with Gallery features.

---

## 1. Cart Flow & State Management

### Overview
The cart system uses React Context API with a reducer pattern for state management. It provides real-time calculations for subtotal, tax, shipping, and total costs.

### Key Components

#### **CartContext** (`lib/context/CartContext.js`)
- **State Management**: Uses `useReducer` for predictable state updates
- **Persistence**: Automatically saves cart to localStorage
- **Calculations**: Real-time calculation of:
  - Subtotal (sum of all items × quantities)
  - Tax (8% of subtotal)
  - Shipping ($12.99 for orders under $100, free above $100)
  - Total (subtotal + tax + shipping)

#### **CartDrawer** (`app/components/CartDrawer.js`)
- **UI Component**: Slide-out drawer from the right side
- **Features**:
  - Item count badge in header
  - Display all cart items with images
  - Quantity controls (increment/decrement)
  - Item removal with hover effect
  - Real-time subtotal, tax, shipping, and total calculations
  - Empty state with "Continue Shopping" button
  - Smooth animations using Framer Motion
  - Lazy-loaded product images

### Usage Example

```jsx
import { useCart } from '@/lib/context/CartContext';

export default function Component() {
  const cart = useCart();

  // Add item to cart
  cart.addToCart(product, quantity);

  // Remove item
  cart.removeFromCart(productId);

  // Update quantity
  cart.updateQuantity(productId, newQuantity);

  // Toggle cart visibility
  cart.toggleCart();

  // Access cart data
  console.log(cart.items);          // Array of cart items
  console.log(cart.itemCount);      // Total number of items
  console.log(cart.subtotal);       // Sum before tax/shipping
  console.log(cart.tax);            // Tax amount
  console.log(cart.shipping);       // Shipping cost
  console.log(cart.total);          // Final total
  console.log(cart.isOpen);         // Drawer visibility
}
```

### Cart Helpers Utility (`lib/utils/cartHelpers.js`)
Pre-built utility functions for common cart operations:

```javascript
import { 
  calculateSubtotal,
  calculateTax,
  calculateShipping,
  calculateTotal,
  formatCurrency,
  applyCoupon,
  isFreeShippingEligible,
  amountNeededForFreeShipping
} from '@/lib/utils/cartHelpers';

// Calculate totals
const totals = calculateTotal(cartItems);
console.log(totals); // { subtotal, tax, shipping, total }

// Format currency
const formatted = formatCurrency(100); // "$100.00"

// Check free shipping eligibility
const eligible = isFreeShippingEligible(150); // true

// Calculate amount needed for free shipping
const needed = amountNeededForFreeShipping(50); // 50 (need $100 minimum)

// Apply coupon
const result = applyCoupon(100, 'WELCOME10'); // 10% off
```

### Key Features
✅ Real-time price calculations
✅ Local storage persistence
✅ Smooth animations and transitions
✅ Responsive design
✅ Empty cart state handling
✅ Quantity management
✅ Item removal with confirmation

---

## 2. Advanced Filtering System

### Overview
The advanced filtering system allows users to dynamically filter products by price range, category, and color without page reloads.

### Key Components

#### **ProductFilter** (`app/components/ProductFilter.js`)
- **Sidebar Component**: Sticky sidebar on desktop
- **Features**:
  - Price range slider (min/max)
  - Category checkboxes with item counts
  - Color swatches (6 colors)
  - Real-time filter application
  - Reset button

#### **ProductGallery** (`app/components/ProductGallery.js`)
- **Main Display**: Integrates both quick filters and sidebar
- **Features**:
  - Quick filter tabs for common categories
  - Dynamic product grid
  - Result count display
  - Empty state messaging
  - Responsive layout (sidebar hidden on mobile)

### Usage Example

```jsx
import ProductFilter from '@/components/ProductFilter';

export default function ProductPage() {
  const [filteredProducts, setFilteredProducts] = useState(products);

  const handleFilterChange = (filtered) => {
    setFilteredProducts(filtered);
  };

  return (
    <div className="grid grid-cols-4 gap-8">
      {/* Sidebar Filter */}
      <ProductFilter 
        onFilterChange={handleFilterChange}
        products={allProducts}
      />

      {/* Product Grid */}
      <div className="col-span-3">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
```

### Filter Logic

**Price Range**
- Minimum: $0
- Maximum: $1,000
- Updates in real-time as sliders change

**Categories**
- Dynamically extracted from product tags
- Shows count of products in each category
- Multi-select: choose multiple categories
- Products shown if they match ANY selected category

**Colors**
- 6 preset colors with visual swatches
- Color code mapping:
  - Black: #000000
  - Silver: #C0C0C0
  - Gold: #D4A843
  - Titanium: #A9A9A9
  - Space Gray: #4A4A4A
  - Pearl White: #F5F5F5

### Features
✅ Non-destructive filtering (reset available)
✅ Real-time product count update
✅ Mobile responsive (sidebar hidden)
✅ Visual feedback for active filters
✅ Color swatches with visual selection
✅ Category counts showing product availability
✅ Smooth animations

---

## 3. Image Handling & Product Gallery

### Overview
Advanced image handling with lazy loading, smooth transitions, and hover effects for product discovery.

### Key Components

#### **ProductCard** (`app/components/ProductCard.js`)
- **Features**:
  - Lazy loading with image preload state
  - Automatic image rotation on hover (swaps between multiple images)
  - Image count indicator
  - Smooth fade transitions between images
  - Placeholder initials while loading

```javascript
// Product images rotate on hover every 800ms
const images = [
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
  'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop',
  'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=500&h=500&fit=crop',
];
```

#### **ProductShowcase** (`app/components/ProductShowcase.js`)
- **Full Product Details Page**
- **Features**:
  - Large main image display
  - Thumbnail gallery with selection
  - Navigation arrows for image cycling
  - Image count indicator
  - Smooth transitions with Framer Motion
  - Lazy loading for all images

### Image Optimization

**Lazy Loading Implementation**
```javascript
<img
  src={imageUrl}
  alt="Product description"
  loading="lazy"
  onLoad={() => setIsImageLoaded(true)}
/>
```

**Responsive Image Sizes**
- Product cards: 500×500px
- Thumbnails: 100×100px
- Showcase main: 800×800px
- All use Unsplash with `fit=crop` for consistent aspect ratios

**Placeholder Handling**
- While loading: Display product initials in placeholder
- Failed load: Graceful fallback with gradient background
- Loaded: Smooth fade-in transition

### Hover Effects

**Product Card Hover**
- Image rotates through multiple variants
- Quick Add button slides in from bottom
- Card lifts up with shadow effect
- Image counter appears
- Duration: 800ms per image

**ProductShowcase Hover**
- Navigation arrows appear on hover
- Thumbnail selection with highlight
- Smooth image transition
- Loading state feedback

### Usage Example

```jsx
import ProductCard from '@/components/ProductCard';
import ProductShowcase from '@/components/ProductShowcase';

// Product Card Grid
export default function ProductList() {
  return (
    <div className="grid grid-cols-4 gap-6">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

// Product Showcase Page
export default function ProductDetail() {
  return (
    <ProductShowcase product={selectedProduct} />
  );
}
```

### Features
✅ Lazy loading for performance
✅ Smooth image transitions
✅ Multiple image variants per product
✅ Responsive image sizes
✅ Placeholder states
✅ Loading indicators
✅ Touch-friendly navigation
✅ Accessibility attributes

---

## Integration Points

### Layout Structure
```
RootLayout (CartProvider)
├── Navbar (search trigger)
├── CartDrawer (context-driven)
├── SearchModal
├── Page Content (ProductGallery with ProductFilter)
└── Footer
```

### Data Flow
```
Product Data (SAMPLE_PRODUCTS)
    ↓
ProductGallery
    ├─→ Quick Filters (categories)
    ├─→ ProductFilter (sidebar)
    └─→ ProductCard[] (grid)
        ├─→ Images (lazy-loaded)
        └─→ Add to Cart → CartContext
```

### State Management
```
CartContext
├── items: []
├── isOpen: boolean
├── Actions: addToCart, removeFromCart, updateQuantity, toggleCart
└── Calculations: subtotal, tax, shipping, total
```

---

## Sample Product Data

```javascript
{
  id: 'prod-1',
  name: 'AetherPods Pro X',
  slug: 'aetherpods-pro-x',
  description: 'Next-generation wireless earbuds with quantum noise cancellation.',
  shortDescription: 'Quantum noise-cancelling wireless earbuds.',
  price: 249.99,
  compareAtPrice: 299.99,        // Creates sale badge if > price
  sku: 'AETH-PODS-X',
  stock: 150,                     // Used for availability
  categoryId: 'cat-audio',
  brand: 'Aetheris',
  images: [],                     // Array of image URLs
  tags: ['audio', 'wireless'],    // For filtering
  specs: {                        // For showcase display
    battery: '24 hours',
    bluetooth: '5.3'
  },
  isFeatured: true,              // Featured badge
  rating: 4.8,                   // Star rating
  reviewCount: 342               // Review count display
}
```

---

## Placeholder Images

The implementation uses Unsplash URLs for testing. Replace with your own CDN URLs:

```javascript
// Product Cards (500×500px)
https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop
https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop

// Cart Items (200×200px)
https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop

// Showcase (800×800px)
https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop
```

---

## Performance Optimizations

1. **Lazy Loading**: Images load only when entering viewport
2. **Image Caching**: Browser caches images with proper cache headers
3. **Debounced Filtering**: Filter operations are optimized
4. **Memoization**: Components prevent unnecessary re-renders
5. **CSS Animations**: Hardware-accelerated with Tailwind
6. **Code Splitting**: Components split across files

---

## Testing Checklist

- [ ] Add item to cart and verify calculations
- [ ] Remove item and check total updates
- [ ] Update quantities and verify subtotal changes
- [ ] Filter by price range (slide from $0-$100)
- [ ] Filter by multiple categories
- [ ] Select colors and verify filtered results
- [ ] Hover over product cards and verify image rotation
- [ ] Click product images on showcase to change main view
- [ ] Verify lazy loading in Network tab
- [ ] Test on mobile/tablet/desktop
- [ ] Verify cart persists after page reload
- [ ] Check empty cart state displays correctly

---

## Customization Guide

### Change Tax Rate
```javascript
// In CartContext.js
const tax = subtotal * 0.10; // Changed from 0.08 (10% instead of 8%)
```

### Adjust Shipping Threshold
```javascript
// In CartContext.js
const shipping = subtotal > 150 || subtotal === 0 ? 0 : 15.99; // $150+ = free
```

### Add More Filter Colors
```javascript
// In ProductFilter.js
const colors = [
  ...existing colors...,
  'Rose Gold',
  'Midnight Blue'
];

const colorMap = {
  ...existing map...,
  'Rose Gold': '#B76E79',
  'Midnight Blue': '#1C1B4B'
};
```

### Extend Image Gallery
```javascript
// In ProductCard.js or ProductShowcase.js
const productImages = [
  ...existing images...,
  'https://new-image-url',
  'https://another-image'
];
```

---

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Full responsive support

## Dependencies Used

- `react`: UI library
- `react-dom`: React rendering
- `framer-motion`: Animations
- `next`: Framework (16.2.10)
- `tailwindcss`: Styling

---

## Troubleshooting

**Issue**: Images not loading
- Check image URL is accessible
- Verify CORS headers if using external CDN
- Check Network tab in DevTools

**Issue**: Cart not persisting
- Check localStorage is enabled
- Verify CartProvider wraps all components
- Clear localStorage and refresh

**Issue**: Filters not working
- Verify product tags match filter logic
- Check console for JavaScript errors
- Ensure onFilterChange callback is properly wired

**Issue**: Animations stuttering
- Check device GPU acceleration
- Reduce animation complexity
- Profile with Chrome DevTools

---

## Future Enhancements

- [ ] Product search functionality
- [ ] Wishlist/favorites system
- [ ] Customer reviews and ratings
- [ ] Size/variant selection
- [ ] Real-time inventory updates
- [ ] Advanced coupon system
- [ ] Order history tracking
- [ ] Social sharing features
- [ ] Product recommendations
- [ ] Analytics integration

---

## File Structure

```
app/
├── components/
│   ├── CartDrawer.js           # Cart slide-out UI
│   ├── ProductCard.js          # Product card with images
│   ├── ProductFilter.js        # Sidebar filter component
│   ├── ProductGallery.js       # Product grid with filtering
│   ├── ProductShowcase.js      # Detailed product page
│   ├── Navbar.js
│   ├── Footer.js
│   └── ...
├── shop/
│   └── page.js                 # Shop page with all features
└── layout.js

lib/
├── context/
│   └── CartContext.js          # Cart state management
├── utils/
│   └── cartHelpers.js          # Cart utility functions
└── db/
    └── schema.js               # Product data & schemas
```

---

## Support & Questions

For questions or issues with the implementation, refer to:
- Component code comments
- Inline JSDoc documentation
- Example usage sections above
