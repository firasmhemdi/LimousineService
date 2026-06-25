/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Calendar, Clock, MapPin, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BookingDetails } from '../types';

interface BookingWidgetProps {
  onBookNow: (details: BookingDetails) => void;
}

const POPULAR_LOCATIONS = [
  'Vienna International Airport (VIE)',
  'Vienna City Center, Innere Stadt',
  'Hotel Sacher Wien, Philharmoniker Strasse 4',
  'The Ritz-Carlton Vienna, Schubertring 5-7',
  'Hofburg Vienna, Michaelerkuppel',
  'Messe Wien Exhibition & Congress Center',
  'Wien Hauptbahnhof',
  'Bratislava Airport (BTS)',
  'Private Jet Terminal Vienna Airport'
];

const getTodayInputValue = () => new Date().toISOString().slice(0, 10);

export default function BookingWidget({ onBookNow }: BookingWidgetProps) {
  const { t } = useTranslation();
  const [pickUp, setPickUp] = useState('');
  const [dropOff, setDropOff] = useState('');
  const [date, setDate] = useState(getTodayInputValue());
  const [time, setTime] = useState('12:00');
  const [rideMode, setRideMode] = useState<'distance' | 'hourly'>('distance');

  // Interactive drop-downs
  const [showPickUpSuggestions, setShowPickUpSuggestions] = useState(false);
  const [showDropOffSuggestions, setShowDropOffSuggestions] = useState(false);

  const pickupRef = useRef<HTMLDivElement>(null);
  const dropoffRef = useRef<HTMLDivElement>(null);

  // Close drop-downs on clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (pickupRef.current && !pickupRef.current.contains(event.target as Node)) {
        setShowPickUpSuggestions(false);
      }
      if (dropoffRef.current && !dropoffRef.current.contains(event.target as Node)) {
        setShowDropOffSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleBookClick = (e: React.FormEvent) => {
    e.preventDefault();
    onBookNow({
      pickUpAddress: pickUp || 'Vienna International Airport (VIE)',
      dropOffAddress: dropOff || 'Vienna City Center, Innere Stadt',
      pickUpDate: date,
      pickUpTime: time
    });
  };

  const getFormattedDateLabel = (dateStr: string) => {
    if (!dateStr) return t('booking.selectDate');
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-GB', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();
  };

  return (
    <div
      id="booking-widget-container"
      className="w-full max-w-6xl mx-auto px-4 md:px-0 relative z-30"
    >
      <form
        id="booking-form"
        onSubmit={handleBookClick}
        className="w-full bg-white/95 backdrop-blur-xl border border-stone-200 rounded-2xl md:rounded-[24px] p-5 md:p-6 grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-1 items-center shadow-lg md:divide-x divide-stone-100 transition-all duration-300 hover:border-gold-gold/20 hover:shadow-xl"
      >
        <div className="md:col-span-5 md:pb-4 md:mb-2 md:border-b md:border-stone-100 md:!border-r-0 md:!border-l-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="inline-flex rounded-xl border border-stone-200 bg-stone-50 p-0.5 w-fit">
            {[
              { id: 'distance' as const, label: t('booking.transfer') },
              { id: 'hourly' as const, label: t('booking.hourly') },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setRideMode(mode.id)}
                className={`px-5 py-2 rounded-lg text-xs font-semibold transition-all ${
                  rideMode === mode.id
                    ? 'bg-brand-coal text-white shadow-sm'
                    : 'text-stone-500 hover:text-brand-coal'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pick Up Address */}
        <div ref={pickupRef} className="relative py-2 md:py-0 md:px-4 w-full group">
          <label className="block text-xs uppercase tracking-widest text-stone-500 font-medium mb-1">
            {t('booking.pickup')}
          </label>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-gold-gold shrink-0" />
            <input
              id="pickup-input"
              type="text"
              placeholder={t('booking.fromPlaceholder')}
              value={pickUp}
              onChange={(e) => {
                setPickUp(e.target.value);
                setShowPickUpSuggestions(true);
              }}
              onFocus={() => setShowPickUpSuggestions(true)}
              className="w-full bg-transparent border-0 p-0 text-brand-coal font-serif text-sm focus:ring-0 focus:outline-none placeholder-stone-400 font-medium"
            />
          </div>
          {showPickUpSuggestions && (
            <div
              id="pickup-autocomplete"
              className="absolute left-0 right-0 mt-3 bg-white border border-stone-200 rounded-xl shadow-lg max-h-56 overflow-y-auto p-1.5 z-50 divide-y divide-stone-100"
            >
              <div className="p-2 text-[10px] uppercase tracking-wider text-stone-400 font-bold font-mono">
                {t('booking.suggestedVip')}
              </div>
              {POPULAR_LOCATIONS.filter((loc) =>
                loc.toLowerCase().includes(pickUp.toLowerCase())
              ).map((loc) => (
                <button
                  id={`pickup-autocomplete-item-${loc.replaceAll(' ', '_')}`}
                  type="button"
                  key={loc}
                  onClick={() => {
                    setPickUp(loc);
                    setShowPickUpSuggestions(false);
                  }}
                  className="w-full text-left px-3 py-2 text-xs text-stone-600 hover:bg-gold-gold/10 hover:text-gold-dark rounded-lg transition-colors cursor-pointer"
                >
                  {loc}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Drop Off Address */}
        <div ref={dropoffRef} className="relative pt-3 md:pt-0 pb-3 md:pb-0 md:px-4 w-full">
          <label className="block text-xs uppercase tracking-widest text-stone-500 font-medium mb-1">
            {t('booking.dropoff')}
          </label>
          <div className="flex items-center space-x-2 border-0">
            <Search className="w-4 h-4 text-gold-gold shrink-0" />
            <input
              id="dropoff-input"
              type="text"
              placeholder={t('booking.toPlaceholder')}
              value={dropOff}
              onChange={(e) => {
                setDropOff(e.target.value);
                setShowDropOffSuggestions(true);
              }}
              onFocus={() => setShowDropOffSuggestions(true)}
              className="w-full bg-transparent border-0 p-0 text-brand-coal font-serif text-sm focus:ring-0 focus:outline-none placeholder-stone-400 font-medium"
            />
          </div>
          {showDropOffSuggestions && (
            <div
              id="dropoff-autocomplete"
              className="absolute left-0 right-0 mt-3 bg-white border border-stone-200 rounded-xl shadow-lg max-h-56 overflow-y-auto p-1.5 z-50 divide-y divide-stone-100"
            >
              <div className="p-2 text-[10px] uppercase tracking-wider text-stone-400 font-bold font-mono">
                {t('booking.topDestinations')}
              </div>
              {POPULAR_LOCATIONS.filter((loc) =>
                loc.toLowerCase().includes(dropOff.toLowerCase())
              ).map((loc) => (
                <button
                  id={`dropoff-autocomplete-item-${loc.replaceAll(' ', '_')}`}
                  type="button"
                  key={loc}
                  onClick={() => {
                    setDropOff(loc);
                    setShowDropOffSuggestions(false);
                  }}
                  className="w-full text-left px-3 py-2 text-xs text-stone-600 hover:bg-gold-gold/10 hover:text-gold-dark rounded-lg transition-colors cursor-pointer"
                >
                  {loc}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Pick Up Date */}
        <div className="relative pt-3 md:pt-0 pb-3 md:pb-0 md:px-4 w-full hover:bg-white/2">
          <label className="block text-xs uppercase tracking-widest text-stone-500 font-medium mb-1">
            {t('booking.date')}
          </label>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gold-gold shrink-0" />
            <span className="text-brand-coal font-serif text-sm font-medium mr-1.5 min-w-24">
              {getFormattedDateLabel(date)}
            </span>
            <input
              id="date-input"
              type="date"
              value={date}
              min={getTodayInputValue()}
              onChange={(e) => setDate(e.target.value)}
              className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
            />
          </div>
        </div>

        {/* Pick Up Time */}
        <div className="relative pt-3 md:pt-0 pb-3 md:pb-0 md:px-4 w-full">
          <label className="block text-xs uppercase tracking-widest text-stone-500 font-medium mb-1">
            {t('booking.time')}
          </label>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-gold-gold shrink-0" />
            <span className="text-brand-coal font-serif text-sm font-medium pr-2">
              {time || '12:25 am'}
            </span>
            <input
              id="time-input"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
            />
          </div>
        </div>

        {/* Book Now Button */}
        <div className="pt-4 md:pt-0 md:pl-4 flex items-center justify-center">
          <button
            id="book-now-submit-btn"
            type="submit"
            className="w-full py-4 px-6 md:h-14 md:rounded-xl rounded-2xl bg-gradient-to-r from-gold-gold to-gold-light hover:from-gold-light hover:to-gold-gold text-white font-serif font-semibold text-sm transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg active:scale-95 cursor-pointer hover:shadow-gold-gold/20 hover:shadow-xl"
          >
            <Calendar className="w-4 h-4 shrink-0" />
            <span className="tracking-wide">{t('booking.bookNow')}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
