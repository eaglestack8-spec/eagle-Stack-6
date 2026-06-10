import React from 'react';
import { WineCategory } from '../types';
import { IMAGES, BRAND_NAME } from '../data';
import { Mail, Phone, MapPin, Instagram, Facebook, Award } from 'lucide-react';

interface FooterProps {
  onTabChange: (tab: WineCategory) => void;
}

export default function Footer({ onTabChange }: FooterProps) {
  const categories: { id: WineCategory; label: string }[] = [
    { id: 'red-wine', label: 'Grand Red Reserve' },
    { id: 'white-wine', label: 'Elite White Collection' },
    { id: 'rose-wine', label: 'Provencal Rosé Line' },
    { id: 'sparkling-wine', label: 'Sparkling Champagne' },
    { id: 'dessert-wine', label: 'Noble Sweet Nectars' },
    { id: 'fortified-wine', label: 'Vintage Fortified Casks' },
  ];

  const quickLinks: { id: WineCategory; label: string }[] = [
    { id: 'home', label: 'Home Vault' },
    { id: 'about', label: 'Our Heritage' },
    { id: 'contact', label: 'Contact Sommelier' }
  ];

  const handleLinkClick = (tabId: WineCategory) => {
    onTabChange(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0A0A0A] text-[#F8F4E9] border-t border-[#D4AF37]/15 overflow-hidden pt-16 pb-12">
      {/* Decorative vertical lines */}
      <div className="absolute inset-y-0 left-10 w-[1px] bg-gradient-to-b from-[#D4AF37]/5 via-transparent to-transparent hidden lg:block" />
      <div className="absolute inset-y-0 right-10 w-[1px] bg-gradient-to-b from-[#D4AF37]/5 via-transparent to-transparent hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 flex items-center justify-center p-0.5 rounded-lg border border-[#D4AF37]/25 bg-black">
                <img
                  src={IMAGES.logo}
                  alt="Eagle Stack Logo"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="text-lg font-serif tracking-[0.2em] uppercase text-white font-light">
                  Eagle <span className="text-[#D4AF37] font-medium">Stack</span>
                </span>
                <span className="block text-[8px] font-mono uppercase tracking-[0.3em] text-[#D4AF37]/60 mt-1">
                  Est. 2008
                </span>
              </div>
            </div>
            <p className="text-gray-400 font-light text-sm leading-relaxed max-w-sm">
              An institution of luxury winemaking, cultivating exceptional, multi-thousand dollar vintages prized by global connoisseurs and modern dynasties.
            </p>
            <div className="flex items-center gap-4 text-[#D4AF37]/80">
              <a href="#instagram" className="hover:text-white transition-colors" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#facebook" className="hover:text-white transition-colors" aria-label="Facebook">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-sans tracking-[0.15em] uppercase text-[#D4AF37] font-medium mb-6">
              Menu Vault
            </h3>
            <ul className="space-y-3.5 text-sm font-mono tracking-wider text-gray-400">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className="hover:text-[#D4AF37] transition-colors hover:translate-x-1 duration-200 transform inline-block cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Wine Portfolios */}
          <div>
            <h3 className="text-sm font-sans tracking-[0.15em] uppercase text-[#D4AF37] font-medium mb-6">
              Grand Portfolios
            </h3>
            <ul className="space-y-3.5 text-sm font-mono tracking-wider text-gray-400">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => handleLinkClick(cat.id)}
                    className="hover:text-[#D4AF37] transition-colors hover:translate-x-1 duration-200 transform inline-block cursor-pointer"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Sommelier */}
          <div className="space-y-5 text-sm">
            <h3 className="text-sm font-sans tracking-[0.15em] uppercase text-[#D4AF37] font-medium mb-6">
              Contact Us
            </h3>
            <div className="flex items-center gap-3.5 text-gray-300">
              <Mail size={16} className="text-[#D4AF37] shrink-0" />
              <span className="font-mono text-[#D4AF37]">eaglestack8@gmail.com</span>
            </div>
          </div>

        </div>

        {/* Bottom Border & Legal */}
        <div className="border-t border-gray-900/80 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500 tracking-wider">
          <p>© {new Date().getFullYear()} EAGLE STACK VINEYARDS & CHÂTEAU. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-gray-400">PRIVACY CHARTER</a>
            <span className="text-gray-800">|</span>
            <a href="#terms" className="hover:text-gray-400">TERMS OF ORDER</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
