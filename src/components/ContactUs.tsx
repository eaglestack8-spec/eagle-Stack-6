import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, Check, ShieldAlert, Sparkles } from 'lucide-react';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    preference: 'red-wine',
    note: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [proposalId, setProposalId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    // Generate a luxury order tracking ID
    const randomId = 'ES-ORD-' + Math.floor(100000 + Math.random() * 900000);
    setProposalId(randomId);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', preference: 'red-wine', note: '' });
    setSubmitted(false);
  };

  return (
    <section id="contact-us-view" className="py-24 bg-[#0A0A0A] text-[#F8F4E9] relative overflow-hidden">
      
      {/* Backgrows */}
      <div className="absolute top-1/4 right-[-10%] w-[35vw] h-[35vw] bg-[#046A38]/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[-10%] w-[35vw] h-[35vw] bg-[#D4AF37]/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#D4AF37] mb-2 inline-block">Private Membership</span>
          <h2 className="text-4xl md:text-6xl font-serif italic text-white font-light tracking-wide leading-tight">
            Secure Your <span className="text-[#D4AF37] not-italic font-normal">Order</span>
          </h2>
          <div className="h-[1px] w-24 bg-[#D4AF37]/35 mx-auto mt-4 mb-4"></div>
          <p className="max-w-xl mx-auto text-sm text-gray-400 font-light leading-relaxed">
            Due to our extreme collection scarcity, vintage release quantities are reserved primarily for registered private patrons and collector circles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Liaison Info & Map Vector Placeholder (5 Cols) */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <h3 className="text-3xl font-serif italic text-white tracking-wide leading-tight">
                Contact <span className="text-[#D4AF37] not-italic font-normal">Us</span>
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Connect directly with our master cellars for bespoke bulk investments, diplomatic banquets, or legacy estate tours in California.
              </p>
            </div>

            {/* Direct Link blocks */}
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 border border-gray-900 rounded bg-black/40">
                <Mail size={18} className="text-[#D4AF37] shrink-0 mt-1" />
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37]">Direct Courier</h4>
                  <p className="text-xs text-[#D4AF37] font-mono mt-1.5">
                    eaglestack8@gmail.com
                  </p>
                </div>
              </div>
            </div>

            {/* Premium Vector Google Map Placeholder as requested */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-gray-500">Château Coordinates</h4>
              <div className="relative h-48 border border-[#D4AF37]/20 rounded-xl overflow-hidden bg-[#0F0F12] flex flex-col items-center justify-center p-6 text-center group">
                {/* Background slate grid design */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b1b1e_1px,transparent_1px),linear-gradient(to_bottom,#1b1b1e_1px,transparent_1px)] bg-[size:16px_16px] opacity-20 pointer-events-none" />
                
                {/* Stylized vector map markers */}
                <div className="relative w-12 h-12 flex items-center justify-center rounded-full bg-black/80 border border-[#D4AF37]/50 shadow-[0_0_20px_rgba(212,175,55,0.2)] mb-3 group-hover:border-[#D4AF37] transition-all duration-300 z-10">
                  <MapPin size={20} className="text-[#D4AF37] animate-bounce" />
                </div>
                
                <span className="text-[10px] font-mono text-gray-400 bg-black/60 px-3 py-1 rounded-full border border-gray-900 z-10">
                  [GPS: 38.2975° N, 122.2869° W]
                </span>
                <span className="text-[9px] text-[#D4AF37] mt-1 tracking-widest uppercase font-sans">Napa Valley Private Reserves</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Proposal Form (7 Cols) */}
          <div className="lg:col-span-7 bg-[#0F0F12]/80 border border-[#D4AF37]/20 rounded-2xl p-8 md:p-10 shadow-2xl relative">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="proposal-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-serif text-[#D4AF37] tracking-wide leading-none">
                    Order Proposal Form
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-light">
                    Submit your details and select your catalog preferences. A Château counselor will reach out via encrypted voice or secure mail within 24 hours.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-gray-400" htmlFor="inp-name">
                        Patron Name *
                      </label>
                      <input
                        id="inp-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Sir Alistair Sterling"
                        className="w-full bg-black border border-gray-800 focus:border-[#D4AF37] rounded px-4 py-3 text-sm text-[#F8F4E9] placeholder-gray-600 focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono tracking-widest uppercase text-gray-400" htmlFor="inp-email">
                        Encrypted Email *
                      </label>
                      <input
                        id="inp-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="patron@estate-vault.com"
                        className="w-full bg-black border border-gray-800 focus:border-[#D4AF37] rounded px-4 py-3 text-sm text-[#F8F4E9] placeholder-gray-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Portfolio Preference */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono tracking-widest uppercase text-gray-400" htmlFor="select-preference">
                      Desired Order Focus
                    </label>
                    <select
                      id="select-preference"
                      value={formData.preference}
                      onChange={(e) => setFormData({ ...formData, preference: e.target.value })}
                      className="w-full bg-black border border-gray-800 focus:border-[#D4AF37] rounded px-4 py-3 text-sm text-[#F8F4E9] focus:outline-none transition-colors cursor-pointer font-sans"
                    >
                      <option value="red-wine">Grande Reserve Rouge (Cabernet / Pinot Noir)</option>
                      <option value="white-wine">Prestige Blanc (Chardonnay / Sauvignon Blanc)</option>
                      <option value="rose-wine">Grace Rosé Grand Cru (Mediterranean Blush)</option>
                      <option value="sparkling-wine">Domaine Prestige Sparkling (Fine Brut Champagne)</option>
                      <option value="dessert-wine">Nectar Liquoreux (Sweet Sauternes Elixir)</option>
                      <option value="fortified-wine">Vintage Centurion (Aged Port & Tawny)</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono tracking-widest uppercase text-gray-400" htmlFor="inp-note">
                      Special Orders / Private Notes
                    </label>
                    <textarea
                      id="inp-note"
                      rows={4}
                      value={formData.note}
                      onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                      placeholder="Specify if you require rare vintage releases, private banking bill options, or delivery coordinates to private ports..."
                      className="w-full bg-black border border-gray-800 focus:border-[#D4AF37] rounded px-4 py-3 text-sm text-[#F8F4E9] placeholder-gray-600 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    id="btn-submit-proposal"
                    type="submit"
                    className="w-full py-4 rounded bg-gradient-to-r from-[#D4AF37] to-[#AA8010] hover:from-white hover:to-white text-black font-sans font-bold text-xs tracking-widest uppercase cursor-pointer shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Send size={14} />
                    <span>Submit Order Proposal</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="proposal-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-10 space-y-6"
                >
                  <div className="w-16 h-16 rounded-full border border-emerald-500 bg-emerald-500/10 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                    <Check size={32} className="text-emerald-500" strokeWidth={3} />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono tracking-[0.2em] text-[#D4AF37] uppercase block">Proposal Lodged Successfully</span>
                    <h3 className="text-2xl font-sans font-light text-white">Welcome to the Inner Circle, {formData.name}</h3>
                  </div>

                  {/* Luxury allocation certificate badge */}
                  <div className="bg-black/80 border border-[#D4AF37]/30 rounded-lg p-5 max-w-md mx-auto space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-center gap-1 text-[#D4AF37] text-[10px] uppercase tracking-widest mb-2 font-semibold">
                      <Sparkles size={12} />
                      <span>OFFICIAL CHÂTEAU ORDER</span>
                    </div>
                    
                    <div className="flex justify-between text-gray-500">
                      <span>TRACKING NO:</span>
                      <span className="text-[#F8F4E9] text-right font-bold">{proposalId}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>PREFERENCE:</span>
                      <span className="text-gray-300 text-right uppercase">{formData.preference.replace('-', ' ')}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>STATUS:</span>
                      <span className="text-emerald-500 text-right font-bold tracking-widest animate-pulse">PENDING AUDIT</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed font-light">
                    Your proposal has been logged under priority queue. A senior sommelier will contact you at <span className="text-[#D4AF37] font-semibold">{formData.email}</span> shortly.
                  </p>

                  <button
                    onClick={handleReset}
                    className="px-6 py-2 border border-gray-800 hover:border-[#D4AF37] text-gray-400 hover:text-[#D4AF37] font-mono text-[10px] tracking-widest uppercase rounded cursor-pointer bg-transparent transition-colors mt-4"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
