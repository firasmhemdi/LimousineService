/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronDown, Users, Briefcase, ArrowRight, Euro } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Vehicle } from '../types';
import { VEHICLES } from '../data/fleet';

interface FleetSectionProps {
  onSelectVehicle: (vehicleId: string) => void;
}

export default function FleetSection({ onSelectVehicle }: FleetSectionProps) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'all' | 'luxury' | 'business' | 'crossover'>('all');
  const [showAllVehicles, setShowAllVehicles] = useState(false);

  // Filter cars based on tab selection
  const filteredVehicles = VEHICLES.filter((car) => {
    // If we are not showing all, hide the Sprinter (which has category 'crossover' or id 'sprinter-vip')
    if (!showAllVehicles && car.id === 'sprinter-vip') {
      return false;
    }
    if (activeTab === 'all') return true;
    return car.category === activeTab;
  });

  return (
    <section id="fleet" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header containing tabs right aligned in desktop */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-xl">
              <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-brand-coal tracking-tight">
                {t('fleet.title')}
              </h2>
              <p className="text-stone-500 font-sans text-xs md:text-sm leading-relaxed">
                {t('fleet.subtitle')}
              </p>
          </div>

          {/* Tab selectors */}
          <div className="flex flex-wrap items-center gap-1.5 md:gap-2 self-start lg:self-auto font-sans">
            {(['all', 'luxury', 'business', 'crossover'] as const).map((tab) => (
              <button
                id={`fleet-tab-${tab}`}
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  if (tab === 'crossover') {
                    setShowAllVehicles(true);
                  }
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider capitalize transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-gold-gold text-white shadow-md shadow-gold-gold/15'
                    : 'text-stone-600 hover:text-brand-coal bg-stone-100/50 border border-stone-200'
                }`}
              >
                {t(`fleet.${tab}`)}
              </button>
            ))}
          </div>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((car) => (
            <div
              id={`fleet-card-${car.id}`}
              key={car.id}
              className="bg-white rounded-[28px] p-6 flex flex-col justify-between h-[440px] shadow-lg border border-stone-100 transition-all duration-500 hover:translate-y-[-8px] hover:shadow-xl hover:shadow-gold-gold/10 group relative overflow-hidden"
            >
              <div>
                {/* Category badge + price */}
                <div className="flex items-start justify-between mb-2">
                  <span className="inline-block px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-bold font-mono bg-gold-gold/10 text-gold-dark border border-gold-gold/20">
                    {car.category === 'luxury' ? t('fleet.luxury') : car.category === 'business' ? t('fleet.business') : t('fleet.crossover')}
                  </span>
                  <span className="inline-flex items-center space-x-1 font-mono text-[11px] font-bold text-gold-gold bg-gold-gold/5 px-2.5 py-1 rounded-lg border border-gold-gold/10">
                    <Euro className="w-3 h-3" />
                    <span>{t('fleet.from')} {car.hourlyRate}</span>
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-brand-coal mt-1">
                  {car.name}
                </h3>
                <p className="text-stone-500 text-[11px] font-medium leading-relaxed mt-2 pr-8">
                  {car.description}
                </p>
              </div>

              {/* Vehicle Render Frame */}
              <div className="w-full aspect-[16/10] my-4 flex items-center justify-center relative select-none">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out z-10 filter drop-shadow-[0_20px_25px_rgba(0,0,0,0.15)]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-1 w-5/6 h-6 bg-gradient-to-r from-transparent via-gold-gold/20 to-transparent blur-2xl rounded-full z-0 mx-auto" />
              </div>

              {/* Specification stats row & selection controller button */}
              <div className="flex items-center justify-between border-t border-stone-100 pt-4 mt-1">
                <div className="flex space-x-4">
                  <div className="flex items-center space-x-1.5 text-stone-500">
                    <Users className="w-4 h-4 text-stone-400" />
                    <span className="font-mono text-xs font-bold text-brand-coal">{car.seats}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-stone-500">
                    <Briefcase className="w-4 h-4 text-stone-400" />
                    <span className="font-mono text-xs font-bold text-brand-coal">{car.luggage}</span>
                  </div>
                </div>

                <button
                  id={`showroom-reserve-trigger-${car.id}`}
                  onClick={() => onSelectVehicle(car.id)}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-gold-gold to-gold-light text-white text-[11px] font-sans font-bold tracking-wide uppercase transition-all duration-300 flex items-center space-x-1.5 shadow-md cursor-pointer hover:shadow-lg hover:shadow-gold-gold/20 active:scale-95"
                >
                  <span>{t('fleet.preBook')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Expand controller */}
        <div className="mt-14 flex justify-center">
          <button
            id="fleet-view-all-btn"
            onClick={() => {
              setShowAllVehicles(!showAllVehicles);
              if (!showAllVehicles) {
                setActiveTab('all');
              }
            }}
            className="px-8 py-3.5 rounded-xl border border-gold-gold text-gold-gold hover:bg-gold-gold hover:text-white font-serif font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center space-x-2 shadow-md hover:shadow-gold-gold/10 cursor-pointer"
          >
            <span>{showAllVehicles ? t('fleet.showStandard') : t('fleet.showAll')}</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showAllVehicles ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
    </section>
  );
}
