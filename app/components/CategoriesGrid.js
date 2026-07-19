'use client'

import { motion } from 'framer-motion'

const categories = [
  {
    id: 1,
    name: 'Audio & Sound',
    count: '24 Products',
    gradient: 'bg-gradient-to-br from-[#1a1d25] to-[#12141a]',
    span: 'col-span-1 lg:col-span-2 row-span-2'
  },
  {
    id: 2,
    name: 'Smart Wearables',
    count: '12 Products',
    gradient: 'bg-gradient-to-br from-[#1a1d25] to-[#12141a]',
    span: 'col-span-1'
  },
  {
    id: 3,
    name: 'Electric Mobility',
    count: '8 Products',
    gradient: 'bg-gradient-to-br from-[#1a1d25] to-[#12141a]',
    span: 'col-span-1'
  },
  {
    id: 4,
    name: 'Accessories & Hubs',
    count: '42 Products',
    gradient: 'bg-gradient-to-br from-[#1a1d25] to-[#12141a]',
    span: 'col-span-1 lg:col-span-2'
  }
]

export default function CategoriesGrid() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-white font-syne">Shop by Category</h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-[200px]">
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`group relative rounded-2xl border border-white/5 overflow-hidden ${category.span} ${category.gradient}`}
          >
            {/* Background Image/Gradient Area */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            
            {/* Hover Effects */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[#66FCF1]/5 z-0" />
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#66FCF1]/20 rounded-2xl transition-colors duration-500 z-20 pointer-events-none" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[inset_0_0_40px_rgba(102,252,241,0.1)] z-10 pointer-events-none" />

            <div className="absolute bottom-0 left-0 p-8 z-20 flex flex-col justify-end h-full">
              <h3 className="text-2xl font-bold text-white mb-2 transform group-hover:-translate-y-1 transition-transform duration-300">
                {category.name}
              </h3>
              <p className="text-[#C5C6C7]/60 font-medium transform group-hover:-translate-y-1 transition-transform duration-300 delay-75">
                {category.count}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
