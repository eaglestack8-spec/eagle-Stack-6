import React from 'react';
import { motion } from 'motion/react';
import { STATISTICS, IMAGES } from '../data';
import { Shield, Sparkles, Compass, Heart } from 'lucide-react';

export default function AboutUs() {
  const coreValues = [
    {
      icon: <Shield size={20} className="text-[#D4AF37]" />,
      title: 'Unyielding Standard',
      desc: 'We operate with zero compromise. From grape pruning to cork aging, each step is monitored by digital sensors and generational cellar maestros.'
    },
    {
      icon: <Sparkles size={20} className="text-[#D4AF37]" />,
      title: 'Cosmic Terroir',
      desc: 'Our parcels encompass rich volcanic slate soils, cool ocean sea mists, and specialized sun exposures that produce unmatched rich grape compounds.'
    },
    {
      icon: <Compass size={20} className="text-[#D4AF37]" />,
      title: 'Master Sommelier Panel',
      desc: 'Each vintage undergoes a triple blind-appraisal with award-winning masters before receiving its authentic gold eagle wax medallion seal.'
    }
  ];

  return (
    <section id="about-us-view" className="py-24 bg-[#0A0A0A] text-[#F8F4E9] relative overflow-hidden">
      
      {/* Decorative Backgrows */}
      <div className="absolute top-1/3 left-[-10%] w-[40vw] h-[40vw] bg-[#2E0854]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-[-10%] w-[40vw] h-[40vw] bg-[#0F52BA]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#D4AF37] mb-2 inline-block">Our Noble Heritage</span>
          <h2 className="text-4xl md:text-6xl font-serif italic text-white font-light tracking-wide leading-tight">
            The Story of <span className="text-[#D4AF37] not-italic font-normal">Eagle Stack</span>
          </h2>
          <div className="h-[1px] w-24 bg-[#D4AF37]/35 mx-auto mt-4 mb-4"></div>
          <p className="max-w-xl mx-auto text-sm text-gray-400 font-light leading-relaxed">
            Cultivating extreme excellence, we blend millennia-old traditional viticulture with elite state-of-the-art cellar aging techniques to shape liquid monuments.
          </p>
        </div>

        {/* Narrative / Two Column Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-serif italic text-white tracking-wide leading-snug">
              An Inheritance of Pure <span className="text-[#D4AF37] not-italic font-normal">Prestige</span>
            </h3>
            
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Founded in the high granite slopes of Napa Valley in 2008, Eagle Stack was conceived to create a wine catalog completely detached from volume constraints. We do not crop for maximum yields. Instead, our vines are trained to focus all mineral force into a tiny, intensely concentrated handful of grapes per plant.
            </p>
            
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              Every bottle that carries our official gold eagle crest is a monument to time. Hand-harvested in moonlit conditions when sweet acids are at their peak, fermented in custom amphorae, and nurtured under pristine subterranean vaults, these wines contain the memory of exceptional years.
            </p>

            <blockquote className="border-l-2 border-[#D4AF37] pl-4 italic text-xs text-[#D4AF37]/90 font-mono py-1">
              "We assemble other-worldly vintages. Not to compete with the industry, but to transcend it." <br />
              <span className="text-gray-500 uppercase tracking-widest mt-2 block not-italic">— Sommelier Chef de Caves</span>
            </blockquote>
          </motion.div>

          {/* Premium Image Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative h-[400px] rounded-2xl border border-[#D4AF37]/20 overflow-hidden shadow-2xl flex items-center justify-center p-8 bg-black/50"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60 z-10" />
            <img
              src={IMAGES.cellarBg}
              alt="Eagle Stack Vault Room"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
              referrerPolicy="no-referrer"
            />
            
            {/* Overlay Crest Logo */}
            <div className="relative z-20 flex flex-col items-center text-center p-6 bg-black/75 border border-[#D4AF37]/35 rounded-xl max-w-sm backdrop-blur-md">
              <div className="w-16 h-16 rounded-full border border-[#D4AF37] p-1.5 mb-4 bg-black">
                <img src={IMAGES.logo} alt="Crest" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              </div>
              <h4 className="text-xs font-mono uppercase tracking-[0.4em] text-[#D4AF37]">Château Medallion</h4>
              <p className="text-[10px] text-gray-400 mt-2 leading-relaxed">
                Individually appraised, hand-certified, and wax sealed by our head sommelier in California.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Animated Statistics Block */}
        <div className="border border-gray-800 bg-[#0F0F12]/80 backdrop-blur-md rounded-2xl p-8 md:p-12 mb-24">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-gray-900">
            {STATISTICS.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="pt-6 lg:pt-0 lg:px-4 flex flex-col items-center justify-center"
                id={`stat-block-${idx}`}
              >
                <span className="text-3xl md:text-4xl font-mono text-[#D4AF37] font-semibold tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-gray-400 mt-3">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues.map((val, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="border border-[#D4AF37]/20 bg-[#0F0F12]/40 p-6 rounded-xl hover:border-[#D4AF37] transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-full border border-[#D4AF37]/30 bg-black flex items-center justify-center mb-6">
                {val.icon}
              </div>
              <h4 className="text-xl font-serif text-[#D4AF37] mb-3">{val.title}</h4>
              <p className="text-xs text-gray-400 font-light leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
