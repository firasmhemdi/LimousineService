import { useTranslation } from 'react-i18next';
import { Car, MapPin, Star, Clock } from 'lucide-react';

const STATS = [
  { icon: Car, value: 'stat.rides', label: 'stat.ridesLabel' },
  { icon: Star, value: 'stat.rating', label: 'stat.ratingLabel' },
  { icon: Clock, value: 'stat.years', label: 'stat.yearsLabel' },
  { icon: MapPin, value: 'stat.cities', label: 'stat.citiesLabel' },
];

export default function StatisticsSection() {
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-gradient-to-br from-stone-50 to-white border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="text-center group">
                <div className="w-14 h-14 rounded-2xl bg-gold-gold/5 border border-gold-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold-gold/10 group-hover:scale-105 transition-all duration-300">
                  <Icon className="w-6 h-6 text-gold-gold" />
                </div>
                <div className="font-serif text-4xl md:text-5xl font-extrabold text-brand-coal tracking-tight mb-1">
                  {t(stat.value)}
                </div>
                <div className="text-stone-500 text-xs md:text-sm font-sans font-medium tracking-wide uppercase">
                  {t(stat.label)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
