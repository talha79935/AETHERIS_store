# AETHERIS E-Commerce: Quick Reference

## 🛒 Cart Flow Quick Start

### Using the Cart in Your Components

```jsx
import { useCart } from '@/lib/context/CartContext';

export default function MyComponent() {
  const cart = useCart();

  // Add item
  const handleAddToCart = () => {
    cart.addToCart(product, 1); // product object, quantity
  };

  // Remove item
  const handleRemove = () => {
    cart.removeFromCart(productId);
  };

  // Update quantity
  const handleUpdateQty = (newQty) => {
    cart.updateQuantity(productId, newQty);
  };

  // Toggle cart drawer
  const handleToggleCart = () => {
    cart.toggleCart();
  };

  return (
    <div>
      <p>Items: {cart.itemCount}</p>
      <p>Subtotal: ${cart.subtotal.toFixed(2)}</p>
      <p>Total: ${cart.total.toFixed(2)}</p>
      <button onClick={handleAddToCart}>Add</button>
      <button onClick={handleToggleCart}>View Cart</button>
    </div>
  );
}
```

### Cart Context API

```javascript
// All available methods and properties
cart.items                    // Array of cart items
cart.itemCount               // Total number of items (sum of quantities)
cart.subtotal                // Sum of all items × prices
cart.tax                      // Calculated tax (8%)
cart.shipping                // Calculated shipping cost
cart.total                    // Final amount to pay
cart.isOpen                   // Cart drawer open/close state

// Methods
cart.addToCart(product, quantity)           // Add or increment item
cart.removeFromCart(productId)              // Remove item completely
cart.updateQuantity(productId, quantity)    // Set exact quantity
cart.clearCart()                            // Empty entire cart
cart.toggleCart()                           // Show/hide drawer
```

---

## 🔍 Advanced Filtering Quick Start

### Filter Component Props

```jsx
import ProductFilter from '@/components/ProductFilter';

<ProductFilter 
  onFilterChange={(filteredProducts) => setProducts(filteredProducts)}
  products={allProducts}
/>
```

### Filter Logic

```javascript
// Price range: $0 - $1000
// Categories: extracted from product.tags
// Colors: 6 preset colors with visual swatches

// Example filter application:
const filtered = products.filter(product => {
  // Price check
  const priceMatch = product.price >= minPrice && product.price <= maxPrice;
  
  // Category check (ANY of selected categories)
  const categoryMatch = selectedCategories.length === 0 || 
    product.tags?.some(tag => selectedCategories.includes(tag));
  
  return priceMatch && categoryMatch;
});
```

### Add Custom Filter

```javascript
// In ProductFilter.js - Add new filter section:

{/* New Filter Type */}
<div className="mb-8 pb-6 border-b border-white/5">
  <h3 className="text-sm font-semibold text-white mb-4">New Filter</h3>
  {/* Add your filter UI here */}
</div>

// In applyFilters function:
const applyFilters = (price, categories, newFilter) => {
  const filtered = products.filter(product => {
    // ... existing checks ...
    const customMatch = newFilter.length === 0 || /* your logic */;
    return priceMatch && categoryMatch && customMatch;
  });
  onFilterChange(filtered);
};
```

---

## 🖼️ Image Gallery & Lazy Loading

### Product Card Image Rotation

```jsx
// Images auto-rotate on hover (800ms intervals)
const productImages = [
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
  'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop',
  'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=500&h=500&fit=crop',
];

// Automatic rotation on hover:
useEffect(() => {
  if (!isHovering) return;
  
  const interval = setInterval(() => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
  }, 800); // Rotate every 800ms

  return () => clearInterval(interval);
}, [isHovering]);
```

### Lazy Loading Images

```jsx
<img
  src={imageUrl}
  alt="Product name"
  loading="lazy"
  onLoad={() => setIsImageLoaded(true)}
/>

// Show placeholder while loading:
{!isImageLoaded && (
  <div className="absolute inset-0 bg-gradient-to-br from-[#1a1d25] to-[#252830]">
    {/* Placeholder content */}
  </div>
)}
```

### Product Showcase Gallery

```jsx
// Main image with thumbnails
<div className="relative aspect-square">
  <img src={images[selectedImageIndex]} alt="Main" />
</div>

{/* Thumbnails */}
<div className="flex gap-3">
  {thumbnails.map((thumb, i) => (
    <button
      onClick={() => setSelectedImageIndex(i)}
      className={selectedImageIndex === i ? 'selected' : ''}
    >
      <img src={thumb} alt={`Thumbnail ${i}`} />
    </button>
  ))}
</div>
```

---

## 📦 Product Data Structure

```javascript
const product = {
  id: 'prod-1',
  name: 'Product Name',
  slug: 'product-slug',
  price: 299.99,
  compareAtPrice: 399.99,        // Sale price if higher
  description: 'Full description',
  shortDescription: 'Brief description',
  sku: 'SKU-CODE',
  stock: 150,
  images: ['url1', 'url2'],
  tags: ['category', 'tag'],
  specs: {
    key1: 'value1',
    key2: 'value2'
  },
  rating: 4.8,
  reviewCount: 342,
  isFeatured: true
};
```

---

## 💰 Cart Helper Functions

```javascript
import { 
  calculateTotal,
  formatCurrency,
  isFreeShippingEligible,
  applyCoupon
} from '@/lib/utils/cartHelpers';

// Get all calculations
const { subtotal, tax, shipping, total } = calculateTotal(cartItems);

// Format for display
const price = formatCurrency(299.99);  // "$299.99"

// Check free shipping
if (isFreeShippingEligible(150)) {    // true (above $100)
  // Show "FREE SHIPPING"
}

// Apply coupon
const coupon = applyCoupon(100, 'WELCOME10');
console.log(coupon); // { discountAmount: 10, newSubtotal: 90, isValid: true }
```

---

## 🎨 Tailwind Classes Used

### Colors
```
Primary: #66FCF1 (cyan)
Secondary: #D4A843 (gold)
Background: #0B0C10 (dark)
Card: #1a1d25 (darker)
Text: #C5C6C7 (light)
```

### Component Classes
```jsx
// Container
<div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12" />

// Button
<button className="px-6 py-3 rounded-xl bg-[#66FCF1] text-black font-bold hover:shadow-[0_0_20px_rgba(102,252,241,0.4)]" />

// Card
<div className="bg-[#1a1d25] rounded-2xl border border-white/5 p-6" />

// Badge
<span className="bg-[#66FCF1]/10 text-[#66FCF1] px-3 py-1 rounded-full text-xs" />
```

---

## 🚀 Performance Tips

### Image Optimization
```javascript
// Use appropriate sizes
- Cards: 500×500px
- Thumbnails: 100×100px
- Full view: 800×800px

// Always use format=fit=crop for Unsplash
// Always include loading="lazy"
```

### Filtering Optimization
```javascript
// Memoize expensive filter operations
const memoizedFiltered = useMemo(() => {
  return applyFilters(products, filters);
}, [products, filters]);
```

### Cart Calculations
```javascript
// Pre-calculate instead of recalculating every render
const { subtotal, tax, shipping, total } = useMemo(
  () => calculateTotal(cart.items),
  [cart.items]
);
```

---

## 🔧 Customization Examples

### Change Tax Rate
```javascript
// In CartContext.js, line 61
const tax = subtotal * 0.10;  // 10% instead of 8%
```

### Adjust Shipping
```javascript
// In CartContext.js, line 62
const shipping = subtotal > 150 || subtotal === 0 ? 0 : 15.99;
// Now: free shipping over $150 (was $100) and costs $15.99 (was $12.99)
```

### Change Image Rotation Speed
```javascript
// In ProductCard.js, line 42
const interval = setInterval(() => {
  setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
}, 1000);  // Changed from 800ms to 1000ms (1 second)
```

### Add More Quick Filters
```javascript
// In ProductGallery.js, line 7
const QUICK_FILTERS = ['All', 'Audio', 'Wearables', 'Mobility', 'Accessories', 'Power', 'New Category'];
```

---

## 📱 Mobile Considerations

```jsx
// ProductFilter hides on mobile, shows on tablet+
<div className="hidden md:block">
  <ProductFilter ... />
</div>

// Image gallery is touch-friendly
<button 
  onClick={() => setSelectedImageIndex(index)}
  className="w-20 h-20 rounded-lg"  // Easy to tap
/>

// Cart drawer is full-width on mobile
<div className="w-full max-w-md">  // Mobile: 100%, Desktop: max-w-md
```

---

## 🐛 Common Issues & Solutions

### Cart doesn't persist
```javascript
// Make sure CartProvider wraps entire app
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
```

### Images not loading
```javascript
// Check URL is valid and accessible
// For Unsplash, format should be:
https://images.unsplash.com/photo-ID?w=500&h=500&fit=crop

// Verify CORS is enabled
// Check Network tab in DevTools
```

### Filters not working
```javascript
// Ensure product.tags is an array
// Check filter logic matches your data
// Verify onFilterChange callback is wired

// Debug:
console.log('Selected categories:', selectedCategories);
console.log('Product tags:', products[0].tags);
```

---

## 📊 Testing Checklist

- [ ] Add item to cart
- [ ] Verify subtotal updates correctly
- [ ] Remove item from cart
- [ ] Check total recalculates
- [ ] Adjust quantity
- [ ] Verify tax and shipping
- [ ] Filter by price
- [ ] Filter by category
- [ ] Combine multiple filters
- [ ] Reset filters
- [ ] Hover over product card
- [ ] See image rotation
- [ ] Click product images
- [ ] Lazy loading works
- [ ] Cart persists on refresh
- [ ] Mobile layout works
- [ ] Drawer opens/closes smoothly

---

## 🔗 Related Files

```
Core Files:
- lib/context/CartContext.js       // Cart state
- lib/utils/cartHelpers.js         // Cart utilities
- app/components/CartDrawer.js     // Cart UI
- app/components/ProductFilter.js  // Filter UI
- app/components/ProductCard.js    // Card with images
- app/components/ProductShowcase.js // Detail page

Integration:
- app/page.js                       // Home page
- app/shop/page.js                  // Shop page
- app/layout.js                     // App layout

Data:
- lib/db/schema.js                  // Product data

Documentation:
- IMPLEMENTATION_GUIDE.md           // Full documentation
- QUICK_REFERENCE.md                // This file
```

---

## 💡 Pro Tips

1. **Always validate product data** before passing to components
2. **Use lazy loading** for all images to improve performance
3. **Test filters** with various product combinations
4. **Monitor cart calculations** for accuracy with edge cases
5. **Use Framer Motion** for smooth, performant animations
6. **Cache filter results** to avoid recalculating on every render
7. **Set proper alt text** for all images (accessibility)
8. **Test responsive** on actual mobile devices

---

**Last Updated**: 2024
**Version**: 1.0
**Status**: Production Ready
