import React, { useState } from 'react';
import { Mail, ArrowRight, Youtube, Facebook, Twitter, Instagram, Linkedin, Check, Phone, MapPin, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer id="footer-section" className="bg-[#0A0A0A] text-stone-400 pt-20 pb-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand & Contact - 4 cols */}
          <div className="lg:col-span-4 space-y-6">
            <div className="font-serif text-2xl font-bold tracking-widest text-white">
              BusinessCars
            </div>
            <p className="text-sm text-stone-500 leading-relaxed max-w-xs">
              Premium Mercedes chauffeur service for Vienna airport transfers, business roadshows, embassies and private VIP travel.
            </p>
            <div className="space-y-3 text-sm">
              <a href="tel:+4368181605223" className="flex items-center space-x-3 text-stone-400 hover:text-gold-gold transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-gold-gold/10 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+43 681 816 05223</span>
              </a>
              <a href="mailto:contact@businesscars.at" className="flex items-center space-x-3 text-stone-400 hover:text-gold-gold transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-gold-gold/10 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span>contact@businesscars.at</span>
              </a>
              <div className="flex items-center space-x-3 text-stone-400 group">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>Vienna, Austria</span>
              </div>
              <div className="flex items-center space-x-3 text-stone-400 group">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
                <span>24/7 availability</span>
              </div>
            </div>
          </div>

          {/* Services - 4 cols */}
          <div className="lg:col-span-4">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-5">
                <h4 className="text-xs uppercase tracking-widest text-stone-500 font-bold">{t('footer.explore')}</h4>
                <ul className="space-y-3">
                  {[
                    t('footer.exploreAirport'),
                    t('footer.exploreLimousine'),
                    t('footer.exploreChauffeur'),
                    t('footer.explorePrivate'),
                    t('footer.exploreIntercity'),
                  ].map((item) => (
                    <li key={item}>
                      <a href="#services" className="text-sm text-stone-400 hover:text-gold-gold transition-colors">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-5">
                <h4 className="text-xs uppercase tracking-widest text-stone-500 font-bold">{t('footer.topCities')}</h4>
                <ul className="space-y-3">
                  {['Vienna Airport', 'Vienna City Center', 'Bratislava', 'Salzburg', 'Budapest'].map((city) => (
                    <li key={city}>
                      <a href="#services" className="text-sm text-stone-400 hover:text-gold-gold transition-colors">{city}</a>
                    </li>
                  ))}
                </ul>
                <h4 className="text-xs uppercase tracking-widest text-stone-500 font-bold pt-2">{t('footer.intercityRides')}</h4>
                <ul className="space-y-3">
                  {[
                    'Vienna Airport → City Center',
                    'Vienna → Bratislava',
                    'Vienna → Salzburg',
                    'Vienna → Budapest',
                    'Vienna → Prague',
                  ].map((route) => (
                    <li key={route}>
                      <a href="#services" className="text-sm text-stone-400 hover:text-gold-gold transition-colors">{route}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Newsletter & Social - 4 cols */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-stone-500 font-bold">{t('footer.subscribe')}</h4>
              {subscribed ? (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center space-x-3 text-emerald-400 text-sm">
                  <Check className="w-5 h-5 shrink-0" />
                  <span>{t('footer.thankYou')}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex rounded-xl overflow-hidden border border-white/10 focus-within:border-gold-gold/50 bg-white/5 transition-colors">
                  <input
                    type="email"
                    placeholder={t('footer.emailPlaceholder')}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent border-0 text-sm text-white placeholder-stone-500 focus:outline-none focus:ring-0 px-4 py-3"
                  />
                  <button
                    type="submit"
                    className="px-4 bg-gold-gold hover:bg-[#B28236] text-black font-semibold rounded-r-xl transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label="Submit"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              )}
            </div>
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-stone-500 font-bold">{t('footer.weAccept')}</h4>
              <div className="flex flex-wrap items-center gap-3">
                {['VISA', 'MC', 'AMEX', 'PayPal', 'Cash'].map((method) => (
                  <span key={method} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-bold text-stone-400 font-mono">{method}</span>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-stone-500 font-bold">Follow Us</h4>
              <div className="flex items-center space-x-3">
                {[
                  { icon: Facebook, label: 'Facebook' },
                  { icon: Twitter, label: 'X' },
                  { icon: Instagram, label: 'Instagram' },
                  { icon: Youtube, label: 'YouTube' },
                  { icon: Linkedin, label: 'LinkedIn' },
                ].map(({ icon: Icon, label }) => (
                  <a key={label} href="#" className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-stone-400 hover:bg-gold-gold hover:text-black hover:border-gold-gold transition-all duration-300" aria-label={label}>
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-white/5" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
            <span className="text-stone-400 font-semibold">&copy; 2026 BusinessCars</span>
            <div className="flex items-center gap-4">
              <a href="#contact" className="hover:text-gold-gold transition-colors">{t('footer.terms')}</a>
              <a href="#contact" className="hover:text-gold-gold transition-colors">{t('footer.privacy')}</a>
              <a href="#contact" className="hover:text-gold-gold transition-colors">{t('footer.legal')}</a>
            </div>
          </div>
          <span className="text-stone-600">Premium Chauffeur Service Vienna</span>
        </div>
      </div>
    </footer>
  );
}
