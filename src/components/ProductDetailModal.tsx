import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WineItem } from '../types';
import { X, Star, Calendar, MapPin, ShoppingBag, Check } from 'lucide-react';

interface ProductDetailModalProps {
  item: WineItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (wine: WineItem, qnt: number) => void;
}

export default function ProductDetailModal({ item, isOpen, onClose, onAddToCart }: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'pairing' | 'reviews'>('info');

  if (!item) return null;

  const handleAdd = () => {
    onAddToCart(item, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-xl"
            id="modal-backdrop"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="relative w-full max-w-5xl bg-[#0F0F11]/90 border border-[#D4AF37]/20 rounded-xl overflow-hidden shadow-[0_0_60px_rgba(212,175,55,0.1)] z-10 flex flex-col md:flex-row text-[#F8F4E9]"
            id="product-modal-container"
          >
            {/* Left Column: Visual Showcase */}
            <div className="relative w-full md:w-5/12 bg-gradient-to-b from-[#16161a] to-black p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#D4AF37]/10 min-h-[400px]">
              
              {/* Backglow based on wine type */}
              <div 
                className={`absolute w-72 h-72 rounded-full blur-[100px] opacity-25 -z-10`} 
                style={{
                  backgroundColor: 
                    item.category === 'red-wine' ? '#5B0017' :
                    item.category === 'white-wine' ? '#046A38' :
                    item.category === 'rose-wine' ? '#A855F7' :
                    item.category === 'sparkling-wine' ? '#D4AF37' :
                    item.category === 'dessert-wine' ? '#D4AF37' : '#046A38'
                }}
              />

              {/* 3D Bottle Showcase with premium hover zoom */}
              <motion.div
                whileHover={{ scale: 1.08, rotateY: 10 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="relative cursor-pointer h-80 md:h-[450px] w-full flex items-center justify-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              <div className="absolute bottom-4 left-6 text-xs font-mono tracking-widest text-[#D4AF37]/75">
                {item.volume} • {item.alcoholByVolume} ABV
              </div>
            </div>

            {/* Right Column: Premium Information Panel */}
            <div className="w-full md:w-7/12 p-6 md:p-10 flex flex-col justify-between">
              <div>
                {/* Header */}
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase bg-[#D4AF37]/10 px-3 py-1 rounded-full">
                      {item.vintage} Vintage
                    </span>
                    <h2 className="text-3xl md:text-4xl font-serif text-[#D4AF37] mt-3 tracking-wide leading-tight">
                      {item.name}
                    </h2>
                    <p className="text-xs font-mono text-gray-400 mt-1 uppercase tracking-widest">
                      {item.grapeVariety}
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-1 rounded-full border border-gray-800 hover:border-[#D4AF37] transition-colors text-gray-400 hover:text-[#D4AF37]"
                    aria-label="Close details"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Rating & Price */}
                <div className="flex items-center justify-between md:justify-start gap-6 mt-5 py-3 border-y border-gray-800/60">
                  <div className="flex items-center gap-1.5 text-[#D4AF37]">
                    <Star size={16} fill="#D4AF37" />
                    <span className="text-sm font-semibold">{item.rating}</span>
                    <span className="text-xs text-gray-400">({item.reviews.length} Reserve Appraisals)</span>
                  </div>
                  <div className="text-right md:text-left flex flex-col font-mono text-[#D4AF37]">
                    <span className="text-lg md:text-xl font-semibold leading-none">₹{item.price.toLocaleString()}</span>
                  </div>
                </div>

                {/* Page Tabs */}
                <div className="flex border-b border-gray-800 mt-6 gap-6 text-sm font-mono tracking-wider">
                  <button
                    onClick={() => setActiveTab('info')}
                    className={`pb-2 transition-all relative ${activeTab === 'info' ? 'text-[#D4AF37] font-medium' : 'text-gray-400 hover:text-white'}`}
                  >
                    Tasting & Heritage
                    {activeTab === 'info' && <motion.div layoutId="modal-tab-line" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37]" />}
                  </button>
                  <button
                    onClick={() => setActiveTab('pairing')}
                    className={`pb-2 transition-all relative ${activeTab === 'pairing' ? 'text-[#D4AF37] font-medium' : 'text-gray-400 hover:text-white'}`}
                  >
                    Culinary Companions
                    {activeTab === 'pairing' && <motion.div layoutId="modal-tab-line" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37]" />}
                  </button>
                  <button
                    onClick={() => setActiveTab('reviews')}
                    className={`pb-2 transition-all relative ${activeTab === 'reviews' ? 'text-[#D4AF37] font-medium' : 'text-gray-400 hover:text-white'}`}
                  >
                    Reviews
                    {activeTab === 'reviews' && <motion.div layoutId="modal-tab-line" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37]" />}
                  </button>
                </div>

                {/* Tab Contents */}
                <div className="mt-6 min-h-[160px]">
                  {activeTab === 'info' && (
                    <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                      <p className="text-gray-300 font-light text-sm leading-relaxed">
                        {item.detailedDescription}
                      </p>
                      
                      {/* Tasting Notes Bullets */}
                      <div>
                        <h4 className="text-xs font-mono tracking-wider uppercase text-[#D4AF37] mb-2">Tasting Spectrum</h4>
                        <div className="flex flex-wrap gap-2">
                          {item.tastingNotes.map((note, index) => (
                            <span key={index} className="text-xs bg-gray-950 border border-gray-800/80 px-2.5 py-1 rounded text-gray-300 font-mono">
                              {note}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'pairing' && (
                    <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                      <p className="text-gray-300 font-light text-sm leading-relaxed">
                        Each bottle of Eagle Stack is forged to accompany the grandest culinary works. We suggest these master pairings to elevate your dining session.
                      </p>
                      <ul className="space-y-2">
                        {item.foodPairings.map((pair, index) => (
                          <li key={index} className="flex items-center gap-3 text-sm text-gray-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                            <span className="font-light">{pair}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}

                  {activeTab === 'reviews' && (
                    <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar">
                      {item.reviews.length === 0 ? (
                        <p className="text-center py-6 text-gray-500 text-xs font-mono">No feedback logged. Be the first to acquire.</p>
                      ) : (
                        item.reviews.map((rev) => (
                          <div key={rev.id} className="border-b border-gray-900 last:border-0 pb-4 mb-4 last:mb-0">
                            <div className="flex justify-between items-center text-xs text-gray-400 font-mono">
                              <span className="font-semibold text-gray-200">{rev.author}</span>
                              <div className="flex items-center gap-2">
                                <span className="flex text-[#D4AF37]">
                                  {Array.from({ length: rev.rating }).map((_, rIdx) => (
                                    <Star key={rIdx} size={10} fill="#D4AF37" />
                                  ))}
                                </span>
                                <span>{rev.date}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 text-[10px] text-[#D4AF37]/75 font-mono mt-0.5">
                              <MapPin size={10} />
                              <span>{rev.location}</span>
                            </div>
                            <p className="text-xs text-gray-300 font-light mt-2 italic leading-relaxed">
                              "{rev.comment}"
                            </p>
                          </div>
                        ))
                      )}
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Purchase Controls Section */}
              <div className="mt-8 pt-6 border-t border-gray-900 flex flex-wrap items-center justify-between gap-4">
                {/* Quantity Control */}
                <div className="flex items-center border border-gray-800 rounded bg-black/40 px-2 py-1">
                  <span className="text-xs font-mono uppercase text-gray-400 px-2">Qty</span>
                  <button
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((q) => q - 1)}
                    className="w-8 h-8 rounded hover:bg-white/5 flex items-center justify-center font-mono hover:text-[#D4AF37] disabled:opacity-30 disabled:hover:bg-transparent"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-mono text-sm">{quantity}</span>
                  <button
                    disabled={quantity >= item.stock}
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 rounded hover:bg-white/5 flex items-center justify-center font-mono hover:text-[#D4AF37] disabled:opacity-30"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart button */}
                <button
                  id="btn-add-to-cart-modal"
                  onClick={handleAdd}
                  disabled={added}
                  className={`flex-1 md:flex-initial min-w-[200px] py-3.5 px-8 rounded-lg font-sans font-medium text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all cursor-pointer shadow-lg ${
                    added
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gradient-to-r from-[#D4AF37] to-[#AA8010] text-[#0A0A0A] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                  }`}
                >
                  {added ? (
                    <>
                      <Check size={16} strokeWidth={3} />
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} />
                      Add to Cart
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
