import React from 'react';
import { useTranslation } from 'react-i18next';
import { Award, Users, Shield } from 'lucide-react';

export default function OurStory() {
  const { t } = useTranslation();

  const highlights = [
    { icon: Award, label: t('story.highlight1') },
    { icon: Users, label: t('story.highlight2') },
    { icon: Shield, label: t('story.highlight3') },
  ];

  return (
    <section id="about-us" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-4">
          <span className="text-[10px] tracking-widest text-gold-gold uppercase font-semibold font-mono block mb-3">
            {t('story.badge')}
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-brand-coal tracking-tight">
            {t('story.title')}
          </h2>
          <p className="text-stone-500 font-sans text-sm md:text-base leading-relaxed max-w-md">
            {t('story.subtitle')}
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="text-stone-600 font-sans text-sm md:text-base leading-relaxed">
            {t('story.text')}
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            {highlights.map((h, i) => {
              const Icon = h.icon;
              return (
                <div key={i} className="flex items-center space-x-2 text-xs font-medium text-stone-600 bg-stone-50 border border-stone-200 rounded-lg px-3 py-2">
                  <Icon className="w-4 h-4 text-gold-gold" />
                  <span>{h.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
        <div className="bg-gradient-to-br from-gold-gold to-brand-beige rounded-2xl p-8 md:p-10 flex flex-col justify-between aspect-[4/3] text-brand-coal">
          <div className="font-serif text-5xl md:text-6xl font-black tracking-tight mt-4">
            {t('story.stats')}
          </div>
          <div className="font-sans text-sm font-semibold tracking-wide uppercase leading-snug">
            {t('story.statsLabel')}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-stone-200 aspect-[4/3] group">
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/5 transition-all duration-300 z-10" />
          <img
            src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=600"
            alt="Luxury Hotel Reception"
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-brand-coal">
            {t('story.reception')}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-stone-200 aspect-[4/3] group">
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/5 transition-all duration-300 z-10" />
          <img
            src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600"
            alt="Luxury car interior"
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-brand-coal">
            {t('story.interior')}
          </div>
        </div>
      </div>
    </section>
  );
}
