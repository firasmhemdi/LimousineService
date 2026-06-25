import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const TESTIMONIALS = [
  {
    name: 'Daniel R.',
    role: 'Managing Director',
    text: 'Highly recommended, large selection, always on time, reliable and excellent employees who enjoy their job. The quality is perfect.',
    rating: 5,
    source: 'Google',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&h=100&fit=crop&crop=face',
  },
  {
    name: 'Sema N. A.',
    role: 'Tourism Manager',
    text: 'Private chauffeurs impress with punctuality, discretion and a safe, comfortable driving style. Well-maintained vehicles, a professional appearance.',
    rating: 5,
    source: 'Google',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&h=100&fit=crop&crop=face',
  },
  {
    name: 'Natalia L.',
    role: 'Marketing Expert',
    text: 'The service was absolutely great. The chauffeur was knowledgeable and professional. When we travel again, we will definitely book this chauffeur service.',
    rating: 5,
    source: 'Google',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&h=100&fit=crop&crop=face',
  },
  {
    name: 'Marie I. R.',
    role: 'Business Owner',
    text: 'Very punctual, friendly and reliable. Clean cars and fair prices — absolutely recommendable!',
    rating: 5,
    source: 'Trustpilot',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&h=100&fit=crop&crop=face',
  },
];

const REFERENCE_LOGOS = [
  'Deutsche Bank', 'Morgan Stanley', 'Porsche', 'Aston Martin',
  'Hotel Sacher', 'Bayer AG', 'Gucci', 'Vienna Airport',
];

export default function ReferencesSection() {
  const { t } = useTranslation();
  return (
    <section id="references" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
      {/* Google Rating Badge */}
      <div className="flex flex-col items-center mb-16">
        <div className="inline-flex items-center space-x-3 bg-white border border-stone-200 shadow-sm rounded-2xl px-6 py-4">
          <div className="flex items-center space-x-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-gold-gold text-gold-gold" />
            ))}
          </div>
          <span className="text-brand-coal font-bold font-serif text-xl">5.0</span>
          <span className="text-stone-400 text-xs font-sans">— {t('references.ratingLabel')}</span>
        </div>
      </div>

      {/* Testimonials */}
      <div className="mb-16">
        <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-brand-coal tracking-tight mb-3">
          {t('references.title')}
        </h2>
        <p className="text-stone-500 font-sans text-sm md:text-base max-w-xl leading-relaxed mb-10">
          {t('references.subtitle')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="bg-white border border-stone-200 rounded-2xl p-6 space-y-4 hover:border-gold-gold/20 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col shadow-sm group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold-gold text-gold-gold" />
                  ))}
                </div>
                <span className="text-[10px] font-mono text-stone-400 uppercase">{t.source}</span>
              </div>
              <p className="text-stone-600 text-xs md:text-sm leading-relaxed font-sans italic flex-1">
                "{t.text}"
              </p>
              <div className="pt-3 border-t border-stone-100 flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-stone-200 shrink-0 border-2 border-gold-gold/20 group-hover:border-gold-gold/50 transition-colors">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className="text-brand-coal font-serif font-bold text-sm">{t.name}</p>
                  <p className="text-stone-400 text-xs font-sans">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rate us CTA */}
        <div className="mt-8 text-center">
          <a
            href="#"
            className="inline-flex items-center space-x-2 text-gold-gold hover:text-gold-light text-xs font-sans font-semibold transition-colors"
          >
            <span>{t('references.rateUs')}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Reference Logos */}
      <div>
        <h3 className="text-xs uppercase tracking-widest text-stone-500 font-bold font-mono text-center mb-8">
          {t('references.trustedBy')}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {REFERENCE_LOGOS.map((name) => (
            <div
              key={name}
              className="bg-white border border-stone-200 rounded-xl p-6 flex items-center justify-center hover:border-gold-gold/20 hover:shadow-sm transition-all duration-300"
            >
              <span className="font-serif text-stone-400 text-lg md:text-xl font-bold tracking-wider text-center">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
