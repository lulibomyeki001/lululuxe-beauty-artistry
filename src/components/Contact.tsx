/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, MapPin, Sparkles, Send, Heart, Info, CheckCircle2, Phone, Calendar } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Bridal Booking Inquiry',
    eventDate: '',
    guestCount: '1',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API request
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Bridal Booking Inquiry',
        eventDate: '',
        guestCount: '1',
        message: ''
      });
    }, 1200);
  };

  return (
    <div className="bg-brand-cream py-12 sm:py-16 px-4 sm:px-6 lg:px-8 font-sans text-brand-slate animate-fadeIn">
      <div className="max-w-6xl mx-auto">
        
        {/* Page Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-[10px] font-sans tracking-[0.3em] text-brand-terracotta font-bold uppercase bg-brand-blush px-4 py-1.5 rounded-full border border-brand-blush/80 block w-fit mx-auto">
            PLAN YOUR WEDDING MORNING
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif text-brand-slate mt-4 leading-tight">
            Consultations & Custom Package Inquiries
          </h1>
          <p className="text-xs sm:text-sm text-brand-slate/75 font-sans mt-3 max-w-xl mx-auto leading-relaxed">
            Ready to secure your date, or have a custom bridal party count? Submit your wedding parameters below, and our coordination team will deliver a custom proposal with precise styling timelines.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Story & Details */}
          <div className="lg:col-span-5 bg-white border border-brand-blush rounded-sm p-6 sm:p-8 space-y-8 shadow-xs">
            
            <div>
              <h2 className="text-lg sm:text-xl font-serif text-brand-slate flex items-center gap-2 font-medium">
                <Heart className="h-5 w-5 text-brand-terracotta fill-brand-terracotta/10 shrink-0" />
                Our Bridal Promise
              </h2>
              <p className="text-xs sm:text-sm text-brand-slate/80 font-sans mt-3 leading-relaxed">
                At Lululuxe, we understand that your wedding day hair and makeup are more than just cosmetic treatments—they are memories frozen forever in timeless portraits. 
              </p>
              <p className="text-xs sm:text-sm text-brand-slate/80 font-sans mt-3 leading-relaxed">
                We design fully tailored bridal schedules, aligning timing with your photographer, and ensuring there is zero rush. We remain with you right up to your gown dress-zip and veil placement for perfect final touch-ups.
              </p>
            </div>

            <div className="border-t border-brand-cream pt-6 space-y-4">
              <h3 className="text-xs font-sans tracking-widest text-brand-slate/60 font-bold uppercase">
                Direct Salon Contact
              </h3>
              
              <div className="flex items-start gap-3.5 text-brand-slate/80">
                <Mail className="h-4.5 w-4.5 text-brand-terracotta shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold font-sans uppercase tracking-wider text-brand-slate/60">Bridal & Event Coordinator</h4>
                  <a 
                    href="mailto:bridal@lululuxe.store" 
                    className="text-xs sm:text-sm text-brand-terracotta font-medium hover:underline block mt-0.5"
                  >
                    bridal@lululuxe.store
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-brand-slate/80">
                <Phone className="h-4.5 w-4.5 text-brand-sage shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold font-sans uppercase tracking-wider text-brand-slate/60">Direct Office Call</h4>
                  <span className="text-xs sm:text-sm text-brand-slate font-medium block mt-0.5">
                    (512) 555-0199
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-brand-slate/80">
                <MapPin className="h-4.5 w-4.5 text-brand-clay shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold font-sans uppercase tracking-wider text-brand-slate/60">Travel Service Base</h4>
                  <p className="text-xs sm:text-sm text-brand-slate/75 mt-0.5">
                    Austin, Texas & Surrounding Hill Country Metro (Available for travel nationwide)
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-brand-cream/60 border border-brand-blush rounded-sm p-4.5 space-y-3.5">
              <div className="flex items-center gap-2 text-brand-terracotta font-sans text-xs font-bold uppercase tracking-widest">
                <Sparkles className="h-4 w-4" />
                Bridal Party Booking Rules
              </div>
              <ul className="space-y-2 text-brand-slate/75 text-[11px] sm:text-xs font-sans list-disc list-inside leading-relaxed">
                <li>Minimum of 3 services required for Saturday on-site travel.</li>
                <li>Trial previews take place at our peaceful studio sanctuary.</li>
                <li>Custom skincare charts are recorded for every party member.</li>
                <li>On-site touch-ups can be booked as hourly add-ons.</li>
              </ul>
            </div>

          </div>

          {/* Right Column: Contact & Custom Order Form */}
          <div className="lg:col-span-7 bg-white border border-brand-blush rounded-sm p-6 sm:p-8 shadow-xs">
            
            <h2 className="text-lg sm:text-xl font-serif text-brand-slate mb-6 font-medium">
              Wedding Custom Quote Form
            </h2>

            {isSubmitted ? (
              <div className="bg-brand-blush/40 border border-brand-blush p-8 text-center rounded-sm space-y-4 animate-scaleIn">
                <CheckCircle2 className="h-12 w-12 text-brand-terracotta mx-auto stroke-[1.5]" />
                <h3 className="text-lg font-serif text-brand-slate font-medium">Inquiry Submitted With Love!</h3>
                <p className="text-xs sm:text-sm text-brand-slate/85 font-sans leading-relaxed max-w-md mx-auto">
                  Thank you for sharing your wedding details with Lululuxe! Our lead coordinator will design a customized morning itinerary proposal and email it to you within 24 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-2 text-xs font-semibold font-sans text-brand-terracotta hover:text-brand-slate uppercase tracking-widest cursor-pointer underline"
                >
                  Submit another wedding parameters sheet
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-[10px] font-sans font-bold text-brand-slate/60 tracking-wider uppercase block">
                      Bride / Client Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder="e.g. Catherine"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-brand-cream border border-brand-blush text-brand-slate p-3 rounded-sm text-xs focus:outline-none focus:border-brand-terracotta font-sans focus:ring-1 focus:ring-brand-terracotta"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-[10px] font-sans font-bold text-brand-slate/60 tracking-wider uppercase block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder="e.g. catherine@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-brand-cream border border-brand-blush text-brand-slate p-3 rounded-sm text-xs focus:outline-none focus:border-brand-terracotta font-sans focus:ring-1 focus:ring-brand-terracotta"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-[10px] font-sans font-bold text-brand-slate/60 tracking-wider uppercase block">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      placeholder="e.g. (512) 555-0199"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-brand-cream border border-brand-blush text-brand-slate p-3 rounded-sm text-xs focus:outline-none focus:border-brand-terracotta font-sans focus:ring-1 focus:ring-brand-terracotta"
                    />
                  </div>

                  {/* Event Date */}
                  <div className="space-y-1.5">
                    <label htmlFor="eventDate" className="text-[10px] font-sans font-bold text-brand-slate/60 tracking-wider uppercase block">
                      Target Wedding / Event Date
                    </label>
                    <input
                      type="date"
                      id="eventDate"
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full bg-brand-cream border border-brand-blush text-brand-slate p-3 rounded-sm text-xs focus:outline-none focus:border-brand-terracotta font-sans cursor-pointer"
                    />
                  </div>
                </div>

                {/* Subject / Type of Service */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-[10px] font-sans font-bold text-brand-slate/60 tracking-wider uppercase block">
                    Inquiry Category
                  </label>
                  <select
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-brand-cream border border-brand-blush text-brand-slate p-3 rounded-sm text-xs focus:outline-none focus:border-brand-terracotta font-sans cursor-pointer"
                  >
                    <option value="Bridal Booking Inquiry">Custom Bridal Party Booking (Makeup & Hair)</option>
                    <option value="Bridal Makeup Only">Bridal Party Makeup Only (Airbrush)</option>
                    <option value="Bridal Hair Only">Bridal Party Hair Styling Only</option>
                    <option value="Editorial / Photo Session">Editorial, Fashion Shoot, or Boudoir Session</option>
                    <option value="Gala / Black Tie Event">Gala or Prom Individual Event Booking</option>
                    <option value="Education Lessons">Private Makeup Lesson Masterclass</option>
                  </select>
                </div>

                {/* Guest Styling Count */}
                {formData.subject.includes('Bridal') && (
                  <div className="space-y-1.5 animate-fadeIn">
                    <label htmlFor="guestCount" className="text-[10px] font-sans font-bold text-brand-slate/60 tracking-wider uppercase block">
                      Estimated Number of Bridesmaids / Guests Needing Services
                    </label>
                    <select
                      id="guestCount"
                      value={formData.guestCount}
                      onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                      className="w-full bg-brand-cream border border-brand-blush text-brand-slate p-3 rounded-sm text-xs focus:outline-none focus:border-brand-terracotta font-sans cursor-pointer"
                    >
                      <option value="1">Just the Bride</option>
                      <option value="2-3">Bride + 1-2 others</option>
                      <option value="4-6">Bride + 3-5 bridesmaids (Typical Party)</option>
                      <option value="7-9">Bride + 6-8 bridesmaids</option>
                      <option value="10+">Large Bridal Party (10+ styling sessions)</option>
                    </select>
                  </div>
                )}

                {/* Message Details */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-[10px] font-sans font-bold text-brand-slate/60 tracking-wider uppercase block">
                    Your Venue Location & Special Requests *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    placeholder="Tell us about your venue city, your photographer's start timeline, desired styles (e.g. dramatic glam vs organic waves), and any notes..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-brand-cream border border-brand-blush text-brand-slate p-3 rounded-sm text-xs focus:outline-none focus:border-brand-terracotta font-sans resize-none"
                  />
                </div>

                {/* Security advisory */}
                <div className="flex gap-2.5 items-start text-[11px] font-sans text-brand-slate/75 leading-relaxed bg-brand-cream/40 p-3.5 border border-brand-cream rounded-sm">
                  <Info className="h-4 w-4 text-brand-sage shrink-0 mt-0.5" />
                  <p>
                    <strong>Secure Contract Policy:</strong> We do not ask for card deposits on direct inquiries. Once parameters are agreed, we deliver a digital styling schedule with a lock-in agreement.
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-brand-slate hover:bg-brand-terracotta text-white font-sans font-semibold text-xs tracking-widest py-3.5 rounded-sm transition-colors uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Locking date...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5 text-brand-blush" />
                      Submit Wedding Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
