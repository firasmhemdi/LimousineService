import React from 'react';
import { useTranslation } from 'react-i18next';
import { Plane, Briefcase, MapPin, Users } from 'lucide-react';

const SERVICES = [
  {
    id: 'airport',
    icon: Plane,
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=800',
    badgeStyle: 'bottom-4 left-4 rounded-xl',
  },
  {
    id: 'business',
    icon: Briefcase,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800',
    badgeStyle: 'bottom-4 left-4 rounded-xl',
  },
  {
    id: 'intercity',
    icon: MapPin,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800',
    badgeStyle: 'bottom-4 left-4 rounded-xl',
  },
  {
    id: 'charter',
    icon: Users,
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800',
    badgeStyle: 'bottom-4 left-4 rounded-xl',
  },
];

export default function Services() {
  const { t } = useTranslation();

  return (
    <section id="services" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
      <div className="mb-12">
        <span className="text-[10px] tracking-widest text-gold-gold uppercase font-semibold font-mono block mb-3">
          {t('services.badge')}
        </span>
        <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-brand-coal tracking-tight">
          {t('services.title')}
        </h2>
        <p className="text-stone-500 font-sans text-sm md:text-base mt-3 max-w-xl leading-relaxed">
          {t('services.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES.map((service, i) => {
          const Icon = service.icon;
          return (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="group relative overflow-hidden rounded-2xl border border-stone-200 bg-white cursor-pointer transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent z-10" />
                <img
                  src={service.image}
                  alt={t(`services.${service.id}`)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                {/* Icon badge */}
                <div className="absolute top-3 left-3 z-20 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center text-gold-gold shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              {/* Content */}
              <div className="p-5">
                <h3 className="font-serif text-brand-coal font-bold text-base mb-1.5">
                  {t(`services.${service.id}`)}
                </h3>
                <p className="text-stone-500 text-xs leading-relaxed font-sans">
                  {t(`services.${service.id}Desc`)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
