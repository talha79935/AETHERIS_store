'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import ProductFilter from './ProductFilter';
import { SAMPLE_PRODUCTS } from '@/lib/db/schema';

const QUICK_FILTERS = ['All', 'Audio', 'Wearables', 'Mobility', 'Accessories', 'Power'];

export default function ProductGallery() {
  const [activeQuickFilter, setActiveQuickFilter] = useState('All');
  const [filteredProducts, setFilteredProducts] = useState(SAMPLE_PRODUCTS);

  // Apply quick filters (category tabs)
  const handleQuickFilter = (filter) => {
    setActiveQuickFilter(filter);
    
    if (filter === 'All') {
      setFilteredProducts(SAMPLE_PRODUCTS);
    } else {
      const filtered = SAMPLE_PRODUCTS.filter((product) => 
        product.tags && product.tags.some(tag => tag.toLowerCase() === filter.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  // Apply advanced filters from sidebar
  const handleAdvancedFilter = (filtered) => {
    setActiveQuickFilter('All');
    setFilteredProducts(filtered);
  };

  // Staggered animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const displayCount = filteredProducts.length;
  const totalCount = SAMPLE_PRODUCTS.length;

  return (
    <section className="py-24 px-4 md:px-6 lg:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-12">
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

      {/* Quick Filter Tabs */}
      <div className="flex overflow-x-auto pb-4 mb-8 gap-3 justify-start md:justify-center no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {QUICK_FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => handleQuickFilter(filter)}
            className={`whitespace-nowrap px-6 py-2 rounded-full border transition-all duration-300 text-sm font-medium ${
              activeQuickFilter === filter
                ? 'bg-[#66FCF1]/10 text-[#66FCF1] border-[#66FCF1]/30 shadow-[0_0_15px_rgba(102,252,241,0.15)]'
                : 'bg-transparent text-[#C5C6C7] border-white/10 hover:border-white/30 hover:bg-white/5'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Results Info */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-[#C5C6C7]/60 text-sm">
          Showing <span className="text-[#66FCF1] font-semibold">{displayCount}</span> of <span className="text-[#66FCF1] font-semibold">{totalCount}</span> products
        </p>
      </div>

      {/* Main Layout: Sidebar + Grid */}
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filter - Hidden on mobile, visible on tablet+ */}
        <div className="hidden md:block lg:col-span-1">
          <ProductFilter 
            onFilterChange={handleAdvancedFilter}
            products={SAMPLE_PRODUCTS}
          />
        </div>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          {filteredProducts.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProducts.map((product) => (
                <motion.div key={product.id} variants={itemVariants}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="col-span-full py-20"
            >
              <div className="text-center">
                <svg className="w-16 h-16 text-[#66FCF1]/20 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.3 13.4c.3-.2.7-.2 1-.1.3.1.6.3.7.6.1.3 0 .7-.2 1-.2.3-.5.5-.8.5-.3 0-.7 0-1-.2-.3-.1-.5-.3-.6-.6s0-.6.2-.8m-2.2-3.8c.3-.2.7-.1 1 .1.3.2.5.5.4.8 0 .3-.1.6-.4.8-.3.2-.7.1-1 0-.3-.2-.5-.5-.4-.8 0-.3.1-.6.4-.8zm3.4 6.4c.3 0 .6.2.7.5.1.3 0 .6-.2.8-.2.2-.5.3-.8.2-.3-.1-.5-.3-.6-.6 0-.3.1-.6.3-.8.2-.1.5-.2.7-.1zM3 20.5h18c1.1 0 2-.9 2-2V5.5c0-1.1-.9-2-2-2H3c-1.1 0-2 .9-2 2v13c0 1.1.9 2 2 2z" />
                </svg>
                <p className="text-[#C5C6C7]/60 text-lg mb-4">No products found matching your filters.</p>
                <button
                  onClick={() => {
                    setActiveQuickFilter('All');
                    setFilteredProducts(SAMPLE_PRODUCTS);
                  }}
                  className="px-6 py-2 rounded-full bg-[#66FCF1]/10 text-[#66FCF1] hover:bg-[#66FCF1]/20 transition-colors text-sm font-medium"
                >
                  Reset Filters
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-16 flex justify-center">
        <button className="px-8 py-4 rounded-full border border-[#66FCF1]/30 text-[#66FCF1] hover:bg-[#66FCF1]/10 hover:shadow-[0_0_20px_rgba(102,252,241,0.2)] transition-all duration-300 font-medium">
          View All Products
        </button>
      </div>
    </section>
  );
}
