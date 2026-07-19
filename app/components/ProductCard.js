'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '@/lib/context/CartContext';
import Image from 'next/image';

export default function ProductCard({ product }) {
  const cart = useCart();
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const {
    id,
    name,
    slug,
    shortDescription,
    price,
    compareAtPrice,
    images,
    tags,
    isFeatured,
    rating,
    reviewCount
  } = product;

  // Placeholder images with proper sizing
  const productImages = [
    `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop`,
    `https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop`,
    `https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=500&h=500&fit=crop`,
  ];

  // Rotate images on hover
  useEffect(() => {
    if (!isHovering) return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
    }, 800);

    return () => clearInterval(interval);
  }, [isHovering, productImages.length]);

  // Placeholder initials
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (cart && cart.addToCart) {
      cart.addToCart(product);
    }
  };

  const isSale = compareAtPrice > price;

  return (
    <motion.div
      className="bg-[#1a1d25] rounded-2xl overflow-hidden border border-white/5 group relative"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <div className="absolute inset-0 bg-[#66FCF1]/0 group-hover:bg-[#66FCF1]/5 transition-colors duration-300 pointer-events-none" />
      
      {/* Glow shadow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ boxShadow: '0 10px 30px -10px rgba(102,252,241,0.2)' }} />

      {/* Image Area */}
      <div 
        className="aspect-[4/5] sm:aspect-square relative overflow-hidden bg-gradient-to-br from-[#1a1d25] to-[#252830] flex items-center justify-center"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          setCurrentImageIndex(0);
        }}
      >
        {/* Lazy-loaded Image with smooth transition */}
        <motion.div
          key={currentImageIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0"
        >
          <img
            src={productImages[currentImageIndex]}
            alt={`${name} - Image ${currentImageIndex + 1}`}
            className="w-full h-full object-cover"
            loading="lazy"
            onLoad={() => setIsImageLoaded(true)}
          />
        </motion.div>

        {/* Placeholder overlay while loading */}
        {!isImageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a1d25] to-[#252830] flex items-center justify-center">
            <span className="text-4xl font-bold text-white/10 tracking-widest">{initials}</span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
          {isFeatured && (
            <span className="bg-[#66FCF1] text-black text-xs font-bold px-3 py-1 rounded-full">
              Featured
            </span>
          )}
          {isSale && (
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              Sale
            </span>
          )}
        </div>

        {/* Image count indicator */}
        {productImages.length > 1 && isHovering && (
          <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-white text-xs font-medium">
            {currentImageIndex + 1} / {productImages.length}
          </div>
        )}

        {/* Quick Add Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-20">
          <button
            onClick={handleQuickAdd}
            className="w-full bg-[#66FCF1] hover:bg-[#45e8d9] text-black font-semibold py-3 rounded-xl transition-colors duration-200 shadow-[0_0_15px_rgba(102,252,241,0.3)]"
          >
            Quick Add
          </button>
        </div>
      </div>

      {/* Info Area */}
      <div className="p-5 flex flex-col gap-2">
        <div>
          <h3 className="text-white font-medium text-base line-clamp-1">{name}</h3>
          <p className="text-[#C5C6C7]/60 text-sm line-clamp-2 mt-1">{shortDescription}</p>
        </div>

        {/* Rating */}
        {rating && (
          <div className="flex items-center gap-1 mt-1">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-current' : 'fill-white/10'}`}
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-[#C5C6C7]/60 text-xs ml-1">({reviewCount || 0})</span>
          </div>
        )}

        {/* Price Row */}
        <div className="flex items-end gap-2 mt-auto pt-2">
          <span className="text-[#66FCF1] font-bold text-lg">${price.toFixed(2)}</span>
          {isSale && (
            <span className="text-[#C5C6C7]/40 text-sm line-through mb-[2px]">
              ${compareAtPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
