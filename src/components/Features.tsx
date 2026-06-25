import React from 'react';
import { Shield, Coins, Car, Landmark } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Features() {
  const { t } = useTranslation();
  const featList = [
    {
      id: 'safety',
      icon: Shield,
      title: t('features.safetyTitle'),
      description: t('features.safetyDesc')
    },
    {
      id: 'rates',
      icon: Coins,
      title: t('features.ratesTitle'),
      description: t('features.ratesDesc')
    },
    {
      id: 'fleet',
      icon: Car,
      title: t('features.fleetTitle'),
      description: t('features.fleetDesc')
    },
    {
      id: 'nationwide',
      icon: Landmark,
      title: t('features.nationwideTitle'),
      description: t('features.nationwideDesc')
    }
  ];

  return (
    <section id="features" className="py-12 max-w-7xl mx-auto px-6 md:px-12">
      <div className="w-full bg-white border border-stone-200 rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-md transition-shadow duration-300">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
          {featList.map((feat, idx) => {
            const IconComp = feat.icon;
            return (
              <div
                id={`feature-item-${feat.id}`}
                key={feat.id}
                className="flex flex-col items-center md:items-start text-center md:text-left space-y-3 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-gold/10 to-gold-light/5 border border-gold-gold/25 flex items-center justify-center text-gold-gold shrink-0 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-gold-gold/10 transition-all duration-300">
                  <IconComp className="w-6 h-6 stroke-[1.5]" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-serif font-bold text-brand-coal text-base">
                    {feat.title}
                  </h3>
                  <p className="text-stone-500 text-xs leading-relaxed max-w-[260px]">
                    {feat.description}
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
