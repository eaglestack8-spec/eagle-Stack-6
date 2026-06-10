import React from 'react';
import { WineCategory } from '../types';
import { IMAGES } from '../data';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface CategoryCardsProps {
  onSelectCategory: (tab: WineCategory) => void;
}

export default function CategoryCards({ onSelectCategory }: CategoryCardsProps) {
  const categories: {
    id: WineCategory;
    title: string;
    tagline: string;
    desc: string;
    image: string;
    borderGlow: string;
    textAccent: string;
    bgAccent: string;
  }[] = [
    {
      id: 'red-wine',
      title: 'Red Wine',
      tagline: 'Deep Burgundy & Royal Purple',
      desc: 'Bold, opulent profiles aged inside rare fire-toasted French oak. Perfect for grand tables and deep aging.',
      image: IMAGES.redWine,
      borderGlow: 'hover:shadow-[0_0_35px_rgba(91,0,23,0.35)]',
      textAccent: 'text-[#E11D48]',
      bgAccent: 'from-[#5B0017]/30 to-black',
    },
    {
      id: 'white-wine',
      title: 'White Wine',
      tagline: 'Ivory, Emerald & Soft Gold',
      desc: 'Crisp, stone-crushed minerality balanced with golden Orchard peach and lavish buttered cream notes.',
      image: IMAGES.whiteWine,
      borderGlow: 'hover:shadow-[0_0_35px_rgba(4,106,56,0.3)]',
      textAccent: 'text-[#34D399]',
      bgAccent: 'from-[#046A38]/20 to-black',
    },
    {
      id: 'rose-wine',
      title: 'Rosé Wine',
      tagline: 'Rose Gold & Soft Purple',
      desc: 'Delicate pink pearls and mineral-saline freshness captured from sun-soaked Mediterranean coasts.',
      image: IMAGES.roseWine,
      borderGlow: 'hover:shadow-[0_0_35px_rgba(168,85,247,0.3)]',
      textAccent: 'text-[#F472B6]',
      bgAccent: 'from-[#632050]/20 to-black',
    },
    {
      id: 'sparkling-wine',
      title: 'Sparkling Wine',
      tagline: 'Champagne Gold & Sapphire Blue',
      desc: 'Sophisticated effervescence featuring double-fermented pin-point mousse for timeless celebrations.',
      image: IMAGES.sparklingWine,
      borderGlow: 'hover:shadow-[0_0_35px_rgba(212,175,55,0.35)]',
      textAccent: 'text-[#F59E0B]',
      bgAccent: 'from-[#D4AF37]/15 to-black',
    },
    {
      id: 'dessert-wine',
      title: 'Dessert Wine',
      tagline: 'Amber Gold & Wine Red',
      desc: 'Incomparable sweet elixirs crafted during late-harvest mornings and enriched with noble rot complexity.',
      image: IMAGES.dessertWine,
      borderGlow: 'hover:shadow-[0_0_35px_rgba(180,83,9,0.35)]',
      textAccent: 'text-[#F59E0B]',
      bgAccent: 'from-[#B45309]/15 to-black',
    },
    {
      id: 'fortified-wine',
      title: 'Fortified Wine',
      tagline: 'Dark Emerald & Deep Burgundy',
      desc: 'Centuries-old legacy cask ports and aged madeiras showcasing absolute structure and infinite finishes.',
      image: IMAGES.fortifiedWine,
      borderGlow: 'hover:shadow-[0_0_35px_rgba(4,106,56,0.4)]',
      textAccent: 'text-[#10B981]',
      bgAccent: 'from-[#064E3B]/20 to-black',
    },
  ];

  return (
    <section id="categories-grid-section" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      
      {/* Decorative ambient elements */}
      <div className="absolute top-1/4 right-[5%] w-80 h-80 bg-[#2E0854]/15 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[5%] w-96 h-96 bg-[#046A38]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-[#D4AF37] mb-3">
            <Sparkles size={12} className="text-[#D4AF37] animate-pulse" />
            <span>Curated Grand Portfolios</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif italic text-white font-light tracking-wide leading-tight">
            Wines of Prestige & <span className="text-[#D4AF37] not-italic font-normal">Pedigree</span>
          </h2>
          <div className="h-[1px] w-24 bg-[#D4AF37]/35 mx-auto mt-4 mb-4"></div>
          <p className="text-sm text-gray-400 font-light leading-relaxed max-w-xl mx-auto">
            Discover a curation of the world's most prestigious vineyards, hand-selected for the discerning palate.
          </p>
        </div>

        {/* 6 Grid items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ y: -8 }}
              className={`group relative rounded-xl border border-[#D4AF37]/25 bg-gradient-to-b ${cat.bgAccent} p-6 overflow-hidden backdrop-blur flex flex-col justify-between transition-all duration-500 cursor-pointer ${cat.borderGlow}`}
              onClick={() => onSelectCategory(cat.id)}
              id={`category-card-${cat.id}`}
            >
              
              {/* Card visual showcase */}
              <div className="relative h-64 flex items-center justify-center mb-6">
                {/* Back glow */}
                <div className="absolute w-40 h-40 rounded-full bg-white/5 group-hover:scale-130 transition-transform duration-700 blur-[30px]" />
                
                {/* Bottle Renders with elegant 3D float and hover scale */}
                <motion.img
                  src={cat.image}
                  alt={cat.title}
                  className="h-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)] group-hover:scale-110 group-hover:rotate-2 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Card details */}
              <div className="space-y-2">
                <span className="text-[9px] font-mono tracking-widest text-gray-400 uppercase">
                  {cat.tagline}
                </span>
                <h3 className="text-2xl font-serif text-[#D4AF37] group-hover:text-white transition-colors flex items-center justify-between">
                  <span>{cat.title}</span>
                  <span className="text-xs font-mono opacity-40">0{index + 1}</span>
                </h3>
                <p className="text-xs text-gray-400 font-light leading-relaxed min-h-[64px]">
                  {cat.desc}
                </p>
              </div>

              {/* Card action */}
              <div className="mt-6 pt-4 border-t border-gray-900 flex items-center justify-between text-xs font-mono text-[#D4AF37] tracking-widest uppercase">
                <span>View Reserve Page</span>
                <div className="w-8 h-8 rounded-full border border-gray-900 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black flex items-center justify-center transition-all duration-300">
                  <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
