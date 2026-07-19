'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import ProductGallery from '../components/ProductGallery';
import CartDrawer from '../components/CartDrawer';
import SearchModal from '../components/SearchModal';
import Footer from '../components/Footer';

export default function ShopPage() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <Navbar onSearchClick={() => setSearchOpen(true)} />
      <CartDrawer />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <main className="min-h-screen">
        {/* Breadcrumb */}
        <div className="bg-[#13151a] border-b border-white/5 sticky top-16 z-10">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12 py-4">
            <div className="flex items-center gap-2 text-sm">
              <a href="/" className="text-[#C5C6C7]/60 hover:text-[#66FCF1] transition-colors">
                Home
              </a>
              <svg className="w-4 h-4 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-[#66FCF1] font-medium">Shop</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section className="bg-gradient-to-b from-[#0B0C10] via-[#0f1016] to-[#0B0C10] py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[500px] h-[500px] rounded-full bg-[#66FCF1]/5 blur-[100px]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight" style={{ fontFamily: 'var(--font-syne, sans-serif)' }}>
                Explore Our <span className="bg-gradient-to-r from-[#66FCF1] to-[#D4A843] bg-clip-text text-transparent">Collection</span>
              </h1>
              <p className="text-[#C5C6C7]/70 text-lg md:text-xl max-w-2xl mx-auto">
                Discover our meticulously curated selection of aerospace-grade tech accessories and sustainable luxury products.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-[#0B0C10] via-[#0f1016] to-[#0B0C10]">
          <ProductGallery />
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[600px] h-[600px] rounded-full bg-[#66FCF1]/5 blur-[120px]" />
          </div>

          <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-12 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white">Ready to Experience the Future?</h2>
              <p className="text-[#C5C6C7]/70 text-lg max-w-2xl mx-auto">
                Join thousands of innovators who have already upgraded their workflow with Aetheris technology.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-[#66FCF1] to-[#45e0d6] text-black font-bold rounded-xl hover:shadow-[0_0_30px_rgba(102,252,241,0.4)] transition-shadow"
                >
                  Start Shopping
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border border-[#66FCF1]/30 text-[#66FCF1] font-bold rounded-xl hover:bg-[#66FCF1]/10 transition-colors"
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
