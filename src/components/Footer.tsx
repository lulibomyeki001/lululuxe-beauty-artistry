/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: 'home' | 'services' | 'book') => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (view: 'home' | 'services' | 'book') => {
    onNavigate(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-neutral-300 border-t border-neutral-900 font-sans mt-auto">
      {/* Main Footer Links & Coordinates */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
          
          {/* Column 1: Brand Concept & Social Handles */}
          <div className="space-y-6">
            <div className="h-20 w-20 overflow-hidden bg-[#0a0a0a] border border-neutral-800 p-1 flex items-center justify-center">
              <img 
                src="https://res.cloudinary.com/dkptkm6s8/image/upload/v1780660299/officiallululuxelogo_favicon_gy0h7w.png" 
                alt="Lululuxe Logo Emblem" 
                className="h-full w-full object-contain filter brightness-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-xs">
              Experience the intersection of luxury, precision wig creations, and vintage editorial makeup artistry.
            </p>
            <div className="space-y-3 pt-2">
              <a 
                href="https://instagram.com/LULULUXE_MAKEUPARTISTRY" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-3 group cursor-pointer"
              >
                <Instagram className="h-[18px] w-[18px] text-neutral-400 group-hover:text-white transition-colors stroke-[1.75] shrink-0" />
                <span className="text-[10px] tracking-widest text-brand-clay group-hover:text-white transition-colors uppercase font-medium font-sans">
                  LULULUXE_MAKEUPARTISTRY
                </span>
              </a>
              <a 
                href="https://facebook.com/LULULUXE_MAKEUPARTISTRY" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-3 group cursor-pointer"
              >
                <Facebook className="h-[18px] w-[18px] text-neutral-400 group-hover:text-white transition-colors stroke-[1.75] shrink-0" />
                <span className="text-[10px] tracking-widest text-brand-clay group-hover:text-white transition-colors uppercase font-medium font-sans">
                  LULULUXE_MAKEUPARTISTRY
                </span>
              </a>
            </div>
          </div>

          {/* Column 2: Explore Directories */}
          <div className="space-y-5">
            <h4 className="text-xs font-bold tracking-widest text-white uppercase">EXPLORE</h4>
            <div className="flex flex-col space-y-3.5 text-xs text-neutral-400 font-medium">
              <button 
                onClick={() => handleLinkClick('home')} 
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Home Landing
              </button>
              <button 
                onClick={() => handleLinkClick('book')} 
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Book Appointment
              </button>
              <button 
                onClick={() => handleLinkClick('services')} 
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Customer Portal
              </button>
            </div>
          </div>

          {/* Column 3: Studio Hours */}
          <div className="space-y-5">
            <h4 className="text-xs font-bold tracking-widest text-white uppercase">STUDIO HOURS</h4>
            <div className="space-y-3.5 text-xs text-neutral-400 font-medium max-w-xs">
              <div className="flex justify-between items-center gap-4 border-b border-neutral-900/40 pb-1">
                <span className="uppercase tracking-wider">MON - FRI</span>
                <span className="font-mono text-[11px] text-neutral-300">09:00 AM - 07:00 PM</span>
              </div>
              <div className="flex justify-between items-center gap-4 border-b border-neutral-900/40 pb-1">
                <span className="uppercase tracking-wider">SATURDAY</span>
                <span className="font-mono text-[11px] text-neutral-300">09:00 AM - 06:00 PM</span>
              </div>
              <div className="flex justify-between items-center gap-4 pb-1">
                <span className="uppercase tracking-wider">SUNDAY</span>
                <span className="font-mono text-[11px] text-neutral-500">CLOSED</span>
              </div>
            </div>
          </div>

          {/* Column 4: Studio Find */}
          <div className="space-y-5">
            <h4 className="text-xs font-bold tracking-widest text-white uppercase">STUDIO FIND</h4>
            <div className="space-y-4 text-xs text-neutral-400">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-neutral-400 shrink-0 mt-0.5" />
                <span>Voortrekker Bellview</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-neutral-400 shrink-0" />
                <a href="tel:+27613519203" className="hover:text-white transition-colors">
                  +27 61 351 9203
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-neutral-400 shrink-0" />
                <a href="mailto:lulicakesmyeki@icloud.com" className="hover:text-white transition-colors break-all">
                  lulicakesmyeki@icloud.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Lower row Copyright bar */}
        <div className="w-full border-t border-neutral-900 pt-8 mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
          <div>
            <span>© 2026 Lululuxe Beauty Artistry. All rights reserved.</span>
          </div>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
