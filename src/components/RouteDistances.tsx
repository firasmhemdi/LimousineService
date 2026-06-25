import { useTranslation } from 'react-i18next';
import { MapPin, ArrowRight } from 'lucide-react';

const ROUTES = [
  { city: 'route.viennaCenter', km: 'route.viennaCenterKm', time: 'route.viennaCenterTime', price: 70 },
  { city: 'route.bratislava', km: 'route.bratislavaKm', time: 'route.bratislavaTime', price: 143 },
  { city: 'route.baden', km: 'route.badenKm', time: 'route.badenTime', price: 88 },
  { city: 'route.salzburg', km: 'route.salzburgKm', time: 'route.salzburgTime', price: 660 },
  { city: 'route.budapest', km: 'route.budapestKm', time: 'route.budapestTime', price: 550 },
  { city: 'route.graz', km: 'route.grazKm', time: 'route.grazTime', price: 440 },
  { city: 'route.linz', km: 'route.linzKm', time: 'route.linzTime', price: 440 },
  { city: 'route.prague', km: 'route.pragueKm', time: 'route.pragueTime', price: 770 },
];

export default function RouteDistances() {
  const { t } = useTranslation();

  return (
    <section id="routes" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
      <div className="mb-12">
        <span className="text-[10px] tracking-widest text-gold-gold uppercase font-semibold font-mono block mb-3">
          {t('route.badge')}
        </span>
        <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-brand-coal tracking-tight">
          {t('route.title')}
        </h2>
        <p className="text-stone-500 font-sans text-sm md:text-base mt-3 max-w-xl leading-relaxed">
          {t('route.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {ROUTES.map((route, i) => (
          <div
            key={i}
            className="bg-white border border-stone-200 rounded-2xl p-5 hover:border-gold-gold/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-lg bg-gold-gold/10 border border-gold-gold/20 flex items-center justify-center text-gold-gold group-hover:scale-110 transition-transform">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="font-mono text-gold-gold font-bold text-sm">
                EUR {route.price}
              </span>
            </div>
            <h3 className="font-serif text-brand-coal font-bold text-sm mb-1">
              {t(route.city)}
            </h3>
            <div className="flex items-center text-[11px] text-stone-500 font-sans space-x-1">
              <span>{t(route.km)}</span>
              <ArrowRight className="w-3 h-3" />
              <span>{t(route.time)}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
