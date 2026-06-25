import React, { useState, useEffect } from 'react';
import { X, Check, CreditCard, ArrowRight, ArrowLeft, MapPin, Calendar, Clock, ShieldCheck, Sparkles, PlaneTakeoff, AlertCircle, Phone, Mail, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BookingDetails, Vehicle, ExtraService, Reservation } from '../types';
import { VEHICLES, EXTRA_SERVICES } from '../data/fleet';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDetails: BookingDetails;
}

const STEPS = ['trip', 'vehicle', 'details'] as const;

export default function BookingModal({ isOpen, onClose, initialDetails }: BookingModalProps) {
  const { t } = useTranslation();
  const [step, setStep] = useState<number>(0);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(VEHICLES[0].id);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedReservation, setConfirmedReservation] = useState<Reservation | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [distanceKm, setDistanceKm] = useState(25);
  const [durationHours, setDurationHours] = useState(1);

  useEffect(() => {
    if (!isOpen) return;
    setStep(0);
    setDirection('forward');
    setSelectedVehicleId(VEHICLES[0].id);
    setSelectedExtras([]);
    setCustomerName('');
    setCustomerEmail('');
    setCustomerPhone('');
    setNotes('');
    setConfirmedReservation(null);
    setErrorMsg('');
    setIsSubmitting(false);
    const pickStr = (initialDetails.pickUpAddress || '').toLowerCase();
    const dropStr = (initialDetails.dropOffAddress || '').toLowerCase();
    let dist = 22;
    let dur = 1.2;
    if (pickStr.includes('bratislava') || dropStr.includes('bratislava')) { dist = 80; dur = 2.5; }
    else if (pickStr.includes('airport') || dropStr.includes('airport') || pickStr.includes('vie') || dropStr.includes('vie')) { dist = 22; dur = 1.0; }
    else if (pickStr.includes('messe') || dropStr.includes('messe')) { dist = 8; dur = 0.4; }
    else if (pickStr.includes('sacher') || dropStr.includes('sacher') || pickStr.includes('ritz')) { dist = 6; dur = 0.6; }
    setDistanceKm(dist);
    setDurationHours(dur);
  }, [isOpen, initialDetails]);

  if (!isOpen) return null;

  const currentVehicle = VEHICLES.find(v => v.id === selectedVehicleId) || VEHICLES[0];

  const calculateVehicleBaseCost = (vehicle: Vehicle) => {
    const distanceCost = distanceKm * vehicle.perKmRate;
    const durationCost = durationHours * vehicle.hourlyRate;
    return Math.round(60 + Math.max(distanceCost, durationCost));
  };

  const getExtrasCost = () => selectedExtras.reduce((sum, extraId) => {
    const extra = EXTRA_SERVICES.find(e => e.id === extraId);
    return sum + (extra ? extra.price : 0);
  }, 0);

  const currentVehicleBaseCost = calculateVehicleBaseCost(currentVehicle);
  const totalCost = currentVehicleBaseCost + getExtrasCost();

  const handleExtraToggle = (id: string) => {
    setSelectedExtras(prev => prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]);
  };

  const handleSubmitReservation = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!customerName.trim()) { setErrorMsg(t('bookingModal.errorName')); return; }
    if (!customerEmail.trim()) { setErrorMsg(t('bookingModal.errorEmail')); return; }
    if (!customerPhone.trim()) { setErrorMsg(t('bookingModal.errorPhone')); return; }
    setIsSubmitting(true);
    setTimeout(() => {
      const randomCode = 'BCV-' + Math.random().toString(36).substring(2, 6).toUpperCase() + '-' + Math.floor(1000 + Math.random() * 9000);
      setConfirmedReservation({
        id: randomCode,
        booking: { ...initialDetails, distanceKm, durationHours },
        selectedVehicle: currentVehicle,
        selectedExtras: [...selectedExtras],
        totalPrice: totalCost,
        customerName, customerEmail, customerPhone, notes,
        createdAt: new Date().toLocaleString()
      });
      setIsSubmitting(false);
    }, 1500);
  };

  const goToStep = (s: number) => {
    setDirection(s > step ? 'forward' : 'backward');
    setStep(s);
  };

  const stepLabels = [
    t('bookingModal.step1'),
    t('bookingModal.step2'),
    t('bookingModal.step3')
  ];

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-3 md:p-8 overflow-y-auto">
      <div className="relative bg-white rounded-3xl w-full max-w-5xl shadow-2xl overflow-hidden max-h-[95vh] flex flex-col border border-stone-200/80">
        {/* Header */}
        <div className="flex justify-between items-center px-6 md:px-8 py-5 border-b border-stone-100 bg-white shrink-0">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-gold/20 to-gold-gold/5 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-gold-gold" />
            </div>
            <div>
              <span className="text-xs tracking-widest text-gold-gold uppercase font-semibold font-mono">
                {t('bookingModal.executive')}
              </span>
              <h2 className="font-serif text-xl md:text-2xl text-[#120D0C] mt-0.5">
                {confirmedReservation ? t('bookingModal.voucher') : t('bookingModal.finalize')}
              </h2>
            </div>
          </div>
          <button onClick={onClose} className="p-2.5 text-stone-400 hover:text-[#120D0C] hover:bg-stone-100 rounded-full transition-colors cursor-pointer">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Step Indicator */}
        {!confirmedReservation && (
          <div className="px-6 md:px-8 pt-6 pb-3 bg-white border-b border-stone-50 shrink-0">
            <div className="flex items-center justify-between max-w-2xl mx-auto">
              {STEPS.map((s, i) => (
                <React.Fragment key={s}>
                  <button
                    type="button"
                    onClick={() => i < step ? goToStep(i) : undefined}
                    className={`flex items-center space-x-3 ${i < step ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      i === step
                        ? 'bg-gold-gold text-white shadow-lg shadow-gold-gold/30 scale-110'
                        : i < step
                          ? 'bg-gold-gold text-white'
                          : 'bg-stone-100 text-stone-400'
                    }`}>
                      {i < step ? <Check className="w-5 h-5" /> : i + 1}
                    </div>
                    <span className={`hidden md:block text-sm font-semibold uppercase tracking-wider ${
                      i <= step ? 'text-gold-gold' : 'text-stone-400'
                    }`}>
                      {stepLabels[i]}
                    </span>
                  </button>
                  {i < STEPS.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-3 rounded-full transition-colors duration-300 ${
                      i < step ? 'bg-gold-gold' : 'bg-stone-200'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 md:px-8 py-6 md:py-8">
          {!confirmedReservation ? (
            <form id="reservation-form" onSubmit={handleSubmitReservation}>
              {/* Step 1: Trip */}
              {step === 0 && (
                <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
                  <div className="text-center">
                    <h3 className="font-serif text-2xl md:text-3xl text-[#120D0C]">{t('bookingModal.step1Title')}</h3>
                    <p className="text-sm text-stone-500 mt-2">{t('bookingModal.step1Sub')}</p>
                  </div>

                  <div className="bg-stone-50 rounded-2xl p-6 md:p-8 border border-stone-200 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 rounded-full bg-gold-gold/10 flex items-center justify-center shrink-0">
                          <MapPin className="w-5 h-5 text-gold-gold" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-xs uppercase tracking-wider text-stone-400 font-bold">{t('bookingModal.pickup')}</span>
                          <p className="text-base font-medium text-[#120D0C] truncate mt-0.5">{initialDetails.pickUpAddress}</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 rounded-full bg-gold-gold/10 flex items-center justify-center shrink-0">
                          <MapPin className="w-5 h-5 text-gold-gold" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-xs uppercase tracking-wider text-stone-400 font-bold">{t('bookingModal.dropoff')}</span>
                          <p className="text-base font-medium text-[#120D0C] truncate mt-0.5">{initialDetails.dropOffAddress}</p>
                        </div>
                      </div>
                    </div>

                    <div className="h-px bg-stone-200" />

                    <div className="flex flex-wrap items-center gap-6">
                      <div className="flex items-center space-x-3">
                        <Calendar className="w-5 h-5 text-gold-gold" />
                        <span className="text-base text-[#120D0C] font-semibold">{initialDetails.pickUpDate}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Clock className="w-5 h-5 text-gold-gold" />
                        <span className="text-base text-[#120D0C] font-semibold">{initialDetails.pickUpTime}</span>
                      </div>
                      <div className="flex items-center space-x-2 ml-auto px-4 py-2 bg-gold-gold/5 rounded-xl">
                        <span className="text-sm text-stone-500">{t('bookingModal.estimatedRoute')}</span>
                        <span className="text-base font-bold text-gold-gold">{distanceKm} km</span>
                        <span className="text-stone-300">·</span>
                        <span className="text-base font-bold text-gold-gold">{durationHours} h</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center pt-2">
                    <button
                      type="button"
                      onClick={() => goToStep(1)}
                      className="px-10 py-4 rounded-xl bg-gold-gold hover:bg-[#B28236] text-white font-serif font-semibold text-base transition-all duration-300 flex items-center space-x-3 shadow-xl hover:shadow-gold-gold/25 cursor-pointer"
                    >
                      <span>{t('bookingModal.continue')}</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Vehicle */}
              {step === 1 && (
                <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
                  <div className="text-center">
                    <h3 className="font-serif text-2xl md:text-3xl text-[#120D0C]">{t('bookingModal.selectVehicle')}</h3>
                    <p className="text-sm text-stone-500 mt-2">{t('bookingModal.step2Sub')}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {VEHICLES.map((vehicle) => {
                      const isSelected = selectedVehicleId === vehicle.id;
                      const baseCost = calculateVehicleBaseCost(vehicle);
                      return (
                        <button
                          type="button"
                          key={vehicle.id}
                          onClick={() => setSelectedVehicleId(vehicle.id)}
                          className={`p-5 md:p-6 rounded-2xl border-2 text-left transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                            isSelected
                              ? 'bg-gold-gold/5 border-gold-gold shadow-xl shadow-gold-gold/10'
                              : 'bg-white border-stone-200 hover:border-gold-gold/40 hover:shadow-lg'
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div className="space-y-1.5">
                              <h4 className="font-serif font-bold text-lg text-[#120D0C]">{vehicle.name}</h4>
                              <span className="text-xs uppercase tracking-wider text-stone-400 font-mono font-semibold bg-stone-100 px-2.5 py-1 rounded-full inline-block">{vehicle.category}</span>
                            </div>
                            <div className="w-28 h-20 relative">
                              <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-contain opacity-85 group-hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" />
                            </div>
                          </div>
                          <div className="flex space-x-5 mt-4 text-sm text-stone-500">
                            <span className="flex items-center space-x-1.5">
                              <span className="font-semibold text-[#120D0C]">{vehicle.seats}</span>
                              <span>pax</span>
                            </span>
                            <span className="flex items-center space-x-1.5">
                              <span className="font-semibold text-[#120D0C]">{vehicle.luggage}</span>
                              <span>bags</span>
                            </span>
                          </div>
                          <div className="mt-3 flex items-baseline space-x-2">
                            <span className="text-2xl font-bold font-mono text-gold-gold">€{baseCost}</span>
                            <span className="text-xs text-stone-400">estimated</span>
                          </div>
                          {isSelected && (
                            <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-gold-gold flex items-center justify-center shadow-md">
                              <Check className="w-4 h-4 text-white stroke-[3]" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-between pt-2">
                    <button type="button" onClick={() => goToStep(0)} className="px-8 py-3.5 rounded-xl border-2 border-stone-200 text-stone-600 hover:bg-stone-50 font-semibold text-sm transition-all duration-300 flex items-center space-x-2 cursor-pointer">
                      <ArrowLeft className="w-5 h-5" />
                      <span>{t('bookingModal.back')}</span>
                    </button>
                    <button type="button" onClick={() => goToStep(2)} className="px-10 py-3.5 rounded-xl bg-gold-gold hover:bg-[#B28236] text-white font-serif font-semibold text-base transition-all duration-300 flex items-center space-x-3 shadow-xl hover:shadow-gold-gold/25 cursor-pointer">
                      <span>{t('bookingModal.continue')}</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Details + Pricing */}
              {step === 2 && (
                <div className="max-w-5xl mx-auto space-y-8 animate-fadeIn">
                  <div className="text-center">
                    <h3 className="font-serif text-2xl md:text-3xl text-[#120D0C]">{t('bookingModal.step3Title')}</h3>
                    <p className="text-sm text-stone-500 mt-2">{t('bookingModal.step3Sub')}</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    {/* Left: Contact + Extras - 3 cols */}
                    <div className="lg:col-span-3 space-y-6">
                      {/* Contact */}
                      <div className="bg-stone-50 rounded-2xl p-6 md:p-7 border border-stone-200 space-y-5">
                        <h4 className="text-xs uppercase tracking-widest text-gold-gold font-bold flex items-center space-x-2.5">
                          <ShieldCheck className="w-4 h-4" />
                          <span>{t('bookingModal.passengerDetails')}</span>
                        </h4>
                        {errorMsg && (
                          <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start space-x-3 text-red-600 text-sm">
                            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                            <span>{errorMsg}</span>
                          </div>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="md:col-span-2">
                            <label className="block text-sm text-stone-500 mb-1.5 font-medium">{t('bookingModal.manifestName')}</label>
                            <div className="relative">
                              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                              <input type="text" placeholder={t('bookingModal.namePlaceholder')} value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="w-full bg-white border border-stone-200 focus:border-gold-gold rounded-xl pl-10 pr-4 py-3.5 text-sm text-[#120D0C] placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-gold-gold/20 font-medium" />
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm text-stone-500 mb-1.5 font-medium">{t('bookingModal.secureEmail')}</label>
                            <div className="relative">
                              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                              <input type="email" placeholder={t('bookingModal.emailPlaceholder')} value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} className="w-full bg-white border border-stone-200 focus:border-gold-gold rounded-xl pl-10 pr-4 py-3.5 text-sm text-[#120D0C] placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-gold-gold/20 font-mono" />
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm text-stone-500 mb-1.5 font-medium">{t('bookingModal.contactMobile')}</label>
                            <div className="relative">
                              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                              <input type="tel" placeholder={t('bookingModal.phonePlaceholder')} value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} className="w-full bg-white border border-stone-200 focus:border-gold-gold rounded-xl pl-10 pr-4 py-3.5 text-sm text-[#120D0C] placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-gold-gold/20 font-mono" />
                            </div>
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-sm text-stone-500 mb-1.5 font-medium">{t('bookingModal.notes')}</label>
                            <textarea rows={3} placeholder={t('bookingModal.notesPlaceholder')} value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full bg-white border border-stone-200 focus:border-gold-gold rounded-xl p-3.5 text-sm text-[#120D0C] placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-gold-gold/20 leading-relaxed font-sans" />
                          </div>
                        </div>
                      </div>

                      {/* Extras */}
                      <div className="bg-stone-50 rounded-2xl p-6 md:p-7 border border-stone-200 space-y-4">
                        <h4 className="text-xs uppercase tracking-widest text-gold-gold font-bold flex items-center space-x-2.5">
                          <Sparkles className="w-4 h-4" />
                          <span>{t('bookingModal.enhancements')}</span>
                        </h4>
                        <div className="space-y-3">
                          {EXTRA_SERVICES.map((extra) => {
                            const isChecked = selectedExtras.includes(extra.id);
                            return (
                              <div key={extra.id} onClick={() => handleExtraToggle(extra.id)} className={`p-4 rounded-xl border-2 flex items-center justify-between transition-all duration-200 cursor-pointer ${
                                isChecked ? 'bg-gold-gold/5 border-gold-gold/40' : 'bg-white border-stone-200 hover:border-gold-gold/30'
                              }`}>
                                <div className="flex items-center space-x-4">
                                  <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all shrink-0 ${
                                    isChecked ? 'bg-gold-gold border-gold-gold text-white' : 'border-stone-300'
                                  }`}>
                                    {isChecked && <Check className="w-4 h-4 stroke-[3]" />}
                                  </div>
                                  <div>
                                    <div className="text-sm font-semibold text-[#120D0C]">{extra.name}</div>
                                    <div className="text-xs text-stone-500 mt-0.5">{extra.description}</div>
                                  </div>
                                </div>
                                <span className="font-mono text-sm font-bold text-gold-gold shrink-0 ml-3">€{extra.price}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Right: Price Summary - 2 cols */}
                    <div className="lg:col-span-2 space-y-6">
                      <div className="bg-stone-50 rounded-2xl p-6 md:p-7 border border-stone-200 space-y-5 sticky top-0">
                        <h4 className="text-xs uppercase tracking-widest text-stone-400 font-bold">{t('bookingModal.receiptBreakdown')}</h4>

                        {/* Selected vehicle summary */}
                        <div className="flex items-center space-x-4 pb-4 border-b border-stone-200">
                          <div className="w-16 h-12 relative shrink-0">
                            <img src={currentVehicle.image} alt={currentVehicle.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <div className="font-serif font-bold text-[#120D0C]">{currentVehicle.name}</div>
                            <div className="text-xs text-stone-400">{currentVehicle.seats} pax · {currentVehicle.luggage} bags</div>
                          </div>
                        </div>

                        <div className="space-y-3 text-sm text-stone-600">
                          <div className="flex justify-between">
                            <span>{t('bookingModal.baseRate')} ({distanceKm}km)</span>
                            <span className="font-mono text-[#120D0C] font-medium">€{currentVehicleBaseCost}</span>
                          </div>
                          {selectedExtras.map(extraId => {
                            const extra = EXTRA_SERVICES.find(e => e.id === extraId);
                            if (!extra) return null;
                            return (
                              <div key={extraId} className="flex justify-between text-[#B28236]">
                                <span>{extra.name}</span>
                                <span className="font-mono">€{extra.price}</span>
                              </div>
                            );
                          })}
                          <div className="h-px bg-stone-200 my-3" />
                          <div className="flex justify-between items-baseline">
                            <span className="text-[#120D0C] text-base font-semibold">{t('bookingModal.totalEstimate')}</span>
                            <span className="text-2xl font-bold font-mono text-gold-gold">€{totalCost}</span>
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full py-4 rounded-xl bg-gradient-to-r from-gold-gold to-[#C99A3E] text-white font-serif font-bold text-base transition-all duration-300 hover:from-[#C99A3E] hover:to-gold-gold shadow-xl flex items-center justify-center space-x-3 cursor-pointer disabled:opacity-50"
                        >
                          <CreditCard className="w-5 h-5" />
                          <span>{isSubmitting ? t('bookingModal.securing') : t('bookingModal.confirm')}</span>
                        </button>

                        <div className="bg-stone-100 rounded-xl p-4 flex items-start space-x-3 text-xs text-stone-500 leading-relaxed">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{t('bookingModal.disclaimer')}</span>
                        </div>
                      </div>

                      <button type="button" onClick={() => goToStep(1)} className="w-full py-3.5 rounded-xl border-2 border-stone-200 text-stone-600 hover:bg-stone-50 font-semibold text-sm transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer">
                        <ArrowLeft className="w-5 h-5" />
                        <span>{t('bookingModal.back')}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </form>
          ) : (
            /* Success Voucher */
            <div className="max-w-2xl mx-auto text-center space-y-8 animate-fadeIn">
              <div className="w-20 h-20 bg-gold-gold/10 border-2 border-gold-gold rounded-full flex items-center justify-center mx-auto text-gold-gold">
                <Check className="w-10 h-10 stroke-[3]" />
              </div>
              <div className="space-y-2">
                <span className="text-xs tracking-widest text-gold-gold uppercase font-bold font-mono">{t('bookingModal.vipTicket')}</span>
                <h3 className="font-serif text-3xl text-[#120D0C]">{t('bookingModal.voucherApproved')}</h3>
              </div>
              <div className="bg-stone-50 p-6 md:p-8 border border-stone-200 rounded-2xl text-left font-mono text-sm text-stone-500 space-y-4">
                <div className="flex justify-between text-[#120D0C] border-b border-stone-200 pb-3">
                  <span className="font-sans text-stone-400">{t('bookingModal.manifestRef')}</span>
                  <span className="font-bold text-gold-gold text-base">{confirmedReservation.id}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 border-b border-stone-200">
                  <div><span className="text-stone-400 block mb-1 text-xs">{t('bookingModal.vipPassenger')}</span><span className="font-sans font-bold text-[#120D0C] text-sm">{confirmedReservation.customerName}</span></div>
                  <div><span className="text-stone-400 block mb-1 text-xs">{t('bookingModal.contactMobileLabel')}</span><span className="text-[#120D0C] text-sm">{confirmedReservation.customerPhone}</span></div>
                  <div><span className="text-stone-400 block mb-1 text-xs">{t('bookingModal.voucherEmail')}</span><span className="text-[#120D0C] text-sm block truncate">{confirmedReservation.customerEmail}</span></div>
                  <div><span className="text-stone-400 block mb-1 text-xs">{t('bookingModal.assignedVehicle')}</span><span className="font-sans text-[#B28236] text-sm font-bold">{confirmedReservation.selectedVehicle.name}</span></div>
                </div>
                <div className="space-y-2 text-sm leading-relaxed">
                  <div><span className="text-stone-400">{t('bookingModal.directPick')}</span> <span className="font-sans text-[#120D0C] font-medium">{confirmedReservation.booking.pickUpAddress}</span></div>
                  <div><span className="text-stone-400">{t('bookingModal.destination')}</span> <span className="font-sans text-[#120D0C] font-medium">{confirmedReservation.booking.dropOffAddress}</span></div>
                  <div className="flex justify-between items-center text-[#120D0C] mt-3 pt-3 border-t border-stone-200">
                    <span className="text-stone-400">{t('bookingModal.pickupTime')}</span>
                    <span className="font-bold text-gold-gold font-mono text-sm">{confirmedReservation.booking.pickUpDate} @ {confirmedReservation.booking.pickUpTime}</span>
                  </div>
                </div>
                <div className="h-px bg-stone-200 my-2" />
                <div className="flex justify-between font-serif items-baseline pt-1">
                  <span className="text-[#120D0C] text-sm font-semibold">{t('bookingModal.totalDue')}</span>
                  <span className="text-2xl font-bold font-mono text-gold-gold">€{confirmedReservation.totalPrice}</span>
                </div>
              </div>
              <div className="bg-stone-50 border border-stone-200 p-5 rounded-xl flex items-start space-x-4 text-left">
                <PlaneTakeoff className="w-6 h-6 text-gold-gold shrink-0 mt-0.5" />
                <p className="text-sm text-stone-500 leading-relaxed">{t('bookingModal.airportInfo')}</p>
              </div>
              <button onClick={onClose} className="px-10 py-4 rounded-xl bg-gold-gold text-white font-serif font-semibold text-base uppercase tracking-wider cursor-pointer shadow-xl hover:shadow-gold-gold/20 transition-all duration-300">
                {t('bookingModal.done')}
              </button>
            </div>
          )}
        </div>
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.35s ease-out; }
      `}</style>
    </div>
  );
}
