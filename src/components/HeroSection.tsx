import React from 'react';
import { motion } from 'motion/react';
import { IMAGES } from '../data';
import { ChevronDown, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onExploreClick: () => void;
  onExploreCategories: () => void;
}

export default function HeroSection({ onExploreClick, onExploreCategories }: HeroSectionProps) {
  // Generate random atmospheric coordinates for glowing embers
  const embers = Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100, // percentage x
    y: Math.random() * 100, // percentage y
    size: Math.random() * 3 + 1,
    delay: Math.random() * 2,
    duration: Math.random() * 4 + 4,
  }));

  return (
    <section id="hero-section" className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-black text-[#F8F4E9]">
      
      {/* 1. Parallax and Zoom Cinematic Background Cellar Image */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1.02, opacity: 0.65 }}
        transition={{ duration: 3.5, ease: 'easeOut' }}
        className="absolute inset-0 bg-cover bg-center pointer-events-none select-none z-0"
        style={{ backgroundImage: `url(${IMAGES.cellarBg})` }}
      />

      {/* 2. Color Gradient Overlay with purple/blue/emerald ambient glow */}
      <div className="absolute inset-0 z-1 bg-gradient-to-t from-[#0A0A0A] via-black/45 to-black/70 mix-blend-multiply pointer-events-none" />
      
      {/* Radial soft colored highlights */}
      <div id="ambient-lights" className="absolute inset-0 pointer-events-none z-1 overflow-hidden">
        <div className="absolute top-[-10%] left-[15%] w-[45vw] h-[45vw] bg-[#2E0854]/25 rounded-full blur-[130px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[55vw] h-[55vw] bg-[#0F52BA]/20 rounded-full blur-[150px]" />
        <div className="absolute top-[40%] right-[25%] w-[35vw] h-[35vw] bg-[#046A38]/15 rounded-full blur-[120px]" />
      </div>

      {/* 3. Luxury Floating Particles (Embers) */}
      <div className="absolute inset-0 z-2 pointer-events-none overflow-hidden">
        {embers.map((em) => (
          <motion.div
            key={em.id}
            initial={{ y: '100vh', opacity: 0 }}
            animate={{
              y: '-10vh',
              x: [`${em.x}vw`, `${em.x + (Math.random() * 10 - 5)}vw`],
              opacity: [0, 0.7, 0.7, 0],
            }}
            transition={{
              duration: em.duration,
              delay: em.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute rounded-full bg-gradient-to-t from-[#D4AF37] to-white"
            style={{
              width: `${em.size}px`,
              height: `${em.size}px`,
              boxShadow: '0 0 8px #D4AF37',
            }}
          />
        ))}
      </div>

      {/* 4. Elegant Hero Content Panel */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Subtle royal vintage badge with line decoration */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="flex flex-col items-center mb-6"
        >
          <span className="text-[11px] uppercase tracking-[0.4em] text-[#D4AF37] block mb-2 font-mono">Vintages of Excellence</span>
          <div className="h-[1px] w-20 bg-[#D4AF37]/50"></div>
        </motion.div>

        {/* Cinematic Premium Title Block */}
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-7xl md:text-8xl font-serif italic text-center leading-[1.05] tracking-tight text-white mb-6"
        >
          Crafted For <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F8F4E9] to-[#D4AF37] not-italic font-normal">
            Extraordinary
          </span><br />
          Moments
        </motion.h1>

        {/* Elegant Sub-Header */}
        <motion.p
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 0.8 }}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="mt-2 text-base sm:text-lg max-w-xl font-light text-[#F8F4E9] opacity-80 leading-relaxed font-sans"
        >
          Discover a curation of the world's most prestigious vineyards, hand-selected for the discerning palate.
        </motion.p>

        {/* Luxury CTA Actions */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1, duration: 1.1 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-5"
        >
          <button
            id="hero-explore-collection"
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#AA8010] hover:from-white hover:to-white text-black font-sans font-semibold text-xs tracking-widest uppercase rounded cursor-pointer shadow-lg hover:shadow-[0_0_30px_rgba(212,175,55,0.45)] transition-all duration-300"
          >
            Explore Master Cellar
          </button>
          
          <button
            id="hero-view-categories"
            onClick={onExploreCategories}
            className="w-full sm:w-auto px-8 py-4 bg-black/40 hover:bg-white/10 text-white hover:text-[#D4AF37] border border-[#D4AF37]/35 hover:border-[#D4AF37] font-sans font-medium text-xs tracking-widest uppercase rounded cursor-pointer backdrop-blur transition-all duration-300"
          >
            View Portfolios
          </button>
        </motion.div>
      </div>

      {/* 5. Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={onExploreCategories}
        className="absolute bottom-6 z-10 flex flex-col items-center cursor-pointer text-[#D4AF37]/80 hover:text-white transition-colors"
      >
        <span className="text-[9px] font-mono tracking-[0.3em] uppercase mb-1">Scroll Cellar</span>
        <ChevronDown size={14} />
      </motion.div>
    </section>
  );
}
