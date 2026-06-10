import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, WineItem } from '../types';
import { X, Trash2, ShoppingBag, CreditCard, Sparkles, Truck, Check } from 'lucide-react';

interface CartSliderProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (wineId: string, quantity: number) => void;
  onRemoveItem: (wineId: string) => void;
  onClearCart: () => void;
}

export default function CartSlider({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartSliderProps) {
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [showDetailsForm, setShowDetailsForm] = useState(false);
  const [customerDetails, setCustomerDetails] = useState({
    contact: '',
    address: '',
  });
  const [formError, setFormError] = useState('');
  const [testMailUrl, setTestMailUrl] = useState<string | null>(null);

  const subtotal = cartItems.reduce((acc, item) => acc + item.wine.price * item.quantity, 0);
  const taxes = Math.round(subtotal * 0.08); // Luxury tax
  const securityOrderFee = subtotal > 0 ? 9960 : 0; // Armored delivery & climate security
  const total = subtotal + taxes + securityOrderFee;

  const handleProceedToDetails = () => {
    setShowDetailsForm(true);
  };

  const handleCheckout = async () => {
    if (!customerDetails.contact.trim()) {
      setFormError('Please provide a contact number or email ID to initiate your order.');
      return;
    }
    setFormError('');
    setCheckingOut(true);

    const generatedOrderId = 'ES-ORD-' + Math.floor(100000 + Math.random() * 900000);

    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerDetails,
          cartItems,
          orderId: generatedOrderId,
          total,
          subtotal,
          taxes,
          securityOrderFee,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to dispatch order notification');
      }

      const data = await response.json();
      if (data.testUrl) {
        setTestMailUrl(data.testUrl);
      } else {
        setTestMailUrl(null);
      }

      setOrderId(generatedOrderId);
      setCheckingOut(false);
      setCheckoutComplete(true);
    } catch (err: any) {
      console.error('Error dispatching order:', err);
      setFormError(`An error occurred while routing your luxury order: ${err.message || err}. Please try again.`);
      setCheckingOut(false);
    }
  };

  const handleFinish = () => {
    onClearCart();
    setCheckoutComplete(false);
    setShowDetailsForm(false);
    setCustomerDetails({ contact: '', address: '' });
    setFormError('');
    setTestMailUrl(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="cart-drawer-layer" className="fixed inset-0 z-50 overflow-hidden text-[#F8F4E9]">
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            id="cart-backdrop"
          />

          {/* Drawer Wrapper */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="w-screen max-w-lg bg-[#0C0C0E]/95 border-l border-[#D4AF37]/25 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col justify-between"
              id="cart-sidebar-panel"
            >
              {/* Header */}
              <div className="p-6 border-b border-gray-900/80 flex justify-between items-center bg-black/40">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag size={20} className="text-[#D4AF37]" />
                  <h2 className="text-lg font-sans font-medium tracking-wide uppercase">Your Private Cellar</h2>
                  <span className="text-xs text-gray-500 font-mono bg-gray-900/40 px-2 py-0.5 rounded">
                    ({cartItems.length} lines)
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="p-1 rounded-full border border-gray-800 hover:border-[#D4AF37] transition-all hover:text-[#D4AF37] text-gray-400 cursor-pointer"
                  aria-label="Close cart"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                <AnimatePresence mode="wait">
                  {checkoutComplete ? (
                    <motion.div
                      key="conf"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8 space-y-6 flex flex-col items-center justify-center my-auto min-h-[400px]"
                    >
                      <div className="w-16 h-16 rounded-full border border-emerald-500 bg-emerald-500/10 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.35)]">
                        <Check size={28} className="text-emerald-500" strokeWidth={3} />
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs font-mono tracking-[0.2em] text-[#D4AF37] uppercase">Vintages Secured</span>
                        <h3 className="text-xl font-sans font-light">Order Dispatch Initiated</h3>
                      </div>

                      <p className="text-xs text-gray-400 max-w-xs leading-relaxed font-light font-sans">
                        Our subterranean vault crew has begun retrieving your items, placing them into custom climate-controlled security vaults for courier delivery.
                      </p>

                      {/* Dispatch sheet */}
                      <div className="w-full bg-black/80 border border-[#D4AF37]/30 rounded-lg p-5 font-mono text-[11px] text-left space-y-2.5">
                        <div className="flex items-center justify-center gap-1 text-[10px] uppercase text-[#D4AF37] font-semibold mb-2">
                          <Truck size={12} />
                          <span>Armored Transit Dispatch</span>
                        </div>
                        <div className="flex justify-between text-gray-500">
                          <span>ORDER KEY:</span>
                          <span className="text-white font-bold">{orderId}</span>
                        </div>
                        <div className="flex justify-between text-gray-500">
                          <span>PATRON CONTACT:</span>
                          <span className="text-white font-semibold truncate max-w-[180px]" title={customerDetails.contact}>
                            {customerDetails.contact}
                          </span>
                        </div>
                        {customerDetails.address && (
                          <div className="flex justify-between items-start text-gray-500">
                            <span>DELIVERY DEST:</span>
                            <span className="text-white text-right font-semibold max-w-[180px] break-words">
                              {customerDetails.address}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between items-start text-gray-500">
                          <span>TOTAL VALUE:</span>
                          <div className="text-right flex flex-col items-end">
                            <span className="text-[#D4AF37] font-semibold">₹{total.toLocaleString()} INR</span>
                          </div>
                        </div>
                        <div className="flex justify-between text-gray-500">
                          <span>TEMPERATURE:</span>
                          <span className="text-cyan-400">12.5°C CONSTANT</span>
                        </div>
                        <div className="flex justify-between text-gray-500 border-t border-gray-900/60 pt-2 mt-1">
                          <span>NOTIFIED OWNER:</span>
                          <span className="text-emerald-450 font-semibold uppercase text-right truncate max-w-[170px]" title="eaglestack8@gmail.com">eaglestack8@gmail.com</span>
                        </div>
                      </div>

                      {testMailUrl && (
                        <div className="bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-lg p-4 w-full text-center space-y-2">
                          <p className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase">✉️ Developer Mail Preview ✉️</p>
                          <p className="text-[11px] text-gray-400 leading-normal font-sans">
                            A live test email was intercepted. Click below to inspect the full HTML receipt dispatched to the owner:
                          </p>
                          <a
                            href={testMailUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block py-2 px-3 bg-[#D4AF37] hover:bg-white text-black font-mono font-bold text-[10px] uppercase tracking-wider rounded transition-colors"
                          >
                            Open Test Mail Preview
                          </a>
                        </div>
                      )}

                      <button
                        onClick={handleFinish}
                        className="w-full py-4 bg-gradient-to-r from-[#D4AF37] to-[#AA8010] hover:from-white hover:to-white text-black font-sans font-bold text-xs tracking-widest uppercase rounded cursor-pointer transition-all duration-300"
                      >
                        Acknowledge Order
                      </button>
                    </motion.div>
                  ) : showDetailsForm ? (
                    <motion.div
                      key="details-form"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6 text-left"
                    >
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => {
                            setShowDetailsForm(false);
                            setFormError('');
                          }}
                          className="text-[#D4AF37] font-mono text-[10px] uppercase tracking-widest hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          ← Adjust Cellar Items
                        </button>
                        <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-0.5 rounded">Patron Identity</span>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-xl font-sans font-light">Patron Sourcing Security</h3>
                        <p className="text-[11px] text-gray-400 leading-relaxed font-light font-sans">
                          Our oenological masterpieces are allocated with verified luxury custody. Please provide your direct communications address.
                        </p>
                      </div>

                      {formError && (
                        <div className="p-3 bg-[#5B0017]/30 border border-[#5B0017] rounded text-red-300 text-xs font-mono leading-relaxed">
                          {formError}
                        </div>
                      )}

                      <div className="space-y-4 pt-1">
                        {/* Contact info input */}
                        <div className="space-y-2">
                          <label className="block text-[10px] font-mono tracking-widest uppercase text-gray-400" htmlFor="cart-contact-info">
                            Contact Number / Email ID <span className="text-[#D4AF37]">*</span>
                          </label>
                          <input
                            type="text"
                            id="cart-contact-info"
                            placeholder="+91 XXXXX XXXXX or patron@eaglestack.com"
                            value={customerDetails.contact}
                            onChange={(e) => {
                              setCustomerDetails({ ...customerDetails, contact: e.target.value });
                              if (formError) setFormError('');
                            }}
                            className="w-full bg-black border border-gray-950 focus:border-[#D4AF37] rounded px-4 py-3 text-xs text-[#F8F4E9] placeholder-gray-600 focus:outline-none transition-colors font-sans"
                            required
                          />
                        </div>

                        {/* Cellar Delivery address input */}
                        <div className="space-y-2">
                          <label className="block text-[10px] font-mono tracking-widest uppercase text-gray-400" htmlFor="cart-delivery-address">
                            Cellar Delivery Address <span className="text-gray-600">(Optional)</span>
                          </label>
                          <textarea
                            id="cart-delivery-address"
                            placeholder="Enter private cellar destination or estate address (optional)"
                            value={customerDetails.address}
                            onChange={(e) => setCustomerDetails({ ...customerDetails, address: e.target.value })}
                            className="w-full bg-black border border-gray-950 focus:border-[#D4AF37] rounded px-4 py-3 text-xs text-[#F8F4E9] placeholder-gray-600 focus:outline-none transition-colors h-28 resize-none font-sans leading-relaxed"
                          />
                        </div>
                      </div>

                      {/* Luxury Notice */}
                      <div className="bg-black/40 border border-gray-900 rounded p-4 font-mono text-[10px] text-gray-500 leading-normal space-y-1">
                        <p className="text-gray-450 uppercase tracking-wider font-semibold">💎 LUXURY INVENTORY CONTROL</p>
                        <p>Providing custom contact coordinates guarantees your reservation within our underground carbon-controlled chambers for up to 72 hours.</p>
                      </div>
                    </motion.div>
                  ) : cartItems.length === 0 ? (
                    <motion.div
                      key="empty-cart"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-20 space-y-4 text-gray-500 flex flex-col items-center justify-center h-full min-h-[300px]"
                    >
                      <div className="w-12 h-12 rounded-full border border-gray-900 bg-gray-950/40 flex items-center justify-center text-gray-400 mb-2">
                        <ShoppingBag size={20} />
                      </div>
                      <p className="text-xs font-mono tracking-widest uppercase">Your wine cellar is empty</p>
                      <p className="text-[11px] font-sans font-light max-w-[240px] text-gray-600 leading-normal">
                        Browse our elite collections of rouges, blancs, and champagnes and begin adding legacy cases.
                      </p>
                      <button
                        onClick={onClose}
                        className="mt-4 px-4 py-2 border border-gray-800 hover:border-[#D4AF37] text-xs font-mono uppercase tracking-widest text-[#D4AF37] hover:bg-white/5 rounded cursor-pointer transition-colors"
                      >
                        Return to Vault
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div key="item-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                      {cartItems.map((item) => (
                        <div
                          key={item.wine.id}
                          className="flex items-center gap-4 bg-black/40 border border-gray-900 rounded p-4 relative group"
                        >
                          {/* Bottle showcase thumbnail */}
                          <div className="w-16 h-20 bg-gradient-to-b from-black to-zinc-950 rounded flex items-center justify-center shrink-0 border border-gray-800">
                            <img
                              src={item.wine.image}
                              alt={item.wine.name}
                              className="h-16 object-contain filter drop-shadow-[0_5px_10px_rgba(0,0,0,0.5)]"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          {/* Detail text */}
                          <div className="flex-1 min-w-0">
                            <span className="text-[9px] font-mono text-[#D4AF37]/80 uppercase block">
                              {item.wine.vintage} Vintage • {item.wine.volume}
                            </span>
                            <h4 className="text-sm font-sans font-light text-white truncate pr-6 tracking-wide mt-0.5 animate-pulse-once">
                              {item.wine.name}
                            </h4>
                            <div className="flex justify-between items-center mt-2.5">
                              {/* Quantity management */}
                              <div className="flex items-center border border-gray-900 rounded bg-[#0A0A0B] px-1.5 py-0.5 text-xs font-mono">
                                <button
                                  onClick={() => onUpdateQuantity(item.wine.id, item.quantity - 1)}
                                  className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-white"
                                  disabled={item.quantity <= 1}
                                >
                                  -
                                </button>
                                <span className="w-6 text-center text-[11px] font-semibold">{item.quantity}</span>
                                <button
                                  onClick={() => onUpdateQuantity(item.wine.id, item.quantity + 1)}
                                  className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-white"
                                  disabled={item.quantity >= item.wine.stock}
                                >
                                  +
                                </button>
                              </div>

                              <div className="text-right flex flex-col items-end">
                                <span className="text-xs font-mono font-semibold text-[#D4AF37]">
                                  ₹{(item.wine.price * item.quantity).toLocaleString()}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Delete Item Button */}
                          <button
                            onClick={() => onRemoveItem(item.wine.id)}
                            className="absolute top-4 right-4 text-gray-600 hover:text-[#5B0017] transition-colors cursor-pointer"
                            title="Remove line"
                            id={`btn-cart-remove-${item.wine.id}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer Breakdown (only if cart not empty and not completed) */}
              {cartItems.length > 0 && !checkoutComplete && (
                <div className="p-6 border-t border-gray-900/80 space-y-4 bg-black/40">
                  <div className="space-y-3 text-xs font-mono tracking-wider text-gray-400">
                    <div className="flex justify-between items-start">
                      <span>VINTAGE SUB-TOTAL:</span>
                      <div className="text-right flex flex-col items-end">
                        <span className="text-gray-200">₹{subtotal.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-start">
                      <span>LUXURY VAT (8%):</span>
                      <div className="text-right flex flex-col items-end">
                        <span className="text-gray-200">₹{taxes.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-start border-b border-gray-900/60 pb-2">
                      <span>CLIMATE FLUX SECURE FEE:</span>
                      <div className="text-right flex flex-col items-end">
                        <span className="text-gray-200">₹{securityOrderFee.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-start text-sm text-[#D4AF37] font-semibold pt-1">
                      <span>SECURED INVEST TOTAL:</span>
                      <div className="text-right flex flex-col items-end">
                        <span className="font-bold text-[#D4AF37]">₹{total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    id="btn-cart-checkout"
                    onClick={showDetailsForm ? handleCheckout : handleProceedToDetails}
                    disabled={checkingOut}
                    className="w-full mt-2 py-4 bg-gradient-to-r from-[#D4AF37] to-[#AA8010] hover:from-white hover:to-white text-black font-sans font-bold text-xs tracking-widest uppercase rounded cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                  >
                    {checkingOut ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        <span>Validating Sourcing Integrity...</span>
                      </>
                    ) : showDetailsForm ? (
                      <>
                        <CreditCard size={14} />
                        <span>Confirm & Initiate Order</span>
                      </>
                    ) : (
                      <>
                        <CreditCard size={14} />
                        <span>Initiate Order</span>
                      </>
                    )}
                  </button>

                  <p className="text-[10px] text-center text-gray-500 font-mono tracking-widest">
                    * SECURED IN 12.5°C PRESSURE-BALANCED REFRIGERATED FREIGHT.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
