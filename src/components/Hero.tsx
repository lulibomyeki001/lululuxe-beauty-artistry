/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface HeroProps {
  onNavigate: (view: 'home' | 'services' | 'book') => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="bg-brand-cream text-brand-slate py-20 md:py-32 border-b border-brand-blush">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Tagline */}
          <span className="text-[10px] font-sans tracking-[0.3em] text-brand-clay font-bold uppercase block">
            ✦ Beauty & Artistry ✦
          </span>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif leading-tight font-medium tracking-tight text-neutral-900">
            Reserve your <span className="italic">signature style.</span>
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base md:text-lg text-neutral-600 font-sans leading-relaxed max-w-2xl mx-auto font-light">
            Experience the exquisite intersection of Parisian couture precision and premium cosmetic artistry. Managed by our master concierge, Lululuxe delivers custom styling suited completely to your individual aesthetic.
          </p>

          {/* Buttons matching screenshot style */}
          <div className="pt-6 flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={() => onNavigate('book')}
              className="w-full sm:w-auto bg-[#c4a482] hover:bg-[#b39371] text-black font-semibold text-xs tracking-[0.2em] uppercase px-8 py-4 border border-transparent shadow-xs transition-colors cursor-pointer"
            >
              Confirm Reservation
            </button>
            <button
              onClick={() => onNavigate('services')}
              className="w-full sm:w-auto bg-white hover:bg-neutral-50 text-neutral-800 font-semibold text-xs tracking-[0.2em] uppercase px-8 py-4 border border-neutral-300 shadow-xs transition-colors cursor-pointer"
            >
              Sign In / Join
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
