'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { SAMPLE_PRODUCTS } from '@/lib/db/schema';

const FILTERS = ['All', 'Audio', 'Wearables', 'Mobility', 'Accessories'];

export default function ProductGallery() {
  const [activeFilter, setActiveFilter] = useState('All');

  // Filter products based on active filter
  const filteredProducts = SAMPLE_PRODUCTS?.filter((product) => {
    if (activeFilter === 'All') return true;
    return product.tags && product.tags.some(tag => tag.toLowerCase() === activeFilter.toLowerCase());
  }) || [];

  // Staggered animation variants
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
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="relative inline-block mb-4">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight" style={{ fontFamily: 'var(--font-syne, sans-serif)' }}>
            Featured Collection
          </h2>
          {/* Subtle gradient underline */}
          <div className="absolute -bottom-2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#66FCF1]/50 to-transparent"></div>
        </div>
        <p className="text-[#C5C6C7]/60 text-lg max-w-2xl">
          Curated pieces engineered for the next generation
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex overflow-x-auto pb-4 mb-10 gap-3 justify-start md:justify-center no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`whitespace-nowrap px-6 py-2 rounded-full border transition-all duration-300 text-sm font-medium ${
              activeFilter === filter
                ? 'bg-[#66FCF1]/10 text-[#66FCF1] border-[#66FCF1]/30 shadow-[0_0_15px_rgba(102,252,241,0.15)]'
                : 'bg-transparent text-[#C5C6C7] border-white/10 hover:border-white/30 hover:bg-white/5'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product) => (
            <motion.div key={product.id} variants={itemVariants}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-20">
          <p className="text-[#C5C6C7]/60">No products found in this category.</p>
        </div>
      )}

      {/* CTA */}
      <div className="mt-16 flex justify-center">
        <button className="px-8 py-4 rounded-full border border-[#66FCF1]/30 text-[#66FCF1] hover:bg-[#66FCF1]/10 hover:shadow-[0_0_20px_rgba(102,252,241,0.2)] transition-all duration-300 font-medium">
          View All Products
        </button>
      </div>
    </section>
  );
}
