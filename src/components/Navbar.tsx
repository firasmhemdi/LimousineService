import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface NavbarProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
  onBookNow?: () => void;
}

const LANGUAGES = [
  { code: 'en', label: 'English', flag: 'EN' },
  { code: 'de', label: 'Deutsch', flag: 'DE' },
  { code: 'fr', label: 'Français', flag: 'FR' },
  { code: 'es', label: 'Español', flag: 'ES' },
];

export default function Navbar({ onScrollToSection, activeSection, onBookNow }: NavbarProps) {
  const { t, i18n } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const currentLang = LANGUAGES.find((l) => l.code === i18n.language) || LANGUAGES[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMobileOpen(false); setLangOpen(false); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    onScrollToSection(id);
    setMobileOpen(false);
  };

  const selectLanguage = (lang: typeof LANGUAGES[0]) => {
    i18n.changeLanguage(lang.code);
    setLangOpen(false);
  };

  const handleBookNow = () => {
    setMobileOpen(false);
    if (onBookNow) {
      onBookNow();
    } else {
      const el = document.getElementById('home');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const widget = document.getElementById('booking-form');
        if (widget) {
          widget.classList.add('ring-2', 'ring-gold-gold');
          setTimeout(() => widget.classList.remove('ring-2', 'ring-gold-gold'), 1500);
        }
      }, 500);
    }
  };

  const navLinks = [
    { id: 'home', label: t('nav.home') },
    { id: 'about-us', label: t('nav.about') },
    { id: 'fleet', label: t('nav.fleet') },
    { id: 'services', label: t('nav.services') },
    { id: 'pricing', label: t('nav.pricing') },
    { id: 'contact', label: t('nav.contact') },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 h-16 md:h-20 flex items-center transition-all duration-500 ${
        scrolled
          ? 'bg-[#000] border-b border-white/5 shadow-lg'
          : 'bg-black/60 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-10 flex items-center justify-between w-full">
        {/* Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-3 shrink-0 cursor-pointer group"
        >
          <span className="font-serif text-xl md:text-2xl font-extrabold tracking-tight text-gold-gold group-hover:text-white transition-colors duration-200">
            BusinessCars
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-0.5">
          {navLinks.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-3 xl:px-4 py-2 rounded-lg text-[11px] xl:text-xs tracking-wider font-semibold uppercase transition-all duration-200 cursor-pointer ${
                activeSection === item.id
                  ? 'text-gold-gold bg-white/5'
                  : 'text-white/80 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop Right */}
        <div className="hidden lg:flex items-center space-x-4">
          <a
            href="tel:+4368181605223"
            className="flex items-center space-x-1.5 text-white/70 hover:text-gold-gold transition-colors text-xs font-medium"
          >
            <Phone className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">+43 681 816 05223</span>
          </a>

          <div className="h-5 w-px bg-white/20" />

          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center space-x-1 text-xs text-white/70 hover:text-gold-gold transition-colors cursor-pointer"
            >
              <span className="font-mono font-bold">{currentLang.flag}</span>
              <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} />
            </button>
            {langOpen && (
              <div
                className="absolute right-0 mt-2.5 w-36 bg-[#000] border border-white/10 rounded-xl shadow-lg p-1.5 z-50"
              >
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => selectLanguage(lang)}
                    className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg text-xs hover:bg-gold-gold/10 hover:text-gold-gold text-white/70 transition-colors cursor-pointer"
                  >
                    <span className="font-mono font-bold">{lang.flag}</span>
                    <span className="font-medium">{lang.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={handleBookNow}
            className="px-5 py-2.5 rounded-xl bg-gold-gold hover:bg-gold-dark text-white font-serif font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:shadow-gold-gold/20 active:scale-95 cursor-pointer shadow-md"
          >
            {t('nav.bookNow')}
          </button>
        </div>

        {/* Mobile right */}
        <div className="flex items-center space-x-2 lg:hidden">
          <a href="tel:+4368181605223" className="p-2 text-white/70 hover:text-gold-gold transition-colors">
            <Phone className="w-4 h-4" />
          </a>
          <button
            onClick={handleBookNow}
            className="px-3 py-1.5 rounded-lg bg-gold-gold text-white font-serif font-semibold text-[10px] uppercase tracking-wider cursor-pointer shadow-sm"
          >
            {t('nav.bookNowShort')}
          </button>
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="px-1.5 py-1 rounded-lg border border-white/20 text-[11px] bg-white/5 font-mono font-bold text-white/70 cursor-pointer"
          >
            {currentLang.flag}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-white/80 hover:text-gold-gold transition-colors focus:outline-none"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Lang Dropdown */}
      {langOpen && (
        <div className="lg:hidden fixed inset-0 z-40" onClick={() => setLangOpen(false)}>
          <div
            className="absolute right-4 top-20 bg-[#000] border border-white/10 rounded-xl shadow-lg p-1.5 z-50"
            onClick={(e) => e.stopPropagation()}
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => selectLanguage(lang)}
                className="flex items-center space-x-3 px-3 py-2 text-left rounded-lg text-xs text-white/70 hover:bg-gold-gold/10 w-full"
              >
                <span className="font-mono font-bold">{lang.flag}</span>
                <span>{lang.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 top-16 lg:hidden z-30 bg-black/50" onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed left-0 right-0 top-16 z-40 bg-[#000] lg:hidden flex flex-col shadow-xl max-h-[calc(100vh-64px)] overflow-y-auto border-t border-white/5"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 pb-4">
            <div className="flex flex-col space-y-1">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left text-lg font-serif tracking-wide py-3 px-2 rounded-xl transition-colors cursor-pointer ${
                    activeSection === item.id ? 'text-gold-gold bg-white/5' : 'text-white/80 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="p-6 pt-4 border-t border-white/5">
            <a
              href="tel:+4368181605223"
              className="flex items-center justify-center space-x-2 text-white/70 text-sm font-medium"
            >
              <Phone className="w-4 h-4 text-gold-gold" />
              <span>+43 681 816 05223</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
