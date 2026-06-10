import React, { useState, useEffect } from 'react';
import { WineCategory, WineItem, CartItem } from './types';
import OpeningAnimation from './components/OpeningAnimation';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategoryCards from './components/CategoryCards';
import WinePageTemplate from './components/WinePageTemplate';
import ProductDetailModal from './components/ProductDetailModal';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import CartSlider from './components/CartSlider';
import Footer from './components/Footer';
import { IMAGES } from './data';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Compass, Sparkles, AlertTriangle } from 'lucide-react';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [currentTab, setCurrentTab] = useState<WineCategory>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedWine, setSelectedWine] = useState<WineItem | null>(null);

  // Load cart from localStorage initially if present
  useEffect(() => {
    try {
      const stored = localStorage.getItem('eagle_stack_cart');
      if (stored) {
        setCart(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load vintage cart state.', e);
    }
  }, []);

  // Save cart changes
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    try {
      localStorage.setItem('eagle_stack_cart', JSON.stringify(newCart));
    } catch (e) {
      console.error('Failed to save vintage cart state.', e);
    }
  };

  const handleAddToCart = (wine: WineItem, qnt: number = 1) => {
    const existing = cart.find((item) => item.wine.id === wine.id);
    if (existing) {
      const updated = cart.map((item) =>
        item.wine.id === wine.id
          ? { ...item, quantity: Math.min(item.wine.stock, item.quantity + qnt) }
          : item
      );
      saveCart(updated);
    } else {
      saveCart([...cart, { wine, quantity: qnt }]);
    }
  };

  const handleUpdateQuantity = (wineId: string, qnt: number) => {
    const updated = cart.map((item) =>
      item.wine.id === wineId ? { ...item, quantity: qnt } : item
    );
    saveCart(updated);
  };

  const handleRemoveItem = (wineId: string) => {
    const updated = cart.filter((item) => item.wine.id !== wineId);
    saveCart(updated);
  };

  const handleClearCart = () => {
    saveCart([]);
  };

  // Scroll category view into page center
  const scrollToCategories = () => {
    const el = document.getElementById('categories-grid-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div id="eagle-stack-app-root" className="min-h-screen bg-[#0A0A0A] text-[#F8F4E9] flex flex-col justify-between selection:bg-[#D4AF37] selection:text-black">
      
      {/* 1. Cinematic Luxury Intro Veil */}
      <AnimatePresence>
        {showIntro && (
          <OpeningAnimation onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      {/* Main app visibility based on intro completion */}
      {!showIntro && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="flex flex-col min-h-screen"
        >
          {/* Sticky Glass Navbar */}
          <Navbar
            currentTab={currentTab}
            onTabChange={setCurrentTab}
            cartCount={totalCartCount}
            onOpenCart={() => setCartOpen(true)}
          />

          {/* Dynamic Content Routing Panels */}
          <main className="flex-grow">
            <AnimatePresence mode="wait">
              {currentTab === 'home' && (
                <motion.div
                  key="home-page"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Hero banner */}
                  <HeroSection
                    onExploreClick={scrollToCategories}
                    onExploreCategories={scrollToCategories}
                  />

                  {/* Curated category cards */}
                  <CategoryCards onSelectCategory={setCurrentTab} />

                  {/* Château Teaser Panel */}
                  <section className="py-24 bg-[#080809] border-t border-gray-900/60 relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#2E0854]/5 rounded-full blur-[90px] pointer-events-none" />
                    
                    <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
                      <div className="w-12 h-12 rounded-full border border-[#D4AF37]/35 bg-black p-2 mx-auto flex items-center justify-center">
                        <Award size={20} className="text-[#D4AF37]" />
                      </div>
                      <h2 className="text-2xl md:text-4xl font-sans font-light tracking-wide text-white">
                        Private Order Privileges
                      </h2>
                      <p className="text-sm text-gray-400 leading-relaxed font-light max-w-2xl mx-auto">
                        Becoming a member of the Eagle Stack Circle grants instant access to exclusive museum collections, historical single-cask vaults, and direct-to-cellar armored transport courier routes. Experience the world's most desired oenological works.
                      </p>
                      
                      <div className="pt-4">
                        <button
                          onClick={() => {
                            setCurrentTab('contact');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="px-6 py-3 border border-[#D4AF37]/45 hover:border-[#D4AF37] text-[#D4AF37] text-xs font-mono tracking-widest uppercase hover:bg-white/5 cursor-pointer rounded transition-all duration-300"
                        >
                          Request Patron Membership
                        </button>
                      </div>
                    </div>
                  </section>
                </motion.div>
              )}

              {/* Dynamic Categories */}
              {['red-wine', 'white-wine', 'rose-wine', 'sparkling-wine', 'dessert-wine', 'fortified-wine'].includes(currentTab) && (
                <motion.div
                  key={`cat-${currentTab}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <WinePageTemplate
                    category={currentTab as any}
                    onSelectWine={setSelectedWine}
                    onAddToCart={handleAddToCart}
                  />
                </motion.div>
              )}

              {/* About Us Story tab */}
              {currentTab === 'about' && (
                <motion.div
                  key="about-app-page"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <AboutUs />
                </motion.div>
              )}

              {/* Contact Sommelier tab */}
              {currentTab === 'contact' && (
                <motion.div
                  key="contact-app-page"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <ContactUs />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {/* Luxury Footer */}
          <Footer onTabChange={setCurrentTab} />

          {/* Appraisal Detail Overlay */}
          <ProductDetailModal
            item={selectedWine}
            isOpen={selectedWine !== null}
            onClose={() => setSelectedWine(null)}
            onAddToCart={handleAddToCart}
          />

          {/* Sliding Translucent Trolley Cart */}
          <CartSlider
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            cartItems={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />
        </motion.div>
      )}
    </div>
  );
}
