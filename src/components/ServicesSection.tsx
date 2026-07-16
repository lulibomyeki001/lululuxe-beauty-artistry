/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SERVICES } from '../data/products';

interface ServicesSectionProps {
  onSelectServiceToBook: (serviceId: string) => void;
}

export default function ServicesSection({ onSelectServiceToBook }: ServicesSectionProps) {
  const wigServices = SERVICES.filter(service => service.category === 'WIG INSTALLATION AND HAIR SERVICES');
  const makeupServices = SERVICES.filter(service => service.category === 'MAKE UP SERVICE');

  return (
    <div className="bg-[#fdfcfb] min-h-screen pb-20 font-sans text-neutral-800 animate-fadeIn">
      {/* 1. Elegant Header with Underline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 text-center">
        <span className="text-[10px] tracking-[0.3em] text-neutral-400 font-bold uppercase block mb-3">
          EXCLUSIVE TREATMENTS
        </span>
        <div className="inline-block">
          <h1 className="text-2xl sm:text-3xl font-serif text-neutral-900 font-medium italic pb-2">
            Our Curated Collections
          </h1>
          <div className="h-[1.5px] w-48 bg-neutral-900 mx-auto" />
        </div>
      </section>

      {/* 2. Wig Installation Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 border-b border-neutral-300 pb-2">
          <h2 className="text-xs sm:text-sm font-sans tracking-[0.25em] text-neutral-900 font-bold uppercase">
            WIG INSTALLATION AND HAIR SERVICES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {wigServices.map((service) => (
            <div
              key={service.id}
              className="bg-white border-[1.5px] border-black p-5 rounded-none flex flex-col justify-between hover:shadow-md transition-all duration-300 relative group"
            >
              {/* Header inside card: Category & Duration */}
              <div className="flex justify-between items-center gap-2 mb-4 text-[8px] font-sans text-neutral-500 tracking-wider uppercase">
                <span className="border border-black px-2 py-1 rounded-none truncate max-w-[70%] font-semibold text-black">
                  WIG INSTALLATION AND HAIR SERVICES
                </span>
                <span className="border border-neutral-200 px-2 py-1 rounded-none whitespace-nowrap">
                  {service.duration}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-2 mb-6">
                <h3 className="font-serif text-sm sm:text-base text-neutral-900 font-bold tracking-tight">
                  {service.name}
                </h3>
                <p className="text-[11px] text-neutral-500 leading-relaxed min-h-[48px]">
                  {service.description}
                </p>
              </div>

              {/* Footer row: Price & RESERVE */}
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between mt-auto">
                <span className="text-[11px] font-sans font-bold text-neutral-950">
                  From R{service.price}
                </span>
                <button
                  onClick={() => onSelectServiceToBook(service.id)}
                  className="text-[10px] font-sans font-bold tracking-widest text-[#c4a482] hover:text-neutral-950 uppercase transition-colors cursor-pointer"
                >
                  RESERVE &gt;
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Make Up Service Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 border-b border-neutral-300 pb-2">
          <h2 className="text-xs sm:text-sm font-sans tracking-[0.25em] text-neutral-900 font-bold uppercase">
            MAKE UP SERVICE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {makeupServices.map((service) => (
            <div
              key={service.id}
              className="bg-white border-[1.5px] border-black p-5 rounded-none flex flex-col justify-between hover:shadow-md transition-all duration-300 relative group"
            >
              {/* Header inside card: Category & Duration */}
              <div className="flex justify-between items-center gap-2 mb-4 text-[8px] font-sans text-neutral-500 tracking-wider uppercase">
                <span className="border border-black px-2 py-1 rounded-none truncate max-w-[70%] font-semibold text-black">
                  MAKEUP SERVICES
                </span>
                <span className="border border-neutral-200 px-2 py-1 rounded-none whitespace-nowrap">
                  {service.duration}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-2 mb-6">
                <h3 className="font-serif text-sm sm:text-base text-neutral-900 font-bold tracking-tight">
                  {service.name}
                </h3>
                <p className="text-[11px] text-neutral-500 leading-relaxed min-h-[48px]">
                  {service.description}
                </p>
              </div>

              {/* Footer row: Price & RESERVE */}
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between mt-auto">
                <span className="text-[11px] font-sans font-bold text-neutral-950">
                  From R{service.price}
                </span>
                <button
                  onClick={() => onSelectServiceToBook(service.id)}
                  className="text-[10px] font-sans font-bold tracking-widest text-[#c4a482] hover:text-neutral-950 uppercase transition-colors cursor-pointer"
                >
                  RESERVE &gt;
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Minimalist Travel Policy Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="border-[1.5px] border-black p-6 sm:p-8 bg-white grid grid-cols-1 md:grid-cols-3 gap-8 rounded-none">
          <div>
            <h4 className="font-serif text-xs uppercase tracking-widest text-neutral-950 font-bold mb-2">On-Site Travel Policy</h4>
            <p className="text-[11px] text-neutral-500 leading-relaxed font-sans">
              We provide convenient on-site beauty styling for wedding venues, hotels, and residences. Complimentary travel coverage is extended to standard service zones.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-xs uppercase tracking-widest text-neutral-950 font-bold mb-2">Hair Extension Prep</h4>
            <p className="text-[11px] text-neutral-500 leading-relaxed font-sans">
              Have custom clip-in or halo hair extensions? Our styling team is trained to place and seamlessly blend them for optimal volume. Clip placement is included.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-xs uppercase tracking-widest text-neutral-950 font-bold mb-2">Skincare Guarantee</h4>
            <p className="text-[11px] text-neutral-500 leading-relaxed font-sans">
              A beautiful cosmetics look depends on premium skin hydration. Every makeup service begins with expert pore primers and cooling hydration prep.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
