/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, Calendar } from 'lucide-react';

interface NavbarProps {
  currentView: 'home' | 'services' | 'book';
  onNavigate: (view: 'home' | 'services' | 'book') => void;
}

export default function Navbar({ currentView, onNavigate }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavLinkClick = (view: 'home' | 'services' | 'book') => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
  ] as const;

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-neutral-900 font-sans text-white shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Brand Brandmark */}
          <div 
            onClick={() => handleNavLinkClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="h-12 w-12 rounded-full overflow-hidden bg-transparent flex items-center justify-center p-0.5 transition-transform group-hover:scale-105">
              <img 
                src="https://res.cloudinary.com/dkptkm6s8/image/upload/v1780660299/officiallululuxelogo_favicon_gy0h7w.png" 
                alt="Lululuxe Logo Emblem" 
                className="h-full w-full object-contain filter brightness-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-[0.15em] font-medium text-white leading-tight group-hover:text-brand-clay transition-colors">
                LULULUXE
              </span>
              <span className="text-[8px] tracking-[0.3em] text-brand-clay font-semibold uppercase">
                Beauty Hair Artistry
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavLinkClick(link.id)}
                className={`text-xs tracking-[0.15em] uppercase transition-all duration-200 cursor-pointer hover:text-brand-clay font-medium relative py-1.5 ${
                  currentView === link.id 
                    ? 'text-brand-clay font-semibold' 
                    : 'text-neutral-300'
                }`}
              >
                {link.label}
                {currentView === link.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-clay" />
                )}
              </button>
            ))}
          </nav>

          {/* Book Appointment CTA */}
          <div className="hidden md:flex items-center gap-4">
            <span className="text-[10px] tracking-widest text-neutral-400 font-medium uppercase cursor-pointer hover:text-white transition-colors">
              Login
            </span>
            <button
              onClick={() => handleNavLinkClick('book')}
              className="flex items-center gap-2 bg-brand-clay hover:bg-brand-clay/90 text-black font-bold text-xs px-5 py-3 rounded-xs uppercase tracking-widest transition-all cursor-pointer shadow-xs hover:shadow-md"
            >
              <Calendar className="h-3.5 w-3.5" />
              Book Appointment
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-neutral-300 hover:text-white hover:bg-neutral-900 rounded-xs transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black border-t border-neutral-900 animate-fadeIn">
          <div className="px-4 pt-4 pb-6 space-y-3 shadow-inner flex flex-col">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavLinkClick(link.id)}
                className={`text-left text-xs tracking-[0.15em] uppercase py-3 px-3 rounded-xs transition-colors ${
                  currentView === link.id
                    ? 'bg-neutral-900 text-brand-clay font-bold'
                    : 'text-neutral-300 hover:bg-neutral-900/60'
                }`}
              >
                {link.label}
              </button>
            ))}
            
            <div className="pt-4 border-t border-neutral-900 flex flex-col gap-3">
              <button className="text-left text-xs tracking-widest text-neutral-400 font-medium uppercase py-2 px-3">
                Login
              </button>
              <button
                onClick={() => handleNavLinkClick('book')}
                className="w-full flex items-center justify-center gap-2 bg-brand-clay hover:bg-brand-clay/90 text-black font-bold text-xs py-3.5 rounded-xs uppercase tracking-widest transition-colors shadow-xs"
              >
                <Calendar className="h-4 w-4" />
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
