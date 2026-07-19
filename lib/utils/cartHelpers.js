/**
 * Cart Helper Functions
 * Utility functions for cart calculations and operations
 */

/**
 * Calculate subtotal from cart items
 * @param {Array} items - Cart items array
 * @returns {number} Subtotal amount
 */
export const calculateSubtotal = (items) => {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
};

/**
 * Calculate tax (8% by default)
 * @param {number} subtotal - Subtotal amount
 * @param {number} taxRate - Tax rate (default 0.08 = 8%)
 * @returns {number} Tax amount
 */
export const calculateTax = (subtotal, taxRate = 0.08) => {
  return subtotal * taxRate;
};

/**
 * Calculate shipping cost
 * - Free shipping for orders over $100
 * - Free shipping for empty cart
 * - $12.99 for orders under $100
 * @param {number} subtotal - Subtotal amount
 * @returns {number} Shipping cost
 */
export const calculateShipping = (subtotal) => {
  if (subtotal === 0 || subtotal > 100) {
    return 0;
  }
  return 12.99;
};

/**
 * Calculate total amount
 * @param {Array} items - Cart items array
 * @param {number} taxRate - Tax rate (default 0.08 = 8%)
 * @returns {Object} Object containing subtotal, tax, shipping, and total
 */
export const calculateTotal = (items, taxRate = 0.08) => {
  const subtotal = calculateSubtotal(items);
  const tax = calculateTax(subtotal, taxRate);
  const shipping = calculateShipping(subtotal);
  const total = subtotal + tax + shipping;

  return {
    subtotal: parseFloat(subtotal.toFixed(2)),
    tax: parseFloat(tax.toFixed(2)),
    shipping: parseFloat(shipping.toFixed(2)),
    total: parseFloat(total.toFixed(2))
  };
};

/**
 * Calculate item count in cart
 * @param {Array} items - Cart items array
 * @returns {number} Total number of items
 */
export const calculateItemCount = (items) => {
  return items.reduce((count, item) => count + item.quantity, 0);
};

/**
 * Format currency for display
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default 'USD')
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Apply discount/coupon code
 * @param {number} subtotal - Subtotal amount
 * @param {string} couponCode - Coupon code
 * @returns {Object} Object containing discount amount and new subtotal
 */
export const applyCoupon = (subtotal, couponCode) => {
  const coupons = {
    'WELCOME10': 0.10,    // 10% off
    'SUMMER20': 0.20,     // 20% off
    'TECH15': 0.15,       // 15% off
    'FIRST5': 0.05        // 5% off
  };

  const discountRate = coupons[couponCode?.toUpperCase()] || 0;
  const discountAmount = subtotal * discountRate;
  const newSubtotal = subtotal - discountAmount;

  return {
    discountAmount: parseFloat(discountAmount.toFixed(2)),
    newSubtotal: parseFloat(newSubtotal.toFixed(2)),
    isValid: discountRate > 0
  };
};

/**
 * Validate cart items
 * @param {Array} items - Cart items array
 * @returns {Object} Object containing isValid and errors array
 */
export const validateCartItems = (items) => {
  const errors = [];

  if (!Array.isArray(items)) {
    errors.push('Cart items must be an array');
    return { isValid: false, errors };
  }

  items.forEach((item, index) => {
    if (!item.id || !item.name || !item.price) {
      errors.push(`Item ${index + 1}: Missing required fields (id, name, price)`);
    }
    if (item.quantity < 1) {
      errors.push(`Item ${index + 1}: Quantity must be at least 1`);
    }
    if (item.price < 0) {
      errors.push(`Item ${index + 1}: Price cannot be negative`);
    }
  });

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Get cart summary for display
 * @param {Array} items - Cart items array
 * @returns {Object} Cart summary object
 */
export const getCartSummary = (items) => {
  const itemCount = calculateItemCount(items);
  const calculations = calculateTotal(items);
  
  return {
    itemCount,
    itemsCount: items.length,
    ...calculations,
    isEmpty: items.length === 0
  };
};

/**
 * Check if free shipping threshold is met
 * @param {number} subtotal - Subtotal amount
 * @param {number} threshold - Free shipping threshold (default 100)
 * @returns {boolean} Whether free shipping applies
 */
export const isFreeShippingEligible = (subtotal, threshold = 100) => {
  return subtotal >= threshold || subtotal === 0;
};

/**
 * Calculate amount needed for free shipping
 * @param {number} subtotal - Subtotal amount
 * @param {number} threshold - Free shipping threshold (default 100)
 * @returns {number} Amount needed to reach free shipping
 */
export const amountNeededForFreeShipping = (subtotal, threshold = 100) => {
  const needed = threshold - subtotal;
  return needed > 0 ? parseFloat(needed.toFixed(2)) : 0;
};
