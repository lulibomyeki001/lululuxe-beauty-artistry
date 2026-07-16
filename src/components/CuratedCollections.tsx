/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SERVICES } from '../data/products';
import { Sparkles, Calendar } from 'lucide-react';

interface CuratedCollectionsProps {
  onSelectService: (serviceId: string) => void;
  onNavigateToServices: () => void;
}

export default function CuratedCollections({ onSelectService, onNavigateToServices }: CuratedCollectionsProps) {
  // Filter services by category
  const wigServices = SERVICES.filter(s => s.category === 'WIG INSTALLATION AND HAIR SERVICES');
  const makeupServices = SERVICES.filter(s => s.category === 'MAKE UP SERVICE');

  // Aesthetic quiz state
  const [quizStep, setQuizStep] = useState(0); // 0: Start, 1: Hair/Wig preference, 2: Makeup style, 3: Completed recommendation
  const [answers, setAnswers] = useState({
    need: '',
    glam: ''
  });

  const handleLaunchStylograph = () => {
    setQuizStep(1);
  };

  const handleSelectNeed = (val: string) => {
    setAnswers(prev => ({ ...prev, need: val }));
    setQuizStep(2);
  };

  const handleSelectGlam = (val: string) => {
    setAnswers(prev => ({ ...prev, glam: val }));
    setQuizStep(3);
  };

  const handleResetQuiz = () => {
    setQuizStep(0);
    setAnswers({ need: '', glam: '' });
  };

  // Generate customized recommendation based on answers
  const getRecommendation = () => {
    if (answers.need === 'wig') {
      if (answers.glam === 'glam') {
        return {
          title: 'Wig Installation with Premium Glam Styling',
          serviceId: 'wig-installation-styling',
          desc: 'We recommend our top-tier complete wig installation coupled with heavy-volume silky straight/bouncy curls styling.',
          price: 'R250'
        };
      } else {
        return {
          title: 'Base Wig Installation & Customization',
          serviceId: 'base-wig-installation',
          desc: 'Our precise lace-melt base installation designed to provide an incredibly natural, lightweight daily styling profile.',
          price: 'R150'
        };
      }
    } else {
      if (answers.glam === 'glam') {
        return {
          title: 'Full Glam Makeup with Lashes + Bridal Luxury',
          serviceId: 'bridal-makeup',
          desc: 'The complete high-definition spotlight face package. Features camera-ready airbrushing and customized lightweight mink-effect individual lash design.',
          price: 'R1500'
        };
      } else {
        return {
          title: 'Soft Glam Makeup',
          serviceId: 'soft-glam-makeup',
          desc: 'A gorgeous, soft skin-focused makeup treatment emphasizing natural glow and flawless hydration.',
          price: 'R150'
        };
      }
    }
  };

  const rec = getRecommendation();

  return (
    <div className="bg-[#f3f2ef]">
      {/* 1. Header with Underline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 text-center">
        <span className="text-[10px] tracking-[0.3em] text-neutral-400 font-bold uppercase block">
          EXCLUSIVE TREATMENTS
        </span>
        <div className="inline-block mt-3">
          <h2 className="text-2xl sm:text-3xl font-serif text-neutral-900 font-medium italic pb-2">
            Our Curated Collections
          </h2>
          <div className="h-[1px] w-48 bg-neutral-900 mx-auto" />
        </div>
      </section>

      {/* 2. Wig Installation Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 border-b border-neutral-300 pb-2">
          <h3 className="text-xs sm:text-sm font-sans tracking-[0.25em] text-neutral-900 font-bold uppercase">
            WIG INSTALLATION AND HAIR SERVICES
          </h3>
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
                <h4 className="font-serif text-sm sm:text-base text-neutral-900 font-bold tracking-tight">
                  {service.name}
                </h4>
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
                  onClick={() => onSelectService(service.id)}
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
          <h3 className="text-xs sm:text-sm font-sans tracking-[0.25em] text-neutral-900 font-bold uppercase">
            MAKE UP SERVICE
          </h3>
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
                <h4 className="font-serif text-sm sm:text-base text-neutral-900 font-bold tracking-tight">
                  {service.name}
                </h4>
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
                  onClick={() => onSelectService(service.id)}
                  className="text-[10px] font-sans font-bold tracking-widest text-[#c4a482] hover:text-neutral-950 uppercase transition-colors cursor-pointer"
                >
                  RESERVE &gt;
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Browse Complete Menu Button */}
        <div className="text-center mt-12 mb-6">
          <button
            onClick={onNavigateToServices}
            className="inline-block bg-white hover:bg-neutral-50 text-neutral-900 font-bold text-[10px] sm:text-xs tracking-[0.25em] uppercase px-8 py-3.5 border border-black shadow-xs transition-colors cursor-pointer"
          >
            BROWSE COMPLETE SERVICES PAGE
          </button>
        </div>
      </section>

      {/* 4. Evaluate Your Aesthetic Section */}
      <section className="border-t border-neutral-200 bg-[#f7f6f4] py-16">
        <div className="max-w-2xl mx-auto px-4 text-center space-y-6">
          {/* Centered Icon */}
          <div className="mx-auto h-10 w-10 flex items-center justify-center text-neutral-900">
            <Sparkles className="h-6 w-6 stroke-[1.25]" />
          </div>

          <h3 className="font-serif text-xl sm:text-2xl text-neutral-950 font-medium italic">
            Evaluate your aesthetic
          </h3>
          
          <p className="text-xs sm:text-sm text-neutral-500 max-w-lg mx-auto leading-relaxed">
            Select details that mirror your individual needs and requirements. Receive tailored suggestions tailored exclusively to your individual profile.
          </p>

          {/* Interactive Quiz Renderer */}
          <div className="bg-white border border-neutral-200 p-6 rounded-none shadow-xs text-left max-w-lg mx-auto">
            {quizStep === 0 && (
              <div className="text-center space-y-4 py-2">
                <p className="text-xs text-neutral-400">Discover your perfectly tailored styling matches in just 2 quick questions.</p>
                <button
                  onClick={handleLaunchStylograph}
                  className="bg-black hover:bg-neutral-900 text-white font-bold text-[10px] tracking-[0.25em] uppercase px-8 py-3.5 transition-colors cursor-pointer"
                >
                  LAUNCH STYLOGRAPH
                </button>
              </div>
            )}

            {quizStep === 1 && (
              <div className="space-y-4">
                <span className="text-[9px] font-sans tracking-widest text-[#c4a482] font-bold uppercase block">
                  Step 1 of 2
                </span>
                <h4 className="font-serif text-sm font-bold text-neutral-950">
                  What service is your primary focal point?
                </h4>
                <div className="grid grid-cols-1 gap-3 pt-2">
                  <button
                    onClick={() => handleSelectNeed('wig')}
                    className="w-full text-left p-3.5 border border-neutral-200 hover:border-[#c4a482] hover:bg-neutral-50 text-xs font-medium text-neutral-800 transition-colors cursor-pointer"
                  >
                    Wig Installation & Custom styling
                  </button>
                  <button
                    onClick={() => handleSelectNeed('makeup')}
                    className="w-full text-left p-3.5 border border-neutral-200 hover:border-[#c4a482] hover:bg-neutral-50 text-xs font-medium text-neutral-800 transition-colors cursor-pointer"
                  >
                    Luxury HD Airbrush or Glam Makeup
                  </button>
                </div>
              </div>
            )}

            {quizStep === 2 && (
              <div className="space-y-4">
                <span className="text-[9px] font-sans tracking-widest text-[#c4a482] font-bold uppercase block">
                  Step 2 of 2
                </span>
                <h4 className="font-serif text-sm font-bold text-neutral-950">
                  Select your desired finish level:
                </h4>
                <div className="grid grid-cols-1 gap-3 pt-2">
                  <button
                    onClick={() => handleSelectGlam('glam')}
                    className="w-full text-left p-3.5 border border-neutral-200 hover:border-[#c4a482] hover:bg-neutral-50 text-xs font-medium text-neutral-800 transition-colors cursor-pointer"
                  >
                    Full Signature Luxury Glam (Photogenic Spotlight)
                  </button>
                  <button
                    onClick={() => handleSelectGlam('natural')}
                    className="w-full text-left p-3.5 border border-neutral-200 hover:border-[#c4a482] hover:bg-neutral-50 text-xs font-medium text-neutral-800 transition-colors cursor-pointer"
                  >
                    Luminous Clean & Fresh (Natural Glow)
                  </button>
                </div>
              </div>
            )}

            {quizStep === 3 && (
              <div className="space-y-4 text-center py-2">
                <span className="text-[9px] font-sans tracking-widest text-neutral-400 font-bold uppercase block">
                  Your Bespoke Recommendation
                </span>
                
                <div className="space-y-1.5">
                  <h4 className="font-serif text-base font-bold text-neutral-950 italic">
                    {rec.title}
                  </h4>
                  <p className="text-xs text-neutral-500 leading-relaxed px-4">
                    {rec.desc}
                  </p>
                  <span className="inline-block text-sm font-bold text-neutral-900 bg-neutral-50 border border-neutral-200 px-3 py-1 mt-2">
                    Expert rate: {rec.price}
                  </span>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-2 justify-center">
                  <button
                    onClick={() => onSelectService(rec.serviceId)}
                    className="bg-[#c4a482] hover:bg-neutral-900 text-black hover:text-white font-bold text-[9px] tracking-[0.2em] uppercase px-5 py-3 transition-colors cursor-pointer"
                  >
                    Confirm & Reserve
                  </button>
                  <button
                    onClick={handleResetQuiz}
                    className="bg-transparent hover:bg-neutral-100 border border-neutral-300 text-neutral-700 font-bold text-[9px] tracking-[0.2em] uppercase px-5 py-3 transition-colors cursor-pointer"
                  >
                    Start Over
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
