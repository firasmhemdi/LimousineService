/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Calculator, Clock, ShieldCheck, Star } from 'lucide-react';
import Navbar from './components/Navbar';
import BookingWidget from './components/BookingWidget';
import BookingModal from './components/BookingModal';
import Services from './components/Services';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import OurStory from './components/OurStory';
import FleetSection from './components/FleetSection';
import PricingSection from './components/PricingSection';
import FaqSection from './components/FaqSection';
import ReferencesSection from './components/ReferencesSection';
import ContactSection from './components/ContactSection';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import WhyChooseUs from './components/WhyChooseUs';
import RouteDistances from './components/RouteDistances';
import StatisticsSection from './components/StatisticsSection';
import ScrollToTop from './components/ScrollToTop';
import ScrollReveal from './components/ScrollReveal';
import { BookingDetails } from './types';

// Hero slide S-Class and CTA Sprinter images
import heroCarImg from './assets/images/limousine_hero_1780008558536.png';
import ctaSprinterImg from './assets/images/black_sprinter_van_1780008624240.png';

export default function App() {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [currentBookingDetails, setCurrentBookingDetails] = useState<BookingDetails>({
    pickUpAddress: '',
    dropOffAddress: '',
    pickUpDate: new Date().toISOString().slice(0, 10),
    pickUpTime: '12:00'
  });

  // Track active section to highlight on Navbar via scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      const sections = ['home', 'services', 'about-us', 'fleet', 'pricing', 'faq', 'references', 'contact'];
      let current = sections[0];

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  const handleBookNowSubmit = (details: BookingDetails) => {
    setCurrentBookingDetails(details);
    setIsBookingOpen(true);
  };

  const handleVehiclePreSelect = (vehicleId: string) => {
    // If they click on card pre-select, open checkout modal with this car active
    setCurrentBookingDetails({
      pickUpAddress: 'Vienna International Airport (VIE)',
      dropOffAddress: 'Hotel Sacher Wien, Philharmoniker Strasse 4',
      pickUpDate: new Date().toISOString().slice(0, 10),
      pickUpTime: '12:00',
      vehicleId: vehicleId
    });
    setIsBookingOpen(true);
  };

  const triggerScrollToBooking = () => {
    const el = document.getElementById('home');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      // Add a brief subtle glow to the booking widget to draw user attention
      const widget = document.getElementById('booking-form');
      if (widget) {
        widget.classList.add('ring-2', 'ring-gold-gold');
        setTimeout(() => {
          widget.classList.remove('ring-2', 'ring-gold-gold');
        }, 1500);
      }
    }
  };

  return (
    <div id="website-root-wrapper" className="min-h-screen flex flex-col justify-between overflow-x-hidden relative bg-white select-none">
      
      {/* Floating Header */}
      <Navbar onScrollToSection={handleScrollToSection} activeSection={activeSection} onBookNow={() => { setCurrentBookingDetails({ pickUpAddress: '', dropOffAddress: '', pickUpDate: new Date().toISOString().slice(0, 10), pickUpTime: '12:00' }); setIsBookingOpen(true); }} />

      {/* Primary View */}
      <main className="flex-1 w-full relative z-10 pt-[80px]">
        
        {/* HERO SECTION */}
        <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-[#000]">
          
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30 pointer-events-none z-10" />
          
          {/* Car image */}
          <div className="absolute inset-0 z-0 flex items-center justify-end">
            <img
              src={heroCarImg}
              alt=""
              className="w-full md:w-[75%] h-full object-cover md:object-contain object-right opacity-80 md:opacity-100"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Content */}
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20 w-full pt-24 md:pt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
              <div className="space-y-6 md:space-y-8 animate-fade-in-up">
                <span className="text-[10px] tracking-widest text-gold-gold uppercase font-semibold font-mono block">
                  {t('hero.badge')}
                </span>
                <h1 className="font-serif leading-tight">
                  <span className="block text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white">
                    {t('hero.title1')}
                  </span>
                  <span className="block text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mt-2 text-white">
                    <span className="text-gold-gold mr-3">VIP</span>
                    {t('hero.title2')}
                  </span>
                </h1>
                <p className="text-white/50 font-sans text-sm md:text-base leading-relaxed max-w-md">
                  {t('hero.subtitle')}
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    { icon: Clock, label: t('hero.247') },
                    { icon: ShieldCheck, label: t('hero.discreet') },
                    { icon: Star, label: t('hero.rating') },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/30 backdrop-blur-sm px-3 py-2 text-xs font-medium text-white/70">
                        <Icon className="h-4 w-4 text-gold-gold shrink-0" />
                        <span>{item.label}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={() => handleScrollToSection('fleet')}
                    className="px-6 py-3 bg-gold-gold hover:bg-gold-dark text-white font-serif font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-300 shadow-lg active:scale-95 cursor-pointer flex items-center space-x-1.5"
                  >
                    <span>{t('hero.openFleet')}</span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>
                  <button
                    onClick={triggerScrollToBooking}
                    className="px-6 py-3 border border-white/20 hover:border-white/40 text-white/60 hover:text-white font-serif font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-300 active:scale-95 cursor-pointer"
                  >
                    {t('hero.bookNow')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Floating Booking Widget */}
        <div className="relative z-30 -mt-16 md:-mt-20 mb-8 md:mb-16 max-w-7xl mx-auto px-6 md:px-12">
          <div className="bg-white rounded-2xl shadow-2xl shadow-black/20 border border-stone-100 p-4 md:p-6">
            <BookingWidget onBookNow={handleBookNowSubmit} />
          </div>
        </div>

        {/* SERVICES SECTION */}
        <ScrollReveal><Services /></ScrollReveal>

        {/* STATISTICS */}
        <ScrollReveal><StatisticsSection /></ScrollReveal>

        {/* FEATURES ROW STRIP */}
        <ScrollReveal><Features /></ScrollReveal>

        {/* HOW IT WORKS */}
        <ScrollReveal><HowItWorks /></ScrollReveal>

        {/* WHY CHOOSE US SECTION */}
        <ScrollReveal><WhyChooseUs /></ScrollReveal>

        {/* STORY / ABOUT SECTION */}
        <ScrollReveal><OurStory /></ScrollReveal>

        {/* FLEET SECTION */}
        <ScrollReveal><FleetSection onSelectVehicle={handleVehiclePreSelect} /></ScrollReveal>

        {/* PRICING TABLE */}
        <ScrollReveal><PricingSection /></ScrollReveal>

        {/* FAQ */}
        <ScrollReveal><FaqSection /></ScrollReveal>

        {/* ROUTE DISTANCES */}
        <ScrollReveal><RouteDistances /></ScrollReveal>

        {/* YOUR NEXT TRAVEL CTA SECTION */}
        <ScrollReveal>
        <section id="cta-section" className="py-20 max-w-7xl mx-auto px-6 md:px-12">
          <div className="w-full bg-gradient-to-br from-stone-50 to-white border border-stone-200 rounded-[36px] p-8 md:p-14 md:pb-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center overflow-hidden shadow-xl relative">
            
            {/* Background luxury gradient circle */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-gold-gold/5 blur-[80px] rounded-full pointer-events-none" />
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gold-gold/5 blur-[60px] rounded-full pointer-events-none" />

            {/* Left Content text */}
            <div className="space-y-6 relative z-10">
              <span className="text-[10px] tracking-widest text-gold-gold uppercase font-semibold font-mono">
                {t('cta.badge')}
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-brand-coal tracking-tight leading-snug">
                {t('cta.title')}
              </h2>
              <p className="text-stone-500 font-sans text-xs md:text-sm max-w-md leading-relaxed">
                {t('cta.subtitle')}
              </p>
              
              <button
                id="cta-calculate-now-btn"
                onClick={triggerScrollToBooking}
                className="px-6 py-3.5 bg-gold-gold hover:bg-gold-light text-white font-serif font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-300 shadow-lg cursor-pointer hover:shadow-gold-gold/10 hover:shadow-xl active:scale-95 flex items-center space-x-2"
              >
                <Calculator className="w-4 h-4" />
                <span>{t('cta.calculate')}</span>
              </button>
            </div>

            {/* Right overlapping Sprinter conversion image */}
            <div className="relative select-none flex items-center justify-center lg:justify-end">
              <div className="w-full max-w-lg lg:scale-110 lg:translate-x-6 hover:translate-x-4 hover:scale-105 transition-all duration-500 ease-out">
                <img
                  src={ctaSprinterImg}
                  alt="Luxurious black high-roof conversion Sprinter passenger bus"
                  className="w-full h-auto object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.4)]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

          </div>
        </section>
        </ScrollReveal>

        {/* REFERENCES */}
        <ScrollReveal><ReferencesSection /></ScrollReveal>

        {/* CONTACT */}
        <ScrollReveal><ContactSection /></ScrollReveal>

      </main>

      {/* Footer view */}
      <Footer />

      {/* Floating WhatsApp */}
      <FloatingWhatsApp />

      {/* Scroll To Top */}
      <ScrollToTop />

      {/* Checkout reservation wizard modal drawer */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialDetails={currentBookingDetails}
      />

    </div>
  );
}
