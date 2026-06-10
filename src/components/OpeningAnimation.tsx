import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IMAGES } from '../data';

interface OpeningAnimationProps {
  onComplete: () => void;
}

export default function OpeningAnimation({ onComplete }: OpeningAnimationProps) {
  const [phase, setPhase] = useState<'black' | 'star' | 'open' | 'logo' | 'particles' | 'done'>('black');

  useEffect(() => {
    // Phase 1: Pure Black to Star trigger (short delay)
    const t1 = setTimeout(() => setPhase('star'), 400);
    // Phase 2: Start opening the curtain after shooting star finishes crossing
    const t2 = setTimeout(() => setPhase('open'), 1800);
    // Phase 3: Reveal logo and zoom
    const t3 = setTimeout(() => setPhase('logo'), 2800);
    // Phase 4: Luxury particles appear around logo
    const t4 = setTimeout(() => setPhase('particles'), 4000);
    // Phase 5: Complete the animation and transition to home
    const t5 = setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 6200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onComplete]);

  // Generate random particles
  const particles = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100 - 50, // width offset from center
    y: Math.random() * 100 - 50, // height offset from center
    size: Math.random() * 4 + 2,
    delay: Math.random() * 1.5,
    duration: Math.random() * 2 + 1.5,
  }));

  return (
    <div id="opening-anim-layer" className="fixed inset-0 z-50 bg-[#0A0A0A] overflow-hidden flex items-center justify-center select-none text-[#F8F4E9]">
      {/* Background Star Trails Canvas */}
      <AnimatePresence>
        {(phase === 'star' || phase === 'open') && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 pointer-events-none"
          >
            {/* Glowing gradient background trails */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#2E0854]/30 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-[#0F52BA]/25 rounded-full blur-[140px]" />
            <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-[#046A38]/20 rounded-full blur-[110px]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Glowing shooting star flying across */}
      {phase === 'star' && (
        <motion.div
          id="shooting-star"
          initial={{ x: '-150vw', y: '-30vh', opacity: 1 }}
          animate={{ x: '150vw', y: '60vh', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
          className="absolute z-10 w-80 h-[4px] bg-gradient-to-r from-transparent via-white to-transparent rotate-12 flex items-center justify-end"
          style={{
            boxShadow: '0 0 40px 10px rgba(255,255,255,0.8), 0 0 60px 20px rgba(46,8,84,0.6), 0 0 90px 30px rgba(15,82,186,0.4)',
          }}
        >
          {/* Sparkler head */}
          <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_15px_5px_#fff]" />
        </motion.div>
      )}

      {/* 3. Sliding Screen Curtain Opening */}
      <div className="absolute inset-0 flex flex-col pointer-events-none z-20">
        <motion.div
          animate={phase === 'open' || phase === 'logo' || phase === 'particles' || phase === 'done' ? { y: '-100%' } : { y: '0%' }}
          transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1] }}
          className="w-full h-1/2 bg-[#0A0A0A] border-b border-[#D4AF37]/10"
        />
        <motion.div
          animate={phase === 'open' || phase === 'logo' || phase === 'particles' || phase === 'done' ? { y: '100%' } : { y: '0%' }}
          transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1] }}
          className="w-full h-1/2 bg-[#0A0A0A] border-t border-[#D4AF37]/10"
        />
      </div>

      {/* 4. Logo Reveal stage */}
      {(phase === 'logo' || phase === 'particles' || phase === 'done') && (
        <div className="relative flex flex-col items-center justify-center z-30">
          
          {/* Golden glow back drop */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.5, opacity: [0, 0.6, 0.4] }}
            transition={{ duration: 2, ease: 'easeOut' }}
            className="absolute w-80 h-80 bg-gradient-to-tr from-[#2E0854]/40 via-[#D4AF37]/20 to-[#046A38]/30 rounded-full blur-[90px] -z-10"
          />

          <motion.div
            initial={{ scale: 2.2, opacity: 0 }}
            animate={{ scale: 1.0, opacity: 1 }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }} // smooth cinematic zoom-out
            className="flex flex-col items-center"
          >
            {/* Logo image if valid, otherwise fallback crown/eagle icon */}
            <div className="w-36 h-36 md:w-44 md:h-44 mb-6 rounded-full border border-[#D4AF37]/30 bg-black/60 p-4 shadow-[0_0_50px_rgba(212,175,55,0.15)] flex items-center justify-center backdrop-blur-md">
              <img
                src={IMAGES.logo}
                alt="EAGLE STACK"
                className="w-full h-full object-contain filter brightness-110 drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                referrerPolicy="no-referrer"
              />
            </div>

            <motion.h1
              initial={{ letterSpacing: '0.4em', opacity: 0 }}
              animate={{ letterSpacing: '0.2em', opacity: 1 }}
              transition={{ delay: 0.8, duration: 1.5 }}
              className="text-3xl md:text-5xl font-sans font-light tracking-[0.2em] text-[#F8F4E9] text-center"
            >
              EAGLE <span className="text-[#D4AF37] font-medium">STACK</span>
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 0.7 }}
              transition={{ delay: 1.4, duration: 1.2 }}
              className="mt-3 text-xs md:text-sm font-mono tracking-[0.4em] uppercase text-[#D4AF37]/90"
            >
              Exquisite Liquid Heritage
            </motion.p>
          </motion.div>

          {/* 5. Luxury particles hovering around the logo */}
          {(phase === 'particles' || phase === 'done') && (
            <div className="absolute inset-0 pointer-events-none">
              {particles.map((p) => (
                <motion.div
                  key={p.id}
                  initial={{ x: 0, y: 0, opacity: 0, scale: 0.5 }}
                  animate={{
                    x: p.x * 3,
                    y: p.y * 3 - 30,
                    opacity: [0, 0.9, 0.9, 0],
                    scale: [0.5, 1.2, 1.2, 0.2],
                  }}
                  transition={{
                    delay: p.delay,
                    duration: p.duration,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: Math.random() > 0.5 ? '#D4AF37' : '#F8F4E9',
                    boxShadow: '0 0 10px #D4AF37',
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    left: '50%',
                    top: '50%',
                  }}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Direct Skip Button to ensure superb usability */}
      <button
        id="btn-skip-anim"
        onClick={() => {
          setPhase('done');
          onComplete();
        }}
        className="absolute bottom-10 right-10 px-4 py-2 border border-[#D4AF37]/30 hover:border-[#D4AF37] text-xs font-mono text-[#D4AF37] uppercase tracking-widest bg-black/40 hover:bg-black/90 rounded cursor-pointer transition-all duration-300 z-40 backdrop-blur"
      >
        Skip Intro
      </button>
    </div>
  );
}
