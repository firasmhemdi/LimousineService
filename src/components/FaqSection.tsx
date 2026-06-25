import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const FAQ_KEYS = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8'];

export default function FaqSection() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
      <div className="mb-12">
          <span className="text-[10px] tracking-widest text-gold-gold uppercase font-semibold font-mono block mb-3">
            {t('faq.badge')}
          </span>
        <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-brand-coal tracking-tight">
          {t('faq.title')}
        </h2>
        <p className="text-stone-500 font-sans text-sm md:text-base mt-3 max-w-xl leading-relaxed">
          {t('faq.subtitle')}
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-3">
        {FAQ_KEYS.map((key, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={key}
              className={`bg-white border rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md ${
                isOpen ? 'border-gold-gold/40 shadow-sm' : 'border-stone-200 hover:border-gold-gold/20'
              }`}
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between p-4 md:p-5 text-left cursor-pointer group"
              >
                <span className="font-serif text-brand-coal text-sm md:text-base font-bold pr-4 group-hover:text-gold-dark transition-colors">
                  {t(`faq.${key}`)}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gold-gold shrink-0 transition-all duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-4 md:px-5 pb-4 md:pb-5">
                  <div className="h-px bg-gold-gold/10 mb-4" />
                  <p className="text-stone-500 text-xs md:text-sm leading-relaxed font-sans">
                    {t(`faq.a${i + 1}`)}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
