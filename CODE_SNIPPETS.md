# AETHERIS E-Commerce: Ready-to-Use Code Snippets

Copy and paste these code blocks to extend functionality or create new features.

---

## 1. Cart-Related Snippets

### Display Cart Summary Widget

```jsx
'use client';

import { useCart } from '@/lib/context/CartContext';
import { formatCurrency } from '@/lib/utils/cartHelpers';

export default function CartSummaryWidget() {
  const cart = useCart();

  return (
    <div className="bg-[#1a1d25] rounded-lg p-4 border border-white/5">
      <h3 className="text-white font-semibold mb-4">Order Summary</h3>
      
      <div className="space-y-2 text-sm mb-4">
        <div className="flex justify-between text-[#C5C6C7]/60">
          <span>Subtotal ({cart.itemCount} items)</span>
          <span>{formatCurrency(cart.subtotal)}</span>
        </div>
        
        <div className="flex justify-between text-[#C5C6C7]/60">
          <span>Tax (8%)</span>
          <span>{formatCurrency(cart.tax)}</span>
        </div>
        
        <div className="flex justify-between text-[#C5C6C7]/60">
          <span>Shipping</span>
          <span>{cart.shipping === 0 ? 'FREE' : formatCurrency(cart.shipping)}</span>
        </div>
        
        <div className="border-t border-white/10 pt-2 flex justify-between text-white font-bold">
          <span>Total</span>
          <span>{formatCurrency(cart.total)}</span>
        </div>
      </div>

      <button 
        onClick={() => cart.toggleCart()}
        className="w-full px-4 py-2 bg-[#66FCF1] text-black rounded-lg font-semibold hover:bg-[#45e8d9] transition-colors"
      >
        View Cart ({cart.itemCount})
      </button>
    </div>
  );
}
```

### Cart Item Counter Badge

```jsx
'use client';

import { useCart } from '@/lib/context/CartContext';

export default function CartBadge() {
  const cart = useCart();

  return (
    <div className="relative inline-block cursor-pointer" onClick={() => cart.toggleCart()}>
      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
      
      {/* Badge */}
      <span className="absolute -top-2 -right-2 bg-[#66FCF1] text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
        {cart.itemCount}
      </span>
    </div>
  );
}
```

### Mini Cart Dropdown

```jsx
'use client';

import { useCart } from '@/lib/context/CartContext';
import { formatCurrency } from '@/lib/utils/cartHelpers';

export default function MiniCart() {
  const cart = useCart();

  return (
    <div className="w-80 bg-[#13151a] rounded-lg border border-white/5 shadow-lg">
      {/* Header */}
      <div className="border-b border-white/5 p-4">
        <h3 className="text-white font-semibold">Your Cart</h3>
      </div>

      {/* Items */}
      <div className="p-4 max-h-96 overflow-y-auto space-y-3">
        {cart.items.length === 0 ? (
          <p className="text-[#C5C6C7]/60 text-center py-8">Cart is empty</p>
        ) : (
          cart.items.map((item) => (
            <div key={item.id} className="flex gap-3 text-sm">
              <div className="w-12 h-12 bg-[#1a1d25] rounded flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-white truncate">{item.name}</p>
                <p className="text-[#66FCF1]">{item.quantity}x {formatCurrency(item.price)}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-white/5 p-4 space-y-2">
        <div className="flex justify-between text-[#C5C6C7]">
          <span>Subtotal:</span>
          <span>{formatCurrency(cart.subtotal)}</span>
        </div>
        <button className="w-full px-4 py-2 bg-[#66FCF1] text-black rounded-lg font-semibold hover:bg-[#45e8d9]">
          Checkout
        </button>
      </div>
    </div>
  );
}
```

---

## 2. Filter-Related Snippets

### Price Range Display

```jsx
<div className="bg-[#1a1d25] rounded-lg p-4">
  <h3 className="text-white font-semibold mb-4">Price: ${minPrice} - ${maxPrice}</h3>
  
  <div className="space-y-4">
    <div>
      <label className="text-[#C5C6C7]/60 text-sm block mb-2">Minimum</label>
      <input
        type="range"
        min="0"
        max="1000"
        value={minPrice}
        onChange={(e) => setMinPrice(parseInt(e.target.value))}
        className="w-full accent-[#66FCF1]"
      />
    </div>
    
    <div>
      <label className="text-[#C5C6C7]/60 text-sm block mb-2">Maximum</label>
      <input
        type="range"
        min="0"
        max="1000"
        value={maxPrice}
        onChange={(e) => setMaxPrice(parseInt(e.target.value))}
        className="w-full accent-[#66FCF1]"
      />
    </div>
  </div>
</div>
```

### Category Filter with Count

```jsx
<div className="space-y-2">
  {categories.map((cat) => {
    const count = products.filter(p => p.tags?.includes(cat)).length;
    
    return (
      <label key={cat} className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={selected.includes(cat)}
          onChange={() => toggleCategory(cat)}
          className="w-4 h-4 accent-[#66FCF1] rounded"
        />
        <span className="text-[#C5C6C7] capitalize flex-1">{cat}</span>
        <span className="text-[#C5C6C7]/40 text-sm">({count})</span>
      </label>
    );
  })}
</div>
```

### Color Swatch Selector

```jsx
<div className="grid grid-cols-6 gap-2">
  {colors.map((color) => (
    <button
      key={color}
      onClick={() => toggleColor(color)}
      className={`w-10 h-10 rounded-lg border-2 transition-all ${
        selected.includes(color)
          ? 'border-[#66FCF1] shadow-[0_0_10px_rgba(102,252,241,0.3)]'
          : 'border-white/10 hover:border-white/30'
      }`}
      style={{ backgroundColor: colorMap[color] }}
      title={color}
    />
  ))}
</div>
```

### Active Filters Display

```jsx
<div className="flex flex-wrap gap-2">
  {Object.entries(activeFilters).map(([filterType, values]) => 
    Array.isArray(values) ? 
      values.map(val => (
        <button
          key={`${filterType}-${val}`}
          onClick={() => removeFilter(filterType, val)}
          className="px-3 py-1 bg-[#66FCF1]/10 text-[#66FCF1] rounded-full text-sm flex items-center gap-2 hover:bg-[#66FCF1]/20"
        >
          {val}
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )) : null
  )}
  
  {Object.keys(activeFilters).length > 0 && (
    <button 
      onClick={resetFilters}
      className="text-[#C5C6C7]/60 hover:text-white text-sm"
    >
      Clear all
    </button>
  )}
</div>
```

---

## 3. Image Gallery Snippets

### Image Gallery with Thumbnails

```jsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ImageGallery({ images }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <motion.div 
        key={selectedIndex}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="aspect-square bg-[#1a1d25] rounded-2xl overflow-hidden"
      >
        <img 
          src={images[selectedIndex]}
          alt={`View ${selectedIndex + 1}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>

      {/* Thumbnails */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedIndex(idx)}
            className={`w-20 h-20 flex-shrink-0 rounded-lg border-2 overflow-hidden transition-all ${
              selectedIndex === idx
                ? 'border-[#66FCF1]'
                : 'border-white/10 hover:border-white/30'
            }`}
          >
            <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* Counter */}
      <p className="text-[#C5C6C7]/60 text-sm">
        {selectedIndex + 1} / {images.length}
      </p>
    </div>
  );
}
```

### Lazy-Loaded Image with Skeleton

```jsx
'use client';

import { useState } from 'react';

export default function LazyImage({ src, alt }) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative overflow-hidden bg-[#1a1d25] rounded-lg">
      {/* Skeleton Loading */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse" />
      )}

      {/* Image */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-opacity ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
```

### Image Zoom on Hover

```jsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ZoomImage({ src, alt }) {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <motion.div
      className="overflow-hidden rounded-lg cursor-zoom-in"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      initial={{ scale: 1 }}
      animate={{ scale: isHovering ? 1.1 : 1 }}
      transition={{ duration: 0.3 }}
    >
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </motion.div>
  );
}
```

---

## 4. Product Display Snippets

### Product Card Skeleton/Loading State

```jsx
export default function ProductCardSkeleton() {
  return (
    <div className="bg-[#1a1d25] rounded-2xl overflow-hidden">
      {/* Image skeleton */}
      <div className="aspect-square bg-gradient-to-r from-[#1a1d25] via-[#252830] to-[#1a1d25] animate-pulse" />

      {/* Content skeleton */}
      <div className="p-5 space-y-3">
        <div className="h-5 bg-[#252830] rounded animate-pulse" />
        <div className="h-4 bg-[#252830] rounded w-3/4 animate-pulse" />
        <div className="h-6 bg-[#252830] rounded w-1/3 animate-pulse mt-3" />
      </div>
    </div>
  );
}
```

### Quick View Modal

```jsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function QuickViewModal({ product, isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl bg-[#13151a] rounded-2xl z-50 p-6 flex flex-col max-h-screen overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/60 hover:text-white"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Image */}
              <div className="aspect-square bg-[#1a1d25] rounded-lg overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>

              {/* Details */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-white">{product.name}</h2>
                  <p className="text-[#C5C6C7]/60 mt-1">{product.description}</p>
                </div>

                <div className="text-xl font-bold text-[#66FCF1]">
                  ${product.price.toFixed(2)}
                </div>

                <button className="w-full px-6 py-3 bg-[#66FCF1] text-black rounded-lg font-bold hover:bg-[#45e8d9]">
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
```

---

## 5. Utility Snippets

### Format Price with Currency

```javascript
export function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price);
}

// Usage
console.log(formatPrice(299.99)); // "$299.99"
```

### Calculate Discount Percentage

```javascript
export function calculateDiscount(originalPrice, currentPrice) {
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

// Usage
const discount = calculateDiscount(399.99, 299.99); // 25%
```

### Pluralize Text

```javascript
export function pluralize(count, singular, plural) {
  return count === 1 ? singular : plural;
}

// Usage
const text = pluralize(5, 'item', 'items'); // "items"
```

### Check if Item is on Sale

```javascript
export function isOnSale(price, compareAtPrice) {
  return compareAtPrice && compareAtPrice > price;
}

// Usage
if (isOnSale(299.99, 399.99)) {
  // Show sale badge
}
```

---

## 6. Animation Snippets

### Fade In on Scroll

```jsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  viewport={{ once: true }}
>
  {/* Content */}
</motion.div>
```

### Stagger Animation

```jsx
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

<motion.div variants={containerVariants} initial="hidden" animate="show">
  {items.map(item => (
    <motion.div key={item.id} variants={itemVariants}>
      {item}
    </motion.div>
  ))}
</motion.div>
```

### Hover Scale Effect

```jsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="px-6 py-3 bg-[#66FCF1]"
>
  Click Me
</motion.button>
```

---

## 7. Form Snippets

### Add to Cart Form

```jsx
'use client';

import { useState } from 'react';
import { useCart } from '@/lib/context/CartContext';

export default function AddToCartForm({ product }) {
  const cart = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      cart.addToCart(product, quantity);
      setQuantity(1);
      // Show success message
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <label className="text-[#C5C6C7]">Quantity:</label>
        <div className="flex items-center border border-white/10 rounded-lg">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-3 py-2 hover:bg-white/5"
          >
            −
          </button>
          <span className="px-4 py-2">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-3 py-2 hover:bg-white/5"
          >
            +
          </button>
        </div>
      </div>

      <button
        onClick={handleAddToCart}
        disabled={isLoading}
        className="w-full px-6 py-3 bg-[#66FCF1] text-black rounded-lg font-bold disabled:opacity-50"
      >
        {isLoading ? 'Adding...' : 'Add to Cart'}
      </button>
    </div>
  );
}
```

### Subscribe to Newsletter

```jsx
'use client';

import { useState } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Replace with your API endpoint
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      if (response.ok) {
        setSubmitted(true);
        setEmail('');
        setTimeout(() => setSubmitted(false), 3000);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="w-full px-4 py-2 bg-[#1a1d25] border border-white/10 rounded-lg text-white placeholder-white/30"
        required
      />
      
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full px-4 py-2 bg-[#66FCF1] text-black rounded-lg font-bold disabled:opacity-50"
      >
        {submitted ? 'Subscribed!' : isSubmitting ? 'Subscribing...' : 'Subscribe'}
      </button>
    </form>
  );
}
```

---

These snippets are ready to copy and use. Customize them as needed for your specific requirements!
