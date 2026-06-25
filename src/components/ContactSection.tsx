import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function ContactSection() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSent(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSent(false), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
      <div className="mb-12">
        <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-brand-coal tracking-tight">
          {t('contact.title')}
        </h2>
        <p className="text-stone-500 font-sans text-sm md:text-base mt-3 max-w-xl leading-relaxed">
          {t('contact.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-stone-200 rounded-2xl p-6 md:p-8 space-y-6 shadow-sm">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-gold-gold/10 border border-gold-gold/25 flex items-center justify-center text-gold-gold shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-gold-gold font-bold font-mono">{t('contact.phone')}</h4>
                <a href="tel:+4368181605223" className="text-brand-coal font-serif text-sm hover:text-gold-gold transition-colors block mt-1">
                  +43 681 816 05223
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-gold-gold/10 border border-gold-gold/25 flex items-center justify-center text-gold-gold shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-gold-gold font-bold font-mono">{t('contact.email')}</h4>
                <a href="mailto:contact@businesscars.at" className="text-brand-coal font-serif text-sm hover:text-gold-gold transition-colors block mt-1">
                  contact@businesscars.at
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-gold-gold/10 border border-gold-gold/25 flex items-center justify-center text-gold-gold shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-gold-gold font-bold font-mono">{t('contact.address')}</h4>
                <p className="text-brand-coal font-serif text-sm mt-1">
                  Schottenring 24<br />
                  1010 Vienna, Austria
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-emerald-400 font-bold font-mono">{t('contact.whatsapp')}</h4>
                <a
                  href="https://wa.me/4368181605223"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-coal font-serif text-sm hover:text-emerald-400 transition-colors block mt-1"
                >
                  {t('contact.whatsappText')}
                </a>
              </div>
            </div>
          </div>

          {/* Map with OpenStreetMap iframe */}
          <div className="bg-stone-100 border border-stone-200 rounded-2xl h-48 md:h-56 overflow-hidden flex items-center justify-center relative group">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=16.3500%2C48.1900%2C16.4000%2C48.2200&amp;layer=mapnik&amp;marker=48.2050%2C16.3750"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer"
              title="Vienna Map"
              className="opacity-80 group-hover:opacity-100 transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg text-[10px] font-mono text-stone-600 shadow-sm">
              📍 Schottenring 24, 1010 Vienna
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-white border border-stone-200 rounded-2xl p-6 md:p-8 shadow-sm">
            <h3 className="font-serif text-xl text-brand-coal font-bold mb-6">{t('contact.sendMessage')}</h3>

            {sent ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center space-x-3 text-emerald-700">
                <Check className="w-5 h-5 shrink-0" />
                    <span className="text-sm font-sans">{t('contact.success')}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-stone-400 text-xs font-medium mb-1.5 font-sans">{t('contact.name')}</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t('contact.namePlaceholder')}
                      className="w-full bg-white border border-stone-200 focus:border-gold-gold rounded-lg p-3 text-brand-coal placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-gold-gold text-sm font-sans"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-stone-400 text-xs font-medium mb-1.5 font-sans">{t('contact.emailLabel')}</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t('contact.emailPlaceholder')}
                      className="w-full bg-white border border-stone-200 focus:border-gold-gold rounded-lg p-3 text-brand-coal placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-gold-gold text-sm font-sans"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-stone-400 text-xs font-medium mb-1.5 font-sans">{t('contact.phoneLabel')}</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder={t('contact.phonePlaceholder')}
                    className="w-full bg-white border border-stone-200 focus:border-gold-gold rounded-lg p-3 text-brand-coal placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-gold-gold text-sm font-sans"
                  />
                </div>
                <div>
                  <label className="block text-stone-400 text-xs font-medium mb-1.5 font-sans">{t('contact.message')}</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t('contact.messagePlaceholder')}
                    className="w-full bg-white border border-stone-200 focus:border-gold-gold rounded-lg p-3 text-brand-coal placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-gold-gold text-sm font-sans resize-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-gold-gold to-gold-light text-white font-serif font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:shadow-gold-gold/10 flex items-center space-x-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{t('contact.send')}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
