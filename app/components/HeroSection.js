'use client';

import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring', stiffness: 100, damping: 15 } 
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring', stiffness: 100, damping: 15 } 
  },
};

export default function HeroSection() {
  const headline = "Technology Refined. Experience Elevated.";
  const words = headline.split(" ");

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-gradient-to-br from-[#0B0C10] to-[#13151a]">
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#66FCF1]/5 to-[#45a29e]/5 animate-pulse mix-blend-overlay"></div>
      
      {/* Decorative Orbs */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-[#66FCF1]/10 rounded-full blur-[100px]"
        animate={{
          y: [0, -50, 0],
          x: [0, 30, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#c5a880]/10 rounded-full blur-[80px]"
        animate={{
          y: [0, 40, 0],
          x: [0, -40, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '4rem 4rem'
        }}
      ></div>

      <motion.div 
        className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center flex flex-col items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-8">
          <span className="inline-block px-4 py-2 rounded-full border border-[#66FCF1]/30 text-[#66FCF1] text-xs uppercase tracking-[0.3em] font-semibold bg-[#66FCF1]/5 backdrop-blur-sm animate-[shimmer_3s_infinite] relative overflow-hidden">
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[slide_3s_infinite]"></span>
            INTRODUCING THE FUTURE
          </span>
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 font-[family-name:var(--font-syne)] tracking-tight leading-tight"
          variants={itemVariants}
        >
          {words.map((word, index) => (
            <motion.span 
              key={index} 
              className="inline-block mr-4 md:mr-6 last:mr-0"
              variants={wordVariants}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p 
          className="text-lg md:text-xl text-[#C5C6C7]/80 max-w-2xl mx-auto mb-12 font-light leading-relaxed"
          variants={itemVariants}
        >
          Premium tech accessories and electric mobility gear, designed for those who demand excellence in every detail.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
          variants={itemVariants}
        >
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(102,252,241,0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-[#66FCF1] to-[#45e0d6] text-black font-semibold tracking-wide w-full sm:w-auto transition-all duration-300"
          >
            Explore Collection
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05, borderColor: "rgba(102,252,241,0.5)", backgroundColor: "rgba(102,252,241,0.05)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full border border-white/20 text-white flex items-center justify-center gap-3 w-full sm:w-auto transition-all duration-300 backdrop-blur-sm"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch the Film
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center gap-2 text-[#C5C6C7]/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-widest font-medium">Scroll to Discover</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
