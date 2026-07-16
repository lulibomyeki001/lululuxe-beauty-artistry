/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, Search, Camera, Star, Sparkles, Pin } from 'lucide-react';

export default function PortfolioGallery() {
  const [activeTab, setActiveTab] = useState<'All' | 'Hair' | 'Makeup' | 'Bride' | 'Editorial'>('All');
  const [likedPhotos, setLikedPhotos] = useState<Record<string, boolean>>({});

  const tabs = [
    { id: 'All', label: 'All Portfolios' },
    { id: 'Bride', label: 'Luminous Brides' },
    { id: 'Hair', label: 'Bridal Hair updos' },
    { id: 'Makeup', label: 'Airbrush & Glow' },
    { id: 'Editorial', label: 'Fashion & Event' }
  ] as const;

  const galleryItems = [
    {
      id: 'p-1',
      title: 'Classic Hollywood Waves',
      category: 'Hair',
      artist: 'Aria Bennett',
      image: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?w=800&q=80',
      description: 'Symmetrical, high-gloss waves styling matching an off-shoulder ballgown silhouette.'
    },
    {
      id: 'p-2',
      title: 'Luminous Dewy Soft Glam',
      category: 'Makeup',
      artist: 'Lulu',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80',
      description: 'Ultra-hydrated skin, custom luxury individual flare lashes, and a warm mauve-toned lip.'
    },
    {
      id: 'p-3',
      title: 'Textured Romantic Updo',
      category: 'Hair',
      artist: 'Aria Bennett',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80',
      description: 'Intricately pinned low-bun with face-framing wispy tendrils and real baby’s breath.'
    },
    {
      id: 'p-4',
      title: 'The Ultimate Airbrush Complexion',
      category: 'Bride',
      artist: 'Lulu',
      image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80',
      description: 'Seamless 18-hour water-resistant airbrush base with deep-lit champagne highlighters.'
    },
    {
      id: 'p-5',
      title: 'Editorial Photography Makeup',
      category: 'Editorial',
      artist: 'Chloe Thorne',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
      description: 'Contoured matte eye socket design, natural brows, and flawless neutral skin finish.'
    },
    {
      id: 'p-6',
      title: 'Gala Black-Tie Volume Styling',
      category: 'Editorial',
      artist: 'Aria Bennett',
      image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80',
      description: 'High-volume backcombed half-up style locked against Texas humidity.'
    }
  ];

  const filteredItems = galleryItems.filter((item) => {
    if (activeTab === 'All') return true;
    return item.category === activeTab;
  });

  const handleLike = (id: string) => {
    setLikedPhotos((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 font-sans text-brand-slate animate-fadeIn">
      
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-[10px] tracking-[0.25em] text-brand-terracotta font-bold uppercase bg-brand-blush/60 px-4 py-1.5 border border-brand-blush rounded-full w-fit mx-auto block mb-3">
          ARTISTRY SHOWCASE
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif text-brand-slate mt-2 mb-4">
          Our Luxury Styling Portfolio
        </h1>
        <p className="text-xs sm:text-sm text-brand-slate/75 max-w-2xl mx-auto leading-relaxed">
          Scroll through our recent on-site bridal trials, wedding mornings, and editorial sessions. Double tap or click the heart to save looks to your browser's inspiration board!
        </p>
      </div>

      {/* Tabs Filter Category */}
      <div className="flex flex-wrap justify-center gap-2 border-b border-brand-blush pb-6 mb-12">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`text-xs font-sans px-4 py-2.5 border rounded-sm transition-all cursor-pointer uppercase tracking-wider ${
              activeTab === tab.id
                ? 'bg-brand-slate text-brand-cream border-brand-slate font-bold'
                : 'bg-white text-brand-slate/85 border-brand-blush hover:border-brand-terracotta/40'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Gallery Photo Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((photo) => (
          <div
            key={photo.id}
            className="group relative bg-white border border-brand-blush rounded-sm overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-all duration-300"
          >
            {/* Image Box */}
            <div className="relative aspect-4/3 w-full bg-brand-cream overflow-hidden">
              <img
                src={photo.image}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Blur-overlay on hover */}
              <div className="absolute inset-0 bg-brand-slate/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button
                  onClick={() => handleLike(photo.id)}
                  className={`h-11 w-11 rounded-full flex items-center justify-center transition-transform hover:scale-110 cursor-pointer ${
                    likedPhotos[photo.id]
                      ? 'bg-brand-terracotta text-white'
                      : 'bg-white text-brand-slate'
                  }`}
                  aria-label="Like photo"
                >
                  <Heart className={`h-5 w-5 ${likedPhotos[photo.id] ? 'fill-current' : ''}`} />
                </button>
                <div className="h-11 w-11 bg-white text-brand-slate rounded-full flex items-center justify-center">
                  <Camera className="h-5 w-5 text-brand-sage" />
                </div>
              </div>

              {/* Artist tag */}
              <div className="absolute bottom-3 left-3 bg-brand-slate/80 text-brand-cream px-2.5 py-1 text-[9px] font-sans tracking-widest uppercase font-bold rounded-xs backdrop-blur-xs">
                Stylist: {photo.artist}
              </div>
            </div>

            {/* Label Content */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-1.5">
                <span className="text-[9px] tracking-widest font-bold text-brand-sage uppercase font-sans">
                  {photo.category === 'Hair' ? 'Bridal Hair Styling' : photo.category === 'Makeup' ? 'Skincare & Cosmetics' : 'Bridal Ensemble'}
                </span>
                <h3 className="font-serif text-base text-brand-slate font-semibold">
                  {photo.title}
                </h3>
                <p className="text-xs text-brand-slate/75 leading-relaxed font-sans">
                  {photo.description}
                </p>
              </div>

              {/* Inspiration list */}
              <div className="pt-3 border-t border-brand-cream flex justify-between items-center text-[10px] font-sans font-bold text-brand-slate/50">
                <span className="flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-brand-terracotta" /> Camera-Ready Finish
                </span>
                {likedPhotos[photo.id] && (
                  <span className="text-brand-terracotta flex items-center gap-0.5 uppercase">
                    <Pin className="h-3 w-3 fill-current" /> Saved to Board
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Aesthetic Callout (Inspirational) */}
      <div className="mt-20 border-y border-brand-blush py-12 text-center bg-brand-cream/30">
        <h4 className="font-serif text-lg sm:text-xl italic text-brand-slate font-light leading-relaxed">
          "Beauty, to me, is about being comfortable in your own skin. That, or an absolutely kick-ass red lipstick."
        </h4>
        <span className="text-[10px] tracking-widest font-bold uppercase block mt-3 text-brand-terracotta">
          — LULULUXE ARTISTRY TEAM PHILOSOPHY
        </span>
      </div>

    </div>
  );
}
