'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
// Provide a fallback if schema is not created yet
import { SAMPLE_PRODUCTS } from '@/lib/db/schema' 

// Fallback in case SAMPLE_PRODUCTS is undefined due to missing file
const products = typeof SAMPLE_PRODUCTS !== 'undefined' ? SAMPLE_PRODUCTS : [
  { id: '1', name: 'Aetheris Earbuds Pro', price: 199.99, category: 'Audio' },
  { id: '2', name: 'Nova Smartwatch', price: 299.99, category: 'Wearables' },
  { id: '3', name: 'Velocity E-Scooter', price: 899.99, category: 'Mobility' },
  { id: '4', name: 'Quantum Charger', price: 49.99, category: 'Accessories' }
];

const POPULAR_SEARCHES = ['Earbuds', 'Smartwatch', 'E-Scooter', 'Charger']

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 100)
    } else {
      setQuery('')
    }
  }, [isOpen])

  const filteredProducts = query 
    ? products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        (p.tags && p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))) ||
        (p.short_description && p.short_description.toLowerCase().includes(query.toLowerCase()))
      )
    : []

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[100] flex items-start justify-center pt-24 px-6"
        >
          {/* Click to close overlay */}
          <div className="absolute inset-0" onClick={onClose} />
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-2xl relative z-10"
          >
            <div className="relative flex items-center mb-8">
              <svg className="w-8 h-8 text-[#66FCF1] absolute left-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-transparent border-b-2 border-[#66FCF1]/30 focus:border-[#66FCF1] text-2xl text-white py-4 pl-12 pr-12 outline-none transition-colors placeholder:text-white/20"
              />
              <button 
                onClick={onClose}
                className="absolute right-0 p-2 text-white/50 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {query === '' ? (
              <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                <h3 className="text-[#C5C6C7]/60 text-sm font-medium uppercase tracking-wider mb-4">Popular Searches</h3>
                <div className="flex flex-wrap gap-3">
                  {POPULAR_SEARCHES.map(tag => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="px-4 py-2 rounded-full border border-white/10 text-white text-sm hover:border-[#66FCF1]/50 hover:text-[#66FCF1] transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product, idx) => (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      key={product.id}
                      onClick={onClose}
                      className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 cursor-pointer transition-colors group"
                    >
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 flex-shrink-0" />
                      <div className="flex-1">
                        <h4 className="text-white font-medium group-hover:text-[#66FCF1] transition-colors">{product.name}</h4>
                        <p className="text-[#C5C6C7]/60 text-sm capitalize">{product.tags?.[0] || 'Product'}</p>
                      </div>
                      <div className="text-white font-medium">${product.price.toFixed(2)}</div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <p className="text-[#C5C6C7] text-lg">No products found for "{query}"</p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
