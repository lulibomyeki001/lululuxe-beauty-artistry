/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Star, CheckCircle2, Award, MessageSquare, ThumbsUp, Check } from 'lucide-react';
import { Review, Service } from '../types';

interface ReviewsHubProps {
  reviews: Review[];
  services: Service[];
  onAddReview: (review: Review) => void;
}

export default function ReviewsHub({ reviews, services, onAddReview }: ReviewsHubProps) {
  const [filterCategory, setFilterCategory] = useState<'All' | 'Bridal' | 'Makeup Only' | 'Hair Only' | 'Special Occasion'>('All');
  const [showSubmitForm, setShowSubmitForm] = useState(false);

  // Form states
  const [newUserName, setNewUserName] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState(services[0]?.id || '');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newImage, setNewImage] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  // helpful ratings record
  const [helpfulRatings, setHelpfulRatings] = useState<Record<string, number>>({});

  const filteredReviews = reviews.filter((rev) => {
    if (filterCategory === 'All') return true;
    const targetService = services.find((s) => s.id === rev.serviceId);
    return targetService?.category === filterCategory;
  });

  const handleHelpfulClick = (reviewId: string) => {
    setHelpfulRatings((prev) => ({
      ...prev,
      [reviewId]: (prev[reviewId] || 0) + 1,
    }));
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newComment.trim()) return;

    const chosenService = services.find((s) => s.id === selectedServiceId);
    if (!chosenService) return;

    const submittedReview: Review = {
      id: `rev-${Date.now()}`,
      serviceId: selectedServiceId,
      serviceName: chosenService.name,
      userName: newUserName,
      rating: newRating,
      comment: newComment,
      date: new Date().toISOString().split('T')[0],
      verified: true,
      avatar: newUserName.charAt(0).toUpperCase(),
      helpfulCount: 0,
      images: newImage ? [newImage] : undefined
    };

    onAddReview(submittedReview);
    setFormSuccess(true);
    setTimeout(() => {
      setNewUserName('');
      setNewComment('');
      setNewImage('');
      setShowSubmitForm(false);
      setFormSuccess(false);
    }, 2200);
  };

  // Pre-configured elegant portfolio/review assets
  const reviewDemoImages = [
    'https://images.unsplash.com/photo-1594744803329-e58b31de215f?w=500&q=80',
    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&q=80',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=500&q=80',
    'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=500&q=80'
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans text-brand-slate animate-fadeIn">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-[10px] font-sans tracking-[0.25em] text-brand-terracotta font-bold uppercase block bg-brand-blush/60 px-4 py-1.5 rounded-full border border-brand-blush w-fit mx-auto mb-3">
          VERIFIED BRIDE DIARY
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif text-brand-slate mt-2 mb-4">
          Client Feedback & Verified Reviews
        </h1>
        <p className="text-xs sm:text-sm text-brand-slate/75 font-sans leading-relaxed">
          Read unedited reviews from gorgeous Texas brides and special occasion clients who entrusted their wedding mornings and photography sessions to the Lululuxe Beauty Artistry team.
        </p>

        {/* Global Statistics Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 bg-white border border-brand-blush p-6 rounded-sm shadow-xs">
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-serif text-brand-terracotta font-bold block">4.9 / 5</span>
            <div className="flex justify-center text-brand-clay gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current text-brand-clay" />
              ))}
            </div>
            <span className="text-[11px] text-brand-slate/60 uppercase tracking-wider block font-semibold">Average Rating Score</span>
          </div>

          <div className="space-y-1 sm:border-x border-brand-blush py-2 sm:py-0">
            <span className="text-3xl sm:text-4xl font-serif text-brand-slate font-bold block">100%</span>
            <div className="flex justify-center items-center gap-1.5 text-brand-sage">
              <CheckCircle2 className="h-4 w-4 fill-brand-sage/10 text-brand-sage" />
              <span className="text-xs font-bold text-brand-sage">On-Time styling</span>
            </div>
            <span className="text-[11px] text-brand-slate/60 uppercase tracking-wider block font-semibold">Pre-Wedding Timelines Met</span>
          </div>

          <div className="space-y-1 flex flex-col justify-center items-center">
            <span className="text-3xl sm:text-4xl font-serif text-brand-slate font-bold block">{reviews.length + 500}+</span>
            <span className="text-xs text-brand-sage font-bold uppercase flex items-center gap-1.5">
              <Award className="h-4 w-4" /> Austin Weddings
            </span>
            <span className="text-[11px] text-brand-slate/60 uppercase tracking-wider block font-semibold">Verified Happy Brides</span>
          </div>
        </div>
      </div>

      {/* Primary Actions: Filters & Write review triggers */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-brand-blush pb-6 mb-8">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {([
            { id: 'All', label: 'All Reviews' },
            { id: 'Bridal', label: 'Bridal' },
            { id: 'Makeup Only', label: 'Makeup' },
            { id: 'Hair Only', label: 'Hair' },
            { id: 'Special Occasion', label: 'Event styling' }
          ] as const).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`text-xs font-sans px-4 py-2 rounded-sm border transition-all cursor-pointer uppercase tracking-wider ${
                filterCategory === cat.id
                  ? 'bg-brand-slate text-white border-brand-slate font-semibold'
                  : 'bg-brand-cream/30 text-brand-slate/85 border-brand-blush hover:border-brand-terracotta/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Write Review Button */}
        <button
          onClick={() => setShowSubmitForm(!showSubmitForm)}
          className="flex items-center gap-2 bg-brand-slate hover:bg-brand-slate/90 text-white font-sans font-bold text-xs px-5 py-3 rounded-sm transition-all uppercase tracking-widest cursor-pointer shadow-xs"
        >
          <MessageSquare className="h-4 w-4 text-brand-blush" /> {showSubmitForm ? 'Close Form' : 'Share My Story'}
        </button>
      </div>

      {/* Review Submission Form */}
      {showSubmitForm && (
        <div className="bg-white border border-brand-blush p-6 sm:p-8 rounded-sm max-w-3xl mx-auto mb-10 shadow-md">
          <h3 className="font-serif text-lg text-brand-slate mb-6">
            Share Your Lululuxe Beauty Experience
          </h3>

          {formSuccess ? (
            <div className="bg-brand-cream/40 border border-brand-blush rounded-sm p-8 text-center flex flex-col items-center justify-center space-y-3">
              <div className="h-12 w-12 bg-brand-sage text-white flex items-center justify-center rounded-full">
                <Check className="h-6 w-6" />
              </div>
              <h4 className="text-brand-sage font-serif text-lg font-semibold">Thank You, Luminous Soul!</h4>
              <p className="text-xs text-brand-slate/70 max-w-sm leading-relaxed">
                Your luxury review is verified and has been added under the correct catalog tab below. We appreciate you supporting local Texas business!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmitReview} className="space-y-5 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* User Name */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-sans font-bold text-brand-slate/85 uppercase block">
                    Your Full Name / Nickname
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah M."
                    value={newUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                    className="w-full bg-brand-cream/30 text-brand-slate px-3 py-2.5 rounded-sm border border-brand-blush focus:outline-none focus:border-brand-terracotta focus:ring-1 focus:ring-brand-terracotta text-xs"
                  />
                </div>

                {/* Service Selected */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-sans font-bold text-brand-slate/85 uppercase block">
                    Service Booked
                  </label>
                  <select
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full bg-brand-cream/30 text-brand-slate px-3 py-2.5 rounded-sm border border-brand-blush focus:outline-none focus:border-brand-terracotta h-[42px] text-xs cursor-pointer"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.id}>
                        [{s.category}] {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Star rating selection */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-sans font-bold text-brand-slate/85 uppercase block">
                  Select Your Rating
                </span>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      className="p-1 text-brand-clay hover:scale-115 transition-transform cursor-pointer"
                    >
                      <Star
                        className={`h-6 w-6 ${star <= newRating ? 'fill-current text-brand-clay' : 'text-brand-blush'}`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Text feedback */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-sans font-bold text-brand-slate/85 uppercase block">
                  How was your experience? (Skincare, on-time arrivals, hair hold duration)
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your makeup look, wedding hair hold, and how our artists supported you on your special day..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full bg-brand-cream/30 text-brand-slate p-3 rounded-sm border border-brand-blush focus:outline-none focus:border-brand-terracotta text-xs sm:text-sm font-sans focus:ring-1 focus:ring-brand-terracotta resize-none"
                />
              </div>

              {/* Photo uploader */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-sans font-bold text-brand-slate/85 uppercase block">
                  Link an Inspiration Look or Add Bridal Portrait (Select below)
                </span>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {reviewDemoImages.map((demoImg, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setNewImage(demoImg)}
                      className={`relative h-14 w-14 rounded-sm overflow-hidden border shrink-0 transition-all cursor-pointer ${
                        newImage === demoImg
                          ? 'border-brand-terracotta scale-105'
                          : 'border-brand-blush opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={demoImg} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                      {newImage === demoImg && (
                        <div className="absolute inset-0 bg-brand-sage/20 flex items-center justify-center">
                          <Check className="h-4 w-4 text-brand-sage" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action */}
              <button
                type="submit"
                className="w-full bg-brand-slate hover:bg-brand-slate/90 text-white font-sans font-bold py-3.5 rounded-sm text-xs tracking-widest uppercase transition-colors cursor-pointer shadow-xs"
              >
                Publish My Lululuxe Review
              </button>
            </form>
          )}
        </div>
      )}

      {/* Reviews list grid / feedback */}
      <div className="space-y-8">
        {filteredReviews.length === 0 ? (
          <div className="text-center py-12 bg-white border border-brand-blush rounded-sm">
            <p className="text-sm text-brand-slate/50 font-sans">
              No verified reviews listed under this specific beauty folder.
            </p>
          </div>
        ) : (
          filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white border border-brand-blush p-6 sm:p-8 rounded-sm flex flex-col md:flex-row gap-6 hover:border-brand-clay/30 transition-all shadow-xs"
            >
              {/* Left Column: Reviewer metadata */}
              <div className="w-full md:w-1/4 shrink-0 space-y-3">
                <div className="flex items-center gap-3">
                  {/* Avatar bubble */}
                  <div className="h-10 w-10 rounded-full bg-brand-cream border border-brand-blush flex items-center justify-center text-brand-terracotta font-serif font-bold text-sm">
                    {rev.avatar || rev.userName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-sans font-bold text-brand-slate">
                      {rev.userName}
                    </h4>
                    {rev.verified && (
                      <span className="text-[9px] font-sans text-brand-sage font-bold uppercase flex items-center gap-1 mt-0.5">
                        <CheckCircle2 className="h-3 w-3 fill-brand-sage/10 text-brand-sage" /> Verified Bride
                      </span>
                    )}
                  </div>
                </div>

                {/* Stars and Date */}
                <div className="space-y-1 pl-1">
                  <div className="flex text-brand-clay gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < rev.rating ? 'fill-current text-brand-clay' : 'text-brand-blush'}`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-sans text-brand-slate/50 block">
                    Style Date: {rev.date}
                  </span>
                </div>
              </div>

              {/* Right Column: Feedback text and attachment */}
              <div className="flex-1 space-y-4">
                {/* Booked Service tag */}
                <div className="bg-brand-cream px-3 py-1.5 rounded-xs border border-brand-blush inline-block">
                  <span className="text-[10px] text-brand-slate/75 font-sans font-medium">
                    Beauty Selection:{' '}
                    <strong className="text-brand-slate font-bold">{rev.serviceName}</strong>
                  </span>
                </div>

                {/* Text feedback */}
                <p className="text-xs sm:text-sm text-brand-slate/90 font-sans leading-relaxed italic">
                  "{rev.comment}"
                </p>

                {/* Review Images attachments */}
                {rev.images && rev.images.length > 0 && (
                  <div className="flex gap-3 pt-2">
                    {rev.images.map((img, idx) => (
                      <div
                        key={idx}
                        className="h-28 w-28 rounded-sm border border-brand-blush bg-brand-cream overflow-hidden shrink-0 group/review-img"
                      >
                        <img
                          src={img}
                          alt="Bride Style Portrait"
                          className="h-full w-full object-cover group-hover/review-img:scale-104 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Helpfulness counter */}
                <div className="pt-2 flex items-center gap-4 text-[11px] font-sans text-brand-slate/50">
                  <span>Was this feedback helpful to your research?</span>
                  <button
                    onClick={() => handleHelpfulClick(rev.id)}
                    className="flex items-center gap-1.5 text-brand-slate hover:text-brand-terracotta transition-colors bg-brand-cream/40 px-3 py-1 rounded-xs border border-brand-blush cursor-pointer"
                  >
                    <ThumbsUp className="h-3 w-3 text-brand-terracotta" /> Affirmative ({rev.helpfulCount + (helpfulRatings[rev.id] || 0)})
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
