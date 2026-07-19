'use client';

import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategoriesGrid from './components/CategoriesGrid';
import ProductGallery from './components/ProductGallery';
import CartDrawer from './components/CartDrawer';
import SearchModal from './components/SearchModal';
import Footer from './components/Footer';

export default function Home() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <Navbar onSearchClick={() => setSearchOpen(true)} />
      <CartDrawer />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      
      <main>
        <HeroSection />

        {/* Categories Section */}
        <section className="py-20 md:py-32">
          <CategoriesGrid />
        </section>

        {/* Featured Products Section */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-[#0B0C10] via-[#0f1016] to-[#0B0C10]">
          <ProductGallery />
        </section>

        {/* Brand Promise Banner */}
        <section className="py-20 md:py-32 relative overflow-hidden">
          {/* Background glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[600px] h-[600px] rounded-full bg-[#66FCF1]/5 blur-[120px]" />
          </div>
          
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="font-[family-name:var(--font-syne)] text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Engineered for
              <span className="bg-gradient-to-r from-[#66FCF1] to-[#D4A843] bg-clip-text text-transparent"> Tomorrow</span>
            </h2>
            <p className="text-[#C5C6C7]/70 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
              Every Aetheris product is meticulously crafted with aerospace-grade materials, 
              cutting-edge technology, and a relentless commitment to perfection.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              {[
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                  title: 'Precision Engineering',
                  desc: 'CNC-machined from solid titanium with tolerances measured in microns.',
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  ),
                  title: 'Adaptive Intelligence',
                  desc: 'AI-powered systems that learn and evolve with your usage patterns.',
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  ),
                  title: 'Sustainable Luxury',
                  desc: 'Carbon-neutral manufacturing with 100% recyclable premium materials.',
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="group p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-[#66FCF1]/20 transition-all duration-500 hover:bg-white/[0.05]"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#66FCF1]/10 flex items-center justify-center text-[#66FCF1] mb-6 group-hover:shadow-[0_0_20px_rgba(102,252,241,0.2)] transition-shadow duration-500">
                    {feature.icon}
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-3">{feature.title}</h3>
                  <p className="text-[#C5C6C7]/50 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
