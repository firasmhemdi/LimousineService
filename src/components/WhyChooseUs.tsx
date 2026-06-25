import { ShieldCheck, Clock, Users, Car, Award, Headphones } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const FEATURES = [
  { icon: ShieldCheck, label: 'why.professional', desc: 'why.professionalDesc' },
  { icon: Clock, label: 'why.punctual', desc: 'why.punctualDesc' },
  { icon: Car, label: 'why.fleet', desc: 'why.fleetDesc' },
  { icon: Users, label: 'why.discreet', desc: 'why.discreetDesc' },
  { icon: Award, label: 'why.experience', desc: 'why.experienceDesc' },
  { icon: Headphones, label: 'why.support', desc: 'why.supportDesc' },
];

export default function WhyChooseUs() {
  const { t } = useTranslation();

  return (
    <section id="why-us" className="py-24 bg-brand-coal">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-14">
          <span className="text-[10px] tracking-widest text-gold-gold uppercase font-semibold font-mono block mb-3">
            {t('why.badge')}
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            {t('why.title')}
          </h2>
          <p className="text-stone-400 font-sans text-sm md:text-base mt-3 max-w-xl mx-auto leading-relaxed">
            {t('why.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={i}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.08] hover:border-gold-gold/20 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-gold/10 border border-gold-gold/20 flex items-center justify-center text-gold-gold mb-4 group-hover:scale-110 group-hover:bg-gold-gold/20 transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-white font-bold text-base mb-2">
                  {t(feat.label)}
                </h3>
                <p className="text-stone-400 text-xs leading-relaxed font-sans">
                  {t(feat.desc)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
