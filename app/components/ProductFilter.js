'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ProductFilter({ onFilterChange, products }) {
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [isExpanded, setIsExpanded] = useState(true);

  // Extract unique categories and colors from products
  const categories = [...new Set(products.flatMap(p => p.tags || []))];
  const colors = ['Black', 'Silver', 'Gold', 'Titanium', 'Space Gray', 'Pearl White'];

  // Handle price range change
  const handlePriceChange = (e, index) => {
    const newPrice = [...priceRange];
    newPrice[index] = parseInt(e.target.value);
    setPriceRange(newPrice);
    applyFilters(newPrice, selectedCategories, selectedColors);
  };

  // Handle category selection
  const handleCategoryToggle = (category) => {
    const updated = selectedCategories.includes(category)
      ? selectedCategories.filter(c => c !== category)
      : [...selectedCategories, category];
    setSelectedCategories(updated);
    applyFilters(priceRange, updated, selectedColors);
  };

  // Handle color selection
  const handleColorToggle = (color) => {
    const updated = selectedColors.includes(color)
      ? selectedColors.filter(c => c !== color)
      : [...selectedColors, color];
    setSelectedColors(updated);
    applyFilters(priceRange, selectedCategories, updated);
  };

  // Apply filters
  const applyFilters = (price, categories, colors) => {
    const filtered = products.filter(product => {
      const priceMatch = product.price >= price[0] && product.price <= price[1];
      const categoryMatch = categories.length === 0 || 
        (product.tags && categories.some(cat => product.tags.includes(cat)));
      const colorMatch = colors.length === 0; // Placeholder - can be extended with actual color data
      
      return priceMatch && categoryMatch && colorMatch;
    });

    onFilterChange(filtered);
  };

  // Reset all filters
  const handleReset = () => {
    setPriceRange([0, 1000]);
    setSelectedCategories([]);
    setSelectedColors([]);
    onFilterChange(products);
  };

  return (
    <motion.div
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="w-full md:w-72 bg-[#13151a] rounded-2xl border border-white/5 p-6 h-fit sticky top-24 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-white">Filters</h2>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="md:hidden text-white/60 hover:text-white transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isExpanded ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {isExpanded && (
        <>
          {/* Price Range Filter */}
          <div className="mb-8 pb-6 border-b border-white/5">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-[#66FCF1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Price Range
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#C5C6C7]/60 block mb-2">Min: ${priceRange[0]}</label>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange[0]}
                  onChange={(e) => handlePriceChange(e, 0)}
                  className="w-full accent-[#66FCF1]"
                />
              </div>
              <div>
                <label className="text-xs text-[#C5C6C7]/60 block mb-2">Max: ${priceRange[1]}</label>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange[1]}
                  onChange={(e) => handlePriceChange(e, 1)}
                  className="w-full accent-[#66FCF1]"
                />
              </div>
              <div className="bg-[#1a1d25] rounded-lg p-3">
                <p className="text-[#66FCF1] font-semibold">
                  ${priceRange[0]} - ${priceRange[1]}
                </p>
              </div>
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-8 pb-6 border-b border-white/5">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-[#66FCF1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 012 12V7a2 2 0 012-2z" />
              </svg>
              Category
            </h3>
            
            <div className="space-y-2">
              {categories.slice(0, 6).map((category) => (
                <label key={category} className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryToggle(category)}
                      className="w-4 h-4 rounded accent-[#66FCF1] cursor-pointer"
                    />
                  </div>
                  <span className="text-sm text-[#C5C6C7] group-hover:text-white transition-colors capitalize">
                    {category}
                  </span>
                  <span className="ml-auto text-xs text-[#C5C6C7]/40">
                    {products.filter(p => p.tags?.includes(category)).length}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Color Filter */}
          <div className="mb-8 pb-6 border-b border-white/5">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-[#66FCF1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
              Color
            </h3>
            
            <div className="grid grid-cols-3 gap-2">
              {colors.map((color) => {
                const colorMap = {
                  'Black': '#000000',
                  'Silver': '#C0C0C0',
                  'Gold': '#D4A843',
                  'Titanium': '#A9A9A9',
                  'Space Gray': '#4A4A4A',
                  'Pearl White': '#F5F5F5'
                };
                
                return (
                  <button
                    key={color}
                    onClick={() => handleColorToggle(color)}
                    className={`w-full h-12 rounded-lg border-2 transition-all ${
                      selectedColors.includes(color)
                        ? 'border-[#66FCF1] shadow-lg shadow-[#66FCF1]/30'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                    style={{ backgroundColor: colorMap[color] }}
                    title={color}
                  />
                );
              })}
            </div>
          </div>

          {/* Reset Button */}
          {(selectedCategories.length > 0 || selectedColors.length > 0 || priceRange[0] > 0 || priceRange[1] < 1000) && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleReset}
              className="w-full px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-[#66FCF1] text-sm font-medium border border-white/10 transition-all"
            >
              Reset Filters
            </motion.button>
          )}
        </>
      )}
    </motion.div>
  );
}
