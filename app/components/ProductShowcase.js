'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/context/CartContext';

export default function ProductShowcase({ product }) {
  const cart = useCart();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  // Sample image gallery
  const images = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&h=800&fit=crop',
  ];

  const thumbnailImages = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=100&h=100&fit=crop',
  ];

  const {
    id,
    name,
    shortDescription,
    description,
    price,
    compareAtPrice,
    rating,
    reviewCount,
    stock,
    specs,
    tags,
    isFeatured
  } = product;

  const isSale = compareAtPrice > price;
  const discount = isSale ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100) : 0;

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      cart.addToCart(product, quantity);
      setQuantity(1);
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= stock) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="bg-[#0B0C10] min-h-screen py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-[#1a1d25] to-[#252830] flex items-center justify-center group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImageIndex}
                  src={images[selectedImageIndex]}
                  alt={`${name} - View ${selectedImageIndex + 1}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  loading="lazy"
                />
              </AnimatePresence>

              {/* Badges */}
              <div className="absolute top-6 left-6 flex flex-col gap-2 z-20">
                {isFeatured && (
                  <span className="bg-[#66FCF1] text-black text-xs font-bold px-4 py-2 rounded-full">
                    Featured
                  </span>
                )}
                {isSale && (
                  <span className="bg-red-500 text-white text-xs font-bold px-4 py-2 rounded-full">
                    -{discount}%
                  </span>
                )}
              </div>

              {/* Navigation Arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setSelectedImageIndex((prev) => (prev + 1) % images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {images.length > 1 && (
              <div className="flex gap-3">
                {thumbnailImages.map((img, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    whileHover={{ scale: 1.05 }}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImageIndex === index
                        ? 'border-[#66FCF1] shadow-[0_0_15px_rgba(102,252,241,0.3)]'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Category Tags */}
            <div className="flex flex-wrap gap-2">
              {tags?.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-[#66FCF1]/10 text-[#66FCF1] border border-[#66FCF1]/30"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Title & Rating */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-syne, sans-serif)' }}>
                {name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-white/10 text-white/10'}`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-[#C5C6C7]/60">
                  {rating?.toFixed(1)} ({reviewCount} reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-end gap-4">
                <span className="text-4xl font-bold text-[#66FCF1]">${price.toFixed(2)}</span>
                {isSale && (
                  <span className="text-xl text-[#C5C6C7]/40 line-through">${compareAtPrice.toFixed(2)}</span>
                )}
              </div>
              {isSale && (
                <p className="text-green-400 text-sm font-medium">You save ${(compareAtPrice - price).toFixed(2)}</p>
              )}
            </div>

            {/* Description */}
            <p className="text-[#C5C6C7]/70 text-lg leading-relaxed">
              {description || shortDescription}
            </p>

            {/* Specifications */}
            {specs && (
              <div className="bg-[#1a1d25] rounded-xl p-6 space-y-3 border border-white/5">
                <h3 className="font-semibold text-white text-sm">Key Specifications</h3>
                {Object.entries(specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between text-sm">
                    <span className="text-[#C5C6C7]/60 capitalize">{key}:</span>
                    <span className="text-[#66FCF1] font-medium">{value}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Stock Status */}
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${stock > 10 ? 'bg-green-400' : stock > 0 ? 'bg-yellow-400' : 'bg-red-400'}`} />
              <span className="text-sm text-[#C5C6C7]">
                {stock > 10 ? 'In Stock' : stock > 0 ? `Only ${stock} left` : 'Out of Stock'}
              </span>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-4 pt-6">
              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <span className="text-[#C5C6C7]/60">Quantity:</span>
                <div className="flex items-center border border-white/10 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="px-3 py-2 text-white/60 hover:text-white hover:bg-[#66FCF1]/10 transition-colors disabled:opacity-50"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 text-white font-medium min-w-16 text-center">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= stock}
                    className="px-3 py-2 text-white/60 hover:text-white hover:bg-[#66FCF1]/10 transition-colors disabled:opacity-50"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={stock === 0 || isAddingToCart}
                className="w-full px-8 py-4 bg-gradient-to-r from-[#66FCF1] to-[#45e0d6] text-black font-bold rounded-xl hover:shadow-[0_0_20px_rgba(102,252,241,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isAddingToCart ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Adding...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Add to Cart
                  </>
                )}
              </motion.button>

              {/* Secondary Actions */}
              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className="flex-1 px-6 py-3 border border-white/10 text-white rounded-xl hover:bg-white/5 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  Save
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className="flex-1 px-6 py-3 border border-white/10 text-white rounded-xl hover:bg-white/5 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C9.589 12.938 10 11.980 10 11c0-1.657-.895-3-2-3s-2 1.343-2 3 .895 3 2 3c.981 0 1.938-.411 2.342-1.316m0 0a9.718 9.718 0 012.602-3.474m0 0A9.734 9.734 0 0016 6c1.657 0 3 .895 3 2s-1.343 2-3 2c-.981 0-1.938.411-2.342 1.316m0 0a9.718 9.718 0 01-2.602 3.474m0 0A9.739 9.739 0 0116 18c-1.657 0-3-.895-3-2s1.343-2 3-2c.981 0 1.938-.411 2.342-1.316" />
                  </svg>
                  Share
                </motion.button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-white/5">
              {[
                { icon: '🚚', label: 'Fast Shipping' },
                { icon: '🔒', label: '30-Day Returns' },
                { icon: '🛡️', label: '2-Year Warranty' }
              ].map((badge, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl mb-1">{badge.icon}</div>
                  <p className="text-xs text-[#C5C6C7]/60">{badge.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
