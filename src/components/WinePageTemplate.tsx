import React, { useState } from 'react';
import { WineCategory, WineItem } from '../types';
import { WINE_ITEMS } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Flame, Wind, Eye, ShoppingCart, Compass, Leaf, ArrowRight, Award } from 'lucide-react';

interface WinePageTemplateProps {
  category: Exclude<WineCategory, 'home' | 'about' | 'contact'>;
  onSelectWine: (wine: WineItem) => void;
  onAddToCart: (wine: WineItem, qnt: number) => void;
}

export default function WinePageTemplate({ category, onSelectWine, onAddToCart }: WinePageTemplateProps) {
  const [hoveredWineId, setHoveredWineId] = useState<string | null>(null);

  // Filter items matching this category
  const items = WINE_ITEMS.filter((item) => item.category === category);

  // Configure unique styling, thematic titles, atmosphere notes, and visual guides per category as requested
  const getCategoryConfig = () => {
    switch (category) {
      case 'red-wine':
        return {
          title: 'Grande Rserve Rouge',
          vintageSubtitle: 'Deep Burgundy & Royal Purple Vault',
          badgeText: 'Intense & Majestic',
          heroDescription: 'Forged in the sun-baked stones of our highest terraces, our Cabernet and Pinot Noir collections represent supreme structure, thick velvet consistency, and decades of beautiful cellar-aging capacity.',
          bgClass: 'bg-[#5B0017]/10',
          containerGlow: 'shadow-[0_0_80px_rgba(91,0,23,0.15)]',
          lightingStyle: 'radial-gradient(circle at 50% 30%, rgba(91, 0, 23, 0.4) 0%, transparent 70%)',
          lightingColor: 'rgba(91,0,23,0.3)',
          themeText: 'text-[#E11D48]',
          themeBorder: 'border-[#5B0017]/50',
          pairingTitle: 'Red Gastronomic Pairings',
          pairings: ['Oak-Smoked Wagyu Sirloin', 'Wild Boar Ragù', '36-Month Aged Gouda'],
          tastingHighlight: 'Rich forest blackberries, graphite smoke, dark cocoa beans, and dry oak bark.'
        };
      case 'white-wine':
        return {
          title: 'Prestige Blanc',
          vintageSubtitle: 'Ivory, Emerald & Soft Gold Terrace',
          badgeText: 'Crisp, Decant, Luminous',
          heroDescription: 'Brimming with coastal morning dew and wet crushed slate. Our Chardonnay and Sauvignon Blanc selections marry vibrating mineral tension with lavish hazelnut cream finishes.',
          bgClass: 'bg-[#046A38]/5',
          containerGlow: 'shadow-[0_0_80px_rgba(4,106,56,0.12)]',
          lightingStyle: 'radial-gradient(circle at 50% 30%, rgba(4, 106, 56, 0.35) 0%, transparent 70%)',
          lightingColor: 'rgba(4,106,56,0.25)',
          themeText: 'text-[#34D399]',
          themeBorder: 'border-[#046A38]/40',
          pairingTitle: 'White Gastronomic Pairings',
          pairings: ['Butter-Poached Atlantic Lobster', 'Seared Bluefin Scallop', 'Whipped Chèvre Goat Mousse'],
          tastingHighlight: 'Toasted brioche, sea-salt stone water, citrus orchards, and ripe green melon.'
        };
      case 'rose-wine':
        return {
          title: 'Grace Rosé',
          vintageSubtitle: 'Blush, Rose Gold & Purple Meadow',
          badgeText: 'Delicate Pearl Florals',
          heroDescription: 'An ethereal collection of fine pale copper pressing. Radiating pure scents of hand-reaped wild strawberries, crushed sea pearls, and lavender mineral breeze.',
          bgClass: 'bg-[#D946EF]/5',
          containerGlow: 'shadow-[0_0_80px_rgba(217,70,239,0.12)]',
          lightingStyle: 'radial-gradient(circle at 50% 30%, rgba(217, 70, 239, 0.3) 0%, transparent 70%)',
          lightingColor: 'rgba(217,70,239,0.2)',
          themeText: 'text-[#F472B6]',
          themeBorder: 'border-[#D946EF]/30',
          pairingTitle: 'Blush Gastronomic Pairings',
          pairings: ['Grilled Island Langoustine', 'Thin Prosciutto Curated Carpaccio', 'Heirloom Melon in Blossom Mint'],
          tastingHighlight: 'Crisp alpine water, lavender petal dust, wet limestone, and white mountain peaches.'
        };
      case 'sparkling-wine':
        return {
          title: 'Domaine Prestige Brut',
          vintageSubtitle: 'Champagne Gold & Sapphire Blue Vault',
          badgeText: 'Celestial Effervescence',
          heroDescription: 'The pinnacle of fine champagne double-fermentation. Pin-point mousse bubbles rising through dark sapphire shadows, carrying noble yeast aromas, sweet brioche crust, and honey apple crisp.',
          bgClass: 'bg-[#F59E0B]/5',
          containerGlow: 'shadow-[0_0_80px_rgba(245,158,11,0.15)]',
          lightingStyle: 'radial-gradient(circle at 50% 30%, rgba(15, 82, 186, 0.35) 0%, transparent 70%)',
          lightingColor: 'rgba(15,82,186,0.3)',
          themeText: 'text-[#F59E0B]',
          themeBorder: 'border-[#D4AF37]/40',
          pairingTitle: 'Sparkling Gastronomic Pairings',
          pairings: ['Chilled Golden Almas Caviar', 'Crisp Oyster Rockfeller', 'Light Truffled Sourdough Toast'],
          tastingHighlight: 'Sourdough starter dough, crystallized lemon peel, roasted almonds, and white field flowers.'
        };
      case 'dessert-wine':
        return {
          title: 'Nectar Liquoreux',
          vintageSubtitle: 'Rich Amber Gold & Autumn Wine Red',
          badgeText: 'Noble Rot Elixirs',
          heroDescription: 'Viscous, decadent, and majestic. Crafted only during dense autumn river fogs that yield noble botrytis, then manually harvested berry-by-berry for honeyed nectar intensity with majestic acidic spines.',
          bgClass: 'bg-[#D97706]/5',
          containerGlow: 'shadow-[0_0_80px_rgba(217,119,6,0.15)]',
          lightingStyle: 'radial-gradient(circle at 50% 30%, rgba(180, 83, 9, 0.35) 0%, transparent 70%)',
          lightingColor: 'rgba(180,83,9,0.25)',
          themeText: 'text-[#F59E0B]',
          themeBorder: 'border-[#B45309]/30',
          pairingTitle: 'Sweet Dessert Pairings',
          pairings: ['Seared Saffron Foie Gras', 'Aged Creamy Roquefort Blue', 'Warm Pear Tarte Tatin'],
          tastingHighlight: 'Liquid honey, saffron threads, dried candied apricot slices, and orange oil crust.'
        };
      case 'fortified-wine':
        return {
          title: 'Heritage Centurion',
          vintageSubtitle: 'Mahogany Oak, Dark Emerald & Port Cask',
          badgeText: 'Chronicles of Wooden Casks',
          heroDescription: 'Resting undisturbed inside dark oak barrels for generations. High-alcohol ports and custom tawny blends offering incredibly concentrated fig syrups, dry walnut oils, and infinite complex finishes.',
          bgClass: 'bg-[#10B981]/5',
          containerGlow: 'shadow-[0_0_80px_rgba(16,185,129,0.12)]',
          lightingStyle: 'radial-gradient(circle at 50% 30%, rgba(4, 106, 56, 0.4) 0%, transparent 70%)',
          lightingColor: 'rgba(4,106,56,0.3)',
          themeText: 'text-[#10B981]',
          themeBorder: 'border-[#10B981]/30',
          pairingTitle: 'Fortified Cask Pairings',
          pairings: ['Aged English Stilton Crusts', '78% Single-Origin Cocoa Ganache', 'Sea-Salt Glazed Pecans'],
          tastingHighlight: 'Polished mahogany wood, hazelnut extracts, dry mission fig skin, and balsamic syrup.'
        };
    }
  };

  const cfg = getCategoryConfig();

  // Custom particle parameters based on category
  const getParticleStyles = () => {
    switch (category) {
      case 'sparkling-wine':
        return { bg: 'bg-[#D4AF37]', shadow: '0 0 10px #D4AF37', count: 35 };
      case 'rose-wine':
        return { bg: 'bg-[#F472B6]', shadow: '0 0 10px #F472B6', count: 18 };
      case 'white-wine':
        return { bg: 'bg-[#34D399]', shadow: '0 0 10px #34D399', count: 15 };
      default:
        return { bg: 'bg-[#D4AF37]', shadow: '0 0 10px #D4AF37', count: 15 };
    }
  };

  const partStyle = getParticleStyles();
  const particles = Array.from({ length: partStyle.count }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 2,
    duration: Math.random() * 3 + 4
  }));

  return (
    <div id={`category-${category}-page`} className="relative min-h-screen bg-[#0A0A0A] text-[#F8F4E9] pt-28 pb-24 overflow-hidden">
      
      {/* 1. Dynamic Background Backlighting (Bespoke per category) */}
      <div 
        className="absolute inset-0 pointer-events-none z-0" 
        style={{ backgroundImage: cfg.lightingStyle }} 
      />

      {/* Decorative floral petals or gaseous floating dust blobs using Framer Motion */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: '100%', opacity: 0 }}
            animate={{
              y: '-20%',
              x: ['0px', Math.random() > 0.5 ? '20px' : '-20px', '0px'],
              opacity: [0, 0.6, 0.6, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear'
            }}
            className={`absolute rounded-full ${partStyle.bg}`}
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              boxShadow: partStyle.shadow
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Category Hero Block */}
        <div className="border border-gray-800/80 bg-black/60 backdrop-blur-md rounded-2xl p-8 md:p-12 mb-16 flex flex-col lg:flex-row items-center gap-10">
          <div className="lg:w-7/12 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 text-xs font-mono tracking-widest text-[#D4AF37] uppercase">
              <Award size={12} />
              {cfg.badgeText}
            </span>
            <span className="block text-xs font-mono tracking-widest text-gray-500 uppercase">
              {cfg.vintageSubtitle}
            </span>
            <h1 className="text-4xl md:text-6xl font-serif italic text-white font-light tracking-wide">
              {cfg.title}
            </h1>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              {cfg.heroDescription}
            </p>

            <div className="pt-4 flex flex-wrap gap-6 text-xs font-mono text-gray-400">
              <div className="flex items-center gap-2">
                <Compass size={14} className="text-[#D4AF37]" />
                <span>Single Parcel Vineyards</span>
              </div>
              <div className="flex items-center gap-2">
                <Leaf size={14} className="text-[#D4AF37]" />
                <span>Biodynamic Estate Sourced</span>
              </div>
            </div>
          </div>

          {/* Tasting Note Box */}
          <div className="lg:w-5/12 w-full bg-black/80 border border-gray-800 p-6 rounded-xl flex flex-col justify-between h-full min-h-[180px]">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-2 flex items-center gap-2">
                <Leaf size={12} /> Tasting Summary
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed font-light italic">
                "{cfg.tastingHighlight}"
              </p>
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-900">
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2">
                {cfg.pairingTitle}
              </h4>
              <div className="flex flex-wrap gap-2">
                {cfg.pairings.map((p, idx) => (
                  <span key={idx} className="text-[10px] bg-gray-950 px-2 py-1 rounded border border-gray-800/60 font-mono text-gray-300">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Product Showcase & Collection Grid */}
        <div className="mb-12">
          <div className="flex flex-col mb-8">
            <h2 className="text-2xl md:text-4xl font-serif italic text-white flex items-center gap-3">
              Ordered Bottlings
              <span className="text-xs font-mono px-2 py-1 rounded bg-[#D4AF37]/10 text-[#D4AF37] not-italic">{items.length} Limited Masterpieces</span>
            </h2>
            <div className="h-[1px] w-16 bg-[#D4AF37]/50 mt-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
            {items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                onMouseEnter={() => setHoveredWineId(item.id)}
                onMouseLeave={() => setHoveredWineId(null)}
                className="group relative border border-[#D4AF37]/20 bg-[#0F0F12]/80 backdrop-blur rounded-xl overflow-hidden shadow-2xl flex flex-col sm:flex-row justify-between"
                id={`wine-display-card-${item.id}`}
              >
                
                {/* Product Backglow */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 35% 50%, ${cfg.lightingColor} 0%, transparent 60%)`
                  }}
                />

                {/* Left Side: 3D-Float Bottle image container */}
                <div className="sm:w-5/12 bg-gradient-to-b from-black to-[#131316] p-6 flex items-center justify-center relative select-none border-b sm:border-b-0 sm:border-r border-gray-900">
                  <motion.div
                    animate={hoveredWineId === item.id ? { scale: 1.05, rotate: 2, y: -5 } : { scale: 1, rotate: 0, y: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="h-64 sm:h-72 flex items-center justify-center cursor-pointer"
                    onClick={() => onSelectWine(item)}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                  <span className="absolute bottom-3 left-4 text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                    {item.volume}
                  </span>
                </div>

                {/* Right Side: Showcase values & pricing */}
                <div className="sm:w-7/12 p-6 flex flex-col justify-between bg-[#0F0F12]/90">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase bg-[#D4AF37]/10 px-2 py-0.5 rounded">
                        {item.vintage}
                      </span>
                      <div className="flex items-center gap-1 text-[#D4AF37] text-xs font-mono">
                        <Star size={11} fill="#D4AF37" />
                        <span>{item.rating}</span>
                      </div>
                    </div>

                    <h3 
                      onClick={() => onSelectWine(item)}
                      className="text-xl md:text-2xl font-serif text-[#D4AF37] group-hover:text-white cursor-pointer transition-colors leading-tight"
                    >
                      {item.name}
                    </h3>
                    <p className="text-xs text-gray-400 font-light leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Pricing and Appraisal Navigation */}
                  <div className="mt-6 pt-4 border-t border-gray-950/40 flex items-center justify-between">
                    <div>
                      <span className="block text-[8px] font-mono text-gray-500 tracking-widest uppercase mb-1">Investment</span>
                      <span className="text-base font-semibold leading-tight text-[#D4AF37]">₹{item.price.toLocaleString()}</span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => onSelectWine(item)}
                        className="p-2.5 rounded border border-gray-800 text-gray-300 hover:text-white hover:border-[#D4AF37] transition-all cursor-pointer"
                        title="Appraise Wine details"
                        id={`btn-appraise-${item.id}`}
                      >
                        <Eye size={14} />
                      </button>

                      <button
                        onClick={() => {
                          onAddToCart(item, 1);
                        }}
                        className="px-4 py-2 rounded bg-gradient-to-r from-[#D4AF37] to-[#AA8010] hover:from-white hover:to-white text-black font-sans font-semibold text-[10px] tracking-widest uppercase cursor-pointer transition-all duration-300"
                        id={`btn-add-cart-list-${item.id}`}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
