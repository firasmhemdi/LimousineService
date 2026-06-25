import React from 'react';
import { useTranslation } from 'react-i18next';
import { VEHICLES } from '../data/fleet';

const ROUTE_KEYS = ['airport', 'city', 'halfday', 'fullday', 'intercity250', 'intercity300', 'hourly'] as const;

const PRICE_DATA: Record<string, Record<string, number>> = {
  's-class': { airport: 95, city: 240, halfday: 350, fullday: 550, intercity250: 750, intercity300: 850, hourly: 80 },
  'e-class': { airport: 60, city: 150, halfday: 280, fullday: 400, intercity250: 550, intercity300: 650, hourly: 50 },
  'bmw-7': { airport: 100, city: 250, halfday: 370, fullday: 570, intercity250: 780, intercity300: 880, hourly: 85 },
  'v-class': { airport: 85, city: 200, halfday: 320, fullday: 480, intercity250: 650, intercity300: 750, hourly: 70 },
  'audi-a8': { airport: 85, city: 220, halfday: 330, fullday: 520, intercity250: 700, intercity300: 800, hourly: 75 },
  'sprinter-vip': { airport: 230, city: 300, halfday: 480, fullday: 680, intercity250: 800, intercity300: 900, hourly: 85 },
};

export default function PricingSection() {
  const { t } = useTranslation();

  return (
    <section id="pricing" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
      <div className="mb-12">
        <span className="text-[10px] tracking-widest text-gold-gold uppercase font-semibold font-mono block mb-3">
          {t('pricing.badge')}
        </span>
        <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-brand-coal tracking-tight">
          {t('pricing.title')}
        </h2>
        <p className="text-stone-500 font-sans text-sm md:text-base mt-3 max-w-xl leading-relaxed">
          {t('pricing.subtitle')}
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-stone-200 shadow-sm bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-brand-coal">
              <th className="p-4 md:p-5 font-serif text-white font-bold text-sm md:text-base">
                {t('pricing.routeLabel')}
              </th>
              {VEHICLES.map((v) => (
                <th key={v.id} className="p-4 md:p-5 font-serif text-gold-gold font-bold text-sm md:text-base whitespace-nowrap">
                  {v.name.split(' ').slice(0, 2).join(' ')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {ROUTE_KEYS.map((routeKey, idx) => (
              <tr key={routeKey} className={`transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-stone-50/30'} hover:bg-gold-gold/5`}>
                <td className="p-4 md:p-5 text-stone-700 font-sans text-xs md:text-sm font-medium whitespace-nowrap">
                  {t(`pricing.${routeKey}`)}
                </td>
                {VEHICLES.map((v) => {
                  const price = PRICE_DATA[v.id]?.[routeKey];
                  return (
                    <td key={v.id} className="p-4 md:p-5 font-mono text-gold-gold font-bold text-sm md:text-base whitespace-nowrap">
                      {price ? `EUR ${price}` : '-'}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-stone-500 text-xs mt-4 text-center font-sans">
        {t('pricing.disclaimer')}
      </p>
    </section>
  );
}
