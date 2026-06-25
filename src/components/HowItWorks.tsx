import React from 'react';
import { MapPin, Car, CheckCircle, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function HowItWorks() {
  const { t } = useTranslation();

  const steps = [
    {
      icon: MapPin,
      title: t('howItWorks.step1Title'),
      description: t('howItWorks.step1Desc'),
    },
    {
      icon: Car,
      title: t('howItWorks.step2Title'),
      description: t('howItWorks.step2Desc'),
    },
    {
      icon: CheckCircle,
      title: t('howItWorks.step3Title'),
      description: t('howItWorks.step3Desc'),
    },
  ];

  return (
    <section id="how-it-works" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
      <div className="mb-12 text-center">
        <span className="text-[10px] tracking-widest text-gold-gold uppercase font-semibold font-mono block mb-3">
          {t('howItWorks.badge')}
        </span>
        <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-brand-coal tracking-tight">
          {t('howItWorks.title')}
        </h2>
        <p className="text-stone-500 font-sans text-sm md:text-base mt-3 max-w-lg mx-auto leading-relaxed">
          {t('howItWorks.subtitle')}
        </p>
      </div>

      <div className="relative">
        {/* Connecting line on desktop */}
        <div className="hidden md:block absolute top-16 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-gold-gold/5 via-gold-gold/30 to-gold-gold/5 pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 relative">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="relative flex flex-col items-center text-center space-y-5 group">
                {/* Step number */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-gold to-gold-light text-white font-bold font-serif text-sm flex items-center justify-center shadow-lg shadow-gold-gold/20 z-10 ring-4 ring-white">
                  {i + 1}
                </div>
                {/* Icon */}
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold-gold/10 to-brand-beige border border-gold-gold/20 flex items-center justify-center text-gold-gold group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-gold-gold/10 transition-all duration-300">
                  <Icon className="w-8 h-8" />
                </div>
                {/* Arrow connector */}
                {i < steps.length - 1 && (
                  <div className="hidden md:flex absolute top-14 -right-10 text-gold-gold/20 z-10">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
                {/* Text */}
                <div className="space-y-2">
                  <h3 className="font-serif text-lg text-brand-coal font-bold">{step.title}</h3>
                  <p className="text-stone-500 text-xs md:text-sm leading-relaxed font-sans max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
