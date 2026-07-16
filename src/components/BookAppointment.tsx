/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Check, Trash2, ShieldCheck, Mail, Phone, ListFilter } from 'lucide-react';
import { Appointment } from '../types';
import { SERVICES, ARTISTS } from '../data/products';

interface BookAppointmentProps {
  initialServiceId?: string;
  onNavigate: (view: 'home' | 'services' | 'portfolio' | 'reviews' | 'contact' | 'book') => void;
}

export default function BookAppointment({ initialServiceId, onNavigate }: BookAppointmentProps) {
  // Get tomorrow's date string as the default
  const getTomorrowDateStr = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  // Booking Form State - Support selecting multiple services
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(
    initialServiceId ? [initialServiceId] : [SERVICES[0].id]
  );
  const [bookingDate, setBookingDate] = useState<string>(getTomorrowDateStr());
  const [bookingTime, setBookingTime] = useState<string>('10:00 AM');
  
  // Client details
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  // Booking history & confirmation
  const [confirmedBooking, setConfirmedBooking] = useState<Appointment | null>(null);
  const [pastBookings, setPastBookings] = useState<Appointment[]>([]);

  // Errors state
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Dynamic next 12 days helper
  const getNext12Days = () => {
    const days = [];
    const today = new Date();
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const weekDays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

    for (let i = 1; i <= 12; i++) {
      const nextDate = new Date();
      nextDate.setDate(today.getDate() + i);
      const dayName = weekDays[nextDate.getDay()];
      const dayNum = nextDate.getDate();
      const monthName = months[nextDate.getMonth()];
      const dateStr = nextDate.toISOString().split('T')[0];
      days.push({ dayName, dayNum, monthName, dateStr });
    }
    return days;
  };

  const dayCards = getNext12Days();

  // Typical Time Slots
  const TIME_SLOTS = [
    '09:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '01:00 PM', '02:00 PM',
    '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  // Sync / Hydrate localStorage past bookings
  useEffect(() => {
    const local = localStorage.getItem('lululuxe_appointments');
    if (local) {
      setPastBookings(JSON.parse(local));
    }
  }, []);

  // Update selected service if parent changes it
  useEffect(() => {
    if (initialServiceId) {
      setSelectedServiceIds([initialServiceId]);
    }
  }, [initialServiceId]);

  const selectedServices = SERVICES.filter(s => selectedServiceIds.includes(s.id));
  const totalPrice = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const toggleService = (id: string) => {
    setSelectedServiceIds((prev) => {
      if (prev.includes(id)) {
        // Don't allow empty selection
        if (prev.length === 1) return prev;
        return prev.filter(item => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const isSelected = (id: string) => selectedServiceIds.includes(id);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!fullName.trim()) errors.fullName = 'Full Name is required';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errors.email = 'Valid email is required';
    if (!phone.trim()) errors.phone = 'Phone number is required';
    if (!bookingDate) errors.bookingDate = 'Please select a date';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const bookingId = `LL-${Math.floor(1000 + Math.random() * 9000)}-CONF`;
    const newAppointment: Appointment = {
      id: bookingId,
      serviceId: selectedServiceIds.join(', '),
      serviceName: selectedServices.map(s => s.name).join(', '),
      artistId: 'any',
      artistName: 'First Available Stylist',
      date: bookingDate,
      time: bookingTime,
      customerName: fullName,
      customerEmail: email,
      customerPhone: phone,
      notes: notes,
      totalPrice: totalPrice,
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    };

    // Save to State and LocalStorage
    const updatedBookings = [newAppointment, ...pastBookings];
    setPastBookings(updatedBookings);
    localStorage.setItem('lululuxe_appointments', JSON.stringify(updatedBookings));
    // 🔹 Send booking to Netlify (Zoho Invoice trigger)
try {
  const response = await fetch("/.netlify/functions/book", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: fullName,
      email: email,
      phone: phone,
      service: selectedServices.map(s => s.name).join(", "),
      price: totalPrice,
      bookingDate: bookingDate,
      bookingTime: bookingTime
    })
  });

  const result = await response.json();

  if (!result.success) {
    console.error("Zoho error:", result);
  }

} catch (error) {
  console.error("Netlify booking error:", error);
}

    // Show Confirmation Screen
    setConfirmedBooking(newAppointment);

    // Reset fields (preserve one default service)
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
  };

  const handleCancelPastBooking = (id: string) => {
    if (window.confirm('Are you sure you want to cancel this beauty appointment?')) {
      const updated = pastBookings.map(b => b.id === id ? { ...b, status: 'Cancelled' as const } : b);
      setPastBookings(updated);
      localStorage.setItem('lululuxe_appointments', JSON.stringify(updated));
    }
  };

  const handleDeletePastBooking = (id: string) => {
    const updated = pastBookings.filter(b => b.id !== id);
    setPastBookings(updated);
    localStorage.setItem('lululuxe_appointments', JSON.stringify(updated));
  };

  const wigServices = SERVICES.filter(service => service.category === 'WIG INSTALLATION AND HAIR SERVICES');
  const makeupServices = SERVICES.filter(service => service.category === 'MAKE UP SERVICE');

  return (
    <div className="bg-[#fcfaf7] min-h-screen py-16 text-neutral-800 font-sans animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER SECTION */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] tracking-[0.3em] text-neutral-400 font-bold uppercase block mb-2">
            BEFORE SCHEDULING
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif text-neutral-900 italic font-medium">
            Reserve Your Salon Consultation
          </h1>
        </div>

        {/* CONFIRMATION SCREEN VIEW */}
        {confirmedBooking ? (
          <div className="max-w-2xl mx-auto bg-white border-[1.5px] border-black p-8 sm:p-12 text-center space-y-8 shadow-md">
            <div className="h-16 w-16 bg-emerald-50 text-emerald-600 flex items-center justify-center rounded-none mx-auto border-[1.5px] border-black">
              <ShieldCheck className="h-8 w-8" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] text-emerald-600 font-bold tracking-widest uppercase">
                APPOINTMENT CONFIRMED
              </span>
              <h2 className="font-serif text-2xl text-neutral-950 font-bold">
                Your Luxury Session is Reserved!
              </h2>
              <p className="text-xs text-neutral-500 max-w-md mx-auto leading-relaxed">
                Your beauty styling reservation has been successfully locked in. An on-site confirmation sheet is ready for your records.
              </p>
            </div>

            {/* Ticket Information card */}
            <div className="bg-[#fcfaf7] border-[1.5px] border-black p-6 text-left space-y-4">
              <div className="flex justify-between items-center border-b border-neutral-300 pb-3 text-xs">
                <span className="text-neutral-500 font-bold tracking-wider uppercase font-sans text-[10px]">RESERVATION ID</span>
                <span className="text-neutral-900 font-bold font-mono text-sm">{confirmedBooking.id}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div>
                  <span className="text-neutral-400 font-bold block text-[9px] uppercase tracking-wider">SELECTED SERVICES</span>
                  <span className="text-neutral-900 font-semibold text-xs">{confirmedBooking.serviceName}</span>
                </div>
                <div>
                  <span className="text-neutral-400 font-bold block text-[9px] uppercase tracking-wider">ASSIGNED PROFESSIONAL</span>
                  <span className="text-neutral-900 font-semibold text-xs">{confirmedBooking.artistName}</span>
                </div>
                <div>
                  <span className="text-neutral-400 font-bold block text-[9px] uppercase tracking-wider">DATE</span>
                  <span className="text-neutral-900 font-semibold text-xs">{confirmedBooking.date}</span>
                </div>
                <div>
                  <span className="text-neutral-400 font-bold block text-[9px] uppercase tracking-wider">TIME SLOT</span>
                  <span className="text-neutral-900 font-semibold text-xs">{confirmedBooking.time}</span>
                </div>
                <div>
                  <span className="text-neutral-400 font-bold block text-[9px] uppercase tracking-wider">CLIENT NAME</span>
                  <span className="text-neutral-900 font-semibold">{confirmedBooking.customerName}</span>
                </div>
                <div>
                  <span className="text-neutral-400 font-bold block text-[9px] uppercase tracking-wider">ESTIMATED RATE</span>
                  <span className="text-neutral-950 font-bold text-sm">R{confirmedBooking.totalPrice.toFixed(2)}</span>
                </div>
              </div>

              {confirmedBooking.notes && (
                <div className="pt-3 border-t border-neutral-300 text-xs">
                  <span className="text-neutral-400 font-bold block text-[9px] uppercase tracking-wider">CUSTOM REQUESTS</span>
                  <p className="text-neutral-700 leading-relaxed italic">"{confirmedBooking.notes}"</p>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
              <button
                onClick={() => setConfirmedBooking(null)}
                className="w-full sm:w-auto bg-black hover:bg-neutral-800 text-white font-bold text-xs px-8 py-3.5 rounded-none uppercase tracking-widest transition-colors cursor-pointer border border-black"
              >
                Book Another Session
              </button>
              <button
                onClick={() => {
                  setConfirmedBooking(null);
                  onNavigate('home');
                }}
                className="w-full sm:w-auto bg-white border border-neutral-300 hover:border-black text-neutral-800 font-bold text-xs px-8 py-3.5 rounded-none uppercase tracking-widest transition-colors cursor-pointer"
              >
                Back to Home
              </button>
            </div>
          </div>
        ) : (
          /* MAIN BOOKING FORM */
          <form onSubmit={handleCreateBooking} className="space-y-8">
            
            {/* GUEST CHECKOUT DETAILS BLOCK */}
            <div className="bg-white border-[1.5px] border-black p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                  <h3 className="font-sans text-xs uppercase tracking-[0.25em] font-bold text-neutral-900">
                    GUEST CHECKOUT DETAILS
                  </h3>
                  <p className="text-[11px] text-neutral-400 font-sans mt-0.5">
                    You are reserving this luxury reservation as an unregistered guest.
                  </p>
                </div>
                <button
                  type="button"
                  className="bg-black hover:bg-neutral-800 text-white font-sans text-[9px] sm:text-[10px] tracking-widest font-bold px-4 py-2 uppercase border border-black transition-colors cursor-pointer"
                >
                  LOG IN / SEND OTP INSTANT
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[9px] tracking-widest font-bold text-neutral-700 uppercase block">
                    FULL NAME *
                  </label>
                  <input
                    type="text"
                    placeholder="Jane Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-neutral-50/30 border border-neutral-300 rounded-none p-3 font-sans text-xs focus:outline-none focus:border-black"
                    required
                  />
                  {formErrors.fullName && (
                    <span className="text-[10px] text-red-600 font-medium font-sans block mt-1">{formErrors.fullName}</span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] tracking-widest font-bold text-neutral-700 uppercase block">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    type="email"
                    placeholder="jane@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-neutral-50/30 border border-neutral-300 rounded-none p-3 font-sans text-xs focus:outline-none focus:border-black"
                    required
                  />
                  {formErrors.email && (
                    <span className="text-[10px] text-red-600 font-medium font-sans block mt-1">{formErrors.email}</span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] tracking-widest font-bold text-neutral-700 uppercase block">
                    PHONE NUMBER *
                  </label>
                  <input
                    type="tel"
                    placeholder="082 123 4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-neutral-50/30 border border-neutral-300 rounded-none p-3 font-sans text-xs focus:outline-none focus:border-black"
                    required
                  />
                  {formErrors.phone && (
                    <span className="text-[10px] text-red-600 font-medium font-sans block mt-1">{formErrors.phone}</span>
                  )}
                </div>
              </div>
            </div>

            {/* SECTION 1: CURATED BEAUTY SERVICES */}
            <div className="bg-white border-[1.5px] border-black p-6 sm:p-8 space-y-8">
              <div className="flex items-center gap-2 border-b border-neutral-200 pb-3">
                <div className="h-6 w-6 border border-black flex items-center justify-center text-[10px] font-sans font-bold">1</div>
                <div>
                  <h3 className="font-serif text-sm tracking-wide font-bold uppercase text-neutral-900">Curated Beauty Services</h3>
                  <p className="text-[9px] text-neutral-400 font-sans tracking-widest uppercase mt-0.5">
                    YOU CAN SELECT MORE THAN ONE SERVICE FOR YOUR SESSION
                  </p>
                </div>
              </div>

              {/* Group 1: Wig Services */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-sans tracking-[0.2em] font-bold text-neutral-400 uppercase">
                  WIG INSTALLATION AND HAIR SERVICES
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {wigServices.map((service) => {
                    const active = isSelected(service.id);
                    return (
                      <div
                        key={service.id}
                        onClick={() => toggleService(service.id)}
                        className={`bg-white p-5 rounded-none flex flex-col justify-between cursor-pointer transition-all duration-300 relative group border ${
                          active
                            ? 'border-2 border-black bg-neutral-50/10'
                            : 'border-neutral-300 hover:border-black'
                        }`}
                      >
                        {/* Header Badge */}
                        <div className="flex justify-between items-center gap-2 mb-4 text-[8px] font-sans text-neutral-500 tracking-wider uppercase">
                          <span className="border border-black px-2 py-0.5 rounded-none font-semibold text-black uppercase max-w-[70%] truncate">
                            WIG INSTALLATION
                          </span>
                          <span className="border border-neutral-200 px-1.5 py-0.5 rounded-none whitespace-nowrap">
                            {service.duration}
                          </span>
                        </div>

                        {/* Title & Price */}
                        <div className="flex justify-between items-start gap-4 mb-2">
                          <h3 className="font-serif text-xs sm:text-sm text-neutral-900 font-bold tracking-tight">
                            {service.name}
                          </h3>
                          <span className="text-xs font-sans font-bold text-neutral-950 whitespace-nowrap">
                            R{service.price}
                          </span>
                        </div>

                        {/* Description */}
                        <p className="text-[11px] text-neutral-400 leading-relaxed mb-4 min-h-[44px]">
                          {service.description}
                        </p>

                        {/* Selection & Clock footer */}
                        <div className="flex justify-between items-center pt-2.5 border-t border-neutral-100 mt-auto">
                          <span className="text-[9px] text-neutral-400 uppercase tracking-wider">⏱ {service.duration}</span>
                          <div className={`h-4 w-4 rounded-none border flex items-center justify-center ${
                            active ? 'bg-black border-black text-white' : 'border-neutral-300 bg-white'
                          }`}>
                            {active && <Check className="h-3 w-3 stroke-[3]" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Group 2: Makeup Services */}
              <div className="space-y-4 pt-4">
                <h4 className="text-[10px] font-sans tracking-[0.2em] font-bold text-neutral-400 uppercase">
                  MAKE UP SERVICE
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {makeupServices.map((service) => {
                    const active = isSelected(service.id);
                    return (
                      <div
                        key={service.id}
                        onClick={() => toggleService(service.id)}
                        className={`bg-white p-5 rounded-none flex flex-col justify-between cursor-pointer transition-all duration-300 relative group border ${
                          active
                            ? 'border-2 border-black bg-neutral-50/10'
                            : 'border-neutral-300 hover:border-black'
                        }`}
                      >
                        {/* Header Badge */}
                        <div className="flex justify-between items-center gap-2 mb-4 text-[8px] font-sans text-neutral-500 tracking-wider uppercase">
                          <span className="border border-black px-2 py-0.5 rounded-none font-semibold text-black uppercase max-w-[70%] truncate">
                            MAKEUP SERVICE
                          </span>
                          <span className="border border-neutral-200 px-1.5 py-0.5 rounded-none whitespace-nowrap">
                            {service.duration}
                          </span>
                        </div>

                        {/* Title & Price */}
                        <div className="flex justify-between items-start gap-4 mb-2">
                          <h3 className="font-serif text-xs sm:text-sm text-neutral-900 font-bold tracking-tight">
                            {service.name}
                          </h3>
                          <span className="text-xs font-sans font-bold text-neutral-950 whitespace-nowrap">
                            R{service.price}
                          </span>
                        </div>

                        {/* Description */}
                        <p className="text-[11px] text-neutral-400 leading-relaxed mb-4 min-h-[44px]">
                          {service.description}
                        </p>

                        {/* Selection & Clock footer */}
                        <div className="flex justify-between items-center pt-2.5 border-t border-neutral-100 mt-auto">
                          <span className="text-[9px] text-neutral-400 uppercase tracking-wider">⏱ {service.duration}</span>
                          <div className={`h-4 w-4 rounded-none border flex items-center justify-center ${
                            active ? 'bg-black border-black text-white' : 'border-neutral-300 bg-white'
                          }`}>
                            {active && <Check className="h-3 w-3 stroke-[3]" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* SECTION 2 & SECTION 3 (SIDE-BY-SIDE GRID) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* SECTION 2: SELECT DATE */}
              <div className="bg-white border-[1.5px] border-black p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-2 border-b border-neutral-200 pb-3">
                  <div className="h-6 w-6 border border-black flex items-center justify-center text-[10px] font-sans font-bold">2</div>
                  <h3 className="font-serif text-sm tracking-wide font-bold uppercase text-neutral-900">Select Date</h3>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] tracking-widest font-bold text-neutral-500 uppercase block">
                    PICK YOUR SPLENDID CALENDAR APPOINTMENT
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      min={getMinDate()}
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full bg-white border border-neutral-300 p-3 pr-10 font-sans text-xs focus:outline-none focus:border-black cursor-pointer uppercase rounded-none"
                    />
                    <Calendar className="absolute right-3 top-3.5 h-4 w-4 text-neutral-400 pointer-events-none" />
                  </div>
                  {formErrors.bookingDate && (
                    <span className="text-[10px] text-red-600 font-medium font-sans block">{formErrors.bookingDate}</span>
                  )}
                </div>

                {/* Grid of Day Cards */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {dayCards.map((day) => {
                    const active = bookingDate === day.dateStr;
                    return (
                      <button
                        type="button"
                        key={day.dateStr}
                        onClick={() => setBookingDate(day.dateStr)}
                        className={`p-3 border text-center transition-all flex flex-col justify-center items-center rounded-none cursor-pointer ${
                          active
                            ? 'bg-black text-white border-black font-semibold'
                            : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                        }`}
                      >
                        <span className="text-[9px] uppercase tracking-wider font-sans opacity-70">{day.dayName}</span>
                        <span className="text-lg font-serif font-bold my-0.5">{day.dayNum}</span>
                        <span className="text-[9px] uppercase tracking-wider font-sans opacity-70">{day.monthName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SECTION 3: SELECT HOUR */}
              <div className="bg-white border-[1.5px] border-black p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-2 border-b border-neutral-200 pb-3">
                  <div className="h-6 w-6 border border-black flex items-center justify-center text-[10px] font-sans font-bold">3</div>
                  <h3 className="font-serif text-sm tracking-wide font-bold uppercase text-neutral-900">Select Hour</h3>
                </div>

                {/* Grid of time slots */}
                <div className="grid grid-cols-3 gap-3">
                  {TIME_SLOTS.map((time) => {
                    const active = bookingTime === time;
                    return (
                      <button
                        type="button"
                        key={time}
                        onClick={() => setBookingTime(time)}
                        className={`py-3 px-1 border text-center font-sans text-[10px] sm:text-xs transition-all uppercase tracking-wider rounded-none cursor-pointer h-12 flex items-center justify-center ${
                          active
                            ? 'bg-black text-white border-black font-semibold'
                            : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* SPECIAL REQUESTS OR FORMULA GOALS */}
            <div className="bg-white border-[1.5px] border-black p-6 sm:p-8 space-y-4">
              <h4 className="text-[10px] tracking-[0.25em] font-bold text-neutral-900 uppercase">
                SPECIAL REQUESTS OR FORMULA GOALS (OPTIONAL)
              </h4>
              <textarea
                placeholder="Ex. Transitioning from dimensional blond highlights, silent luxury request, or scalp density treatments..."
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-neutral-50/20 border border-neutral-300 rounded-none p-4 font-sans text-xs focus:outline-none focus:border-black resize-none"
              />
            </div>

            {/* SELECTION SUMMARY & SECURE TRIGGER ROW */}
            <div className="text-center space-y-4">
              {selectedServices.length > 0 && (
                <div className="text-xs text-neutral-500 font-sans tracking-wide">
                  Selected <span className="font-bold text-neutral-950">{selectedServices.length} service(s)</span> for a total of <span className="font-bold text-neutral-950">R{totalPrice.toFixed(2)}</span> on <span className="font-bold text-neutral-950">{bookingDate} @ {bookingTime}</span>
                </div>
              )}
              
              <button
                type="submit"
                className="inline-block bg-neutral-200 hover:bg-neutral-300 text-neutral-800 font-bold text-xs sm:text-sm tracking-[0.25em] uppercase px-12 py-4 border border-neutral-300 transition-colors cursor-pointer rounded-none"
              >
                CONFIRM & RESERVED APPOINTMENT
              </button>
            </div>

          </form>
        )}

        {/* PAST BOOKINGS HISTORY LIST */}
        {pastBookings.length > 0 && (
          <div className="mt-20 bg-white border-[1.5px] border-black p-6 sm:p-8 space-y-6 max-w-3xl mx-auto">
            <div className="flex items-center gap-2 border-b border-neutral-200 pb-3 text-neutral-900 font-semibold">
              <ListFilter className="h-4 w-4" />
              <h3 className="font-serif text-sm uppercase tracking-wider">My Confirmed Slots ({pastBookings.length})</h3>
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
              {pastBookings.map((bk) => (
                <div key={bk.id} className="border border-neutral-200 p-4 rounded-none space-y-3 text-xs bg-[#fcfaf7]">
                  <div className="flex justify-between items-center border-b border-neutral-100 pb-2 text-[10px]">
                    <span className="text-neutral-950 font-mono font-bold">RESERVATION: {bk.id}</span>
                    <span className={`px-2 py-0.5 font-bold tracking-wider rounded-none uppercase border ${
                      bk.status === 'Cancelled'
                        ? 'border-red-300 bg-red-50 text-red-600'
                        : 'border-emerald-300 bg-emerald-50 text-emerald-700'
                    }`}>
                      {bk.status}
                    </span>
                  </div>
                  
                  <div className="font-sans space-y-1.5 text-neutral-800">
                    <div className="font-bold text-sm text-neutral-950">{bk.serviceName}</div>
                    <div className="text-neutral-500 text-[10px] flex flex-wrap gap-x-4 gap-y-1">
                      <span>👤 Assigned: {bk.artistName}</span>
                      <span>📅 Date: {bk.date} @ {bk.time}</span>
                      <span className="font-semibold text-neutral-950">💰 Price: R{bk.totalPrice.toFixed(2)}</span>
                    </div>
                  </div>

                  {bk.status !== 'Cancelled' ? (
                    <div className="flex justify-end pt-2 border-t border-neutral-100">
                      <button
                        type="button"
                        onClick={() => handleCancelPastBooking(bk.id)}
                        className="text-[9px] font-bold text-red-600 hover:underline flex items-center gap-1 cursor-pointer uppercase tracking-wider"
                      >
                        <Trash2 className="h-3 w-3" /> Cancel Slot
                      </button>
                    </div>
                  ) : (
                    <div className="flex justify-end pt-2 border-t border-neutral-100">
                      <button
                        type="button"
                        onClick={() => handleDeletePastBooking(bk.id)}
                        className="text-[9px] font-bold text-neutral-400 hover:text-neutral-700 flex items-center gap-1 cursor-pointer uppercase tracking-wider"
                      >
                        <Trash2 className="h-3 w-3" /> Delete History
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
