/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import BookAppointment from './components/BookAppointment';
import CuratedCollections from './components/CuratedCollections';
import Footer from './components/Footer';

export default function App() {
  // Navigation Views: 'home' | 'services' | 'book'
  const [currentView, setCurrentView] = useState<'home' | 'services' | 'book'>('home');
  
  // Track selected service ID to pass directly into Book Appointment page
  const [selectedServiceIdToBook, setSelectedServiceIdToBook] = useState<string | undefined>(undefined);

  // Navigates and pre-selects a service for booking
  const handleSelectServiceToBook = (serviceId: string) => {
    setSelectedServiceIdToBook(serviceId);
    setCurrentView('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Standard navigation route handler
  const handleNavigate = (view: 'home' | 'services' | 'book') => {
    if (view !== 'book') {
      setSelectedServiceIdToBook(undefined);
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-brand-cream text-brand-slate flex flex-col justify-between selection:bg-brand-blush selection:text-brand-slate">
      
      {/* Navigation Header bar */}
      <Navbar currentView={currentView} onNavigate={handleNavigate} />

      {/* Main Container router */}
      <main className="flex-1 pb-16">
        
        {/* VIEW 1: HOME */}
        {currentView === 'home' && (
          <div className="animate-fadeIn">
            {/* Elegant Hero */}
            <Hero onNavigate={handleNavigate} />

            {/* CURATED COLLECTIONS & AESTHETIC EVALUATOR */}
            <CuratedCollections 
              onSelectService={handleSelectServiceToBook}
              onNavigateToServices={() => handleNavigate('services')}
            />
          </div>
        )}

        {/* VIEW 2: SERVICES */}
        {currentView === 'services' && (
          <ServicesSection onSelectServiceToBook={handleSelectServiceToBook} />
        )}

        {/* VIEW 3: BOOK APPOINTMENT INTERACTIVE PAGE */}
        {currentView === 'book' && (
          <BookAppointment 
            initialServiceId={selectedServiceIdToBook} 
            onNavigate={handleNavigate}
          />
        )}

      </main>

      {/* Footer Navigation container */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
