import React, { useState } from 'react';
import { WineCategory } from '../types';
import { IMAGES } from '../data';
import { Menu, X, ShoppingCart, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentTab: WineCategory;
  onTabChange: (tab: WineCategory) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navbar({ currentTab, onTabChange, cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems: { id: WineCategory; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'red-wine', label: 'Red Wine' },
    { id: 'white-wine', label: 'White Wine' },
    { id: 'rose-wine', label: 'Rosé Wine' },
    { id: 'sparkling-wine', label: 'Sparkling' },
    { id: 'dessert-wine', label: 'Dessert' },
    { id: 'fortified-wine', label: 'Fortified' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (tabId: WineCategory) => {
    onTabChange(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-black/45 backdrop-blur-md border-b border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Mark */}
          <div
            id="brand-logo-trigger"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-12 h-12 flex items-center justify-center p-0.5 rounded-lg border border-[#D4AF37]/30 bg-black/40 group-hover:border-[#D4AF37] group-hover:shadow-[0_0_15px_rgba(212,175,55,0.25)] transition-all duration-300">
              <img
                src={IMAGES.logo}
                alt="Eagle Stack Logo"
                className="w-full h-full object-contain filter group-hover:scale-110 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-serif tracking-[0.18em] uppercase text-[#D4AF37] group-hover:text-white transition-colors leading-none">
                Eagle Stack
              </span>
              <span className="text-[8px] font-mono tracking-[0.3em] uppercase text-gray-400 mt-1 leading-none">
                Estates • Reserve
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main Navigation">
            {menuItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-2 text-xs font-mono tracking-widest uppercase transition-colors cursor-pointer ${
                    isActive ? 'text-[#D4AF37] font-semibold' : 'text-gray-300 hover:text-[#D4AF37]'
                  }`}
                  id={`nav-item-${item.id}`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-bg"
                      className="absolute inset-0 bg-[#D4AF37]/5 border-t border-[#D4AF37]/25 rounded"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Utilities: Shopping Cart Trigger & Menu Toggle */}
          <div className="flex items-center gap-4">
            
            {/* Fine Collector Cart Toggle */}
            <button
              id="btn-cart-toggle"
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full border border-gray-800 bg-black/30 hover:border-[#D4AF37] transition-all duration-300 group cursor-pointer"
              aria-label="Open Cart"
            >
              <ShoppingCart size={18} className="text-gray-300 group-hover:text-[#D4AF37] transition-colors" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-[#D4AF37] text-black font-sans font-extrabold text-[10px] rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(212,175,55,0.6)]"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded border border-gray-800 text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t border-[#D4AF37]/10 bg-black/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-4 py-6 space-y-2">
              {menuItems.map((item) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-4 py-3 text-xs font-mono tracking-widest uppercase rounded border ${
                      isActive
                        ? 'text-[#D4AF37] border-[#D4AF37]/20 bg-[#D4AF37]/5 font-semibold'
                        : 'text-gray-400 border-transparent hover:text-[#D4AF37] hover:bg-gray-900/50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
