import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LucideIcon } from './LucideIcon';

interface CalculatorProps {
  lang: Language;
  onBookWithEstimate: (estimateDetails: { property: string; sqm: number; freq: string; price: number }) => void;
}

export const Calculator: React.FC<CalculatorProps> = ({ lang, onBookWithEstimate }) => {
  const t = TRANSLATIONS.calculator;
  const [propType, setPropType] = useState<'apt' | 'house' | 'office' | 'commercial'>('apt');
  const [sqm, setSqm] = useState<number>(80);
  const [freq, setFreq] = useState<'oneTime' | 'weekly' | 'biweekly' | 'monthly'>('weekly');
  const [extras, setExtras] = useState({
    windows: false,
    ironing: false,
    oven: false,
    terrace: false
  });

  // Base rate calculation per m² in Luxembourg
  const baseRatePerSqm = propType === 'office' ? 3.2 : propType === 'commercial' ? 3.5 : 2.8;
  let rawPrice = Math.max(sqm * baseRatePerSqm, 65); // minimum visit price 65€

  // Frequency discounts
  if (freq === 'weekly') rawPrice *= 0.85;
  if (freq === 'biweekly') rawPrice *= 0.90;

  // Add extras
  let extrasTotal = 0;
  if (extras.windows) extrasTotal += 45;
  if (extras.ironing) extrasTotal += 50;
  if (extras.oven) extrasTotal += 35;
  if (extras.terrace) extrasTotal += 80;

  const finalEstimatedPrice = Math.round(rawPrice + extrasTotal);

  const toggleExtra = (key: keyof typeof extras) => {
    setExtras(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleBook = () => {
    onBookWithEstimate({
      property: t.types[propType][lang],
      sqm,
      freq: t.freq[freq][lang],
      price: finalEstimatedPrice
    });
  };

  return (
    <section id="calculator" className="py-20 md:py-28 relative bg-gradient-to-b from-transparent via-blue-50/40 to-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#005FAE]/10 text-[#005FAE] text-xs font-bold tracking-widest uppercase">
            <LucideIcon name="Calculator" size={14} />
            <span>{t.sectionTag[lang]}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            {t.title[lang]}
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* Main Glass Calculator Panel */}
        <div className="glass-card p-6 sm:p-10 md:p-12 shadow-2xl bg-white/80 border border-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Controls Column */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Step 1: Property */}
              <div className="space-y-3">
                <label className="block text-sm font-extrabold text-slate-800 uppercase tracking-wider">
                  {t.step1[lang]}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(['apt', 'house', 'office', 'commercial'] as const).map((key) => (
                    <button
                      key={key}
                      onClick={() => setPropType(key)}
                      className={`p-3.5 rounded-xl font-bold text-xs text-center border transition-all cursor-pointer ${
                        propType === key
                          ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-md shadow-blue-900/15'
                          : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                      }`}
                    >
                      {t.types[key][lang]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Surface Area Slider */}
              <div className="space-y-3 bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">
                    {t.step2[lang]}
                  </label>
                  <span className="text-xl font-black text-[#005FAE] bg-white px-3 py-1 rounded-lg border border-blue-100 shadow-2xs">
                    {sqm} m²
                  </span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="500"
                  step="10"
                  value={sqm}
                  onChange={(e) => setSqm(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#005FAE]"
                />
                <div className="flex justify-between text-[11px] font-bold text-slate-400">
                  <span>30 m² (Studio)</span>
                  <span>250 m² (Villa)</span>
                  <span>500 m² (Office)</span>
                </div>
              </div>

              {/* Step 3: Frequency */}
              <div className="space-y-3">
                <label className="block text-sm font-extrabold text-slate-800 uppercase tracking-wider">
                  {t.step3[lang]}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(['weekly', 'biweekly', 'monthly', 'oneTime'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFreq(f)}
                      className={`p-3.5 rounded-xl font-bold text-xs text-left border transition-all flex items-center justify-between cursor-pointer ${
                        freq === f
                          ? 'bg-blue-50 text-[#005FAE] border-[#005FAE] ring-2 ring-[#005FAE]/20'
                          : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200'
                      }`}
                    >
                      <span>{t.freq[f][lang]}</span>
                      {freq === f && <LucideIcon name="CheckCircle2" size={18} className="text-[#005FAE]" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 4: Extras Checkboxes */}
              <div className="space-y-3">
                <label className="block text-sm font-extrabold text-slate-800 uppercase tracking-wider">
                  {t.step4[lang]}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(['windows', 'ironing', 'oven', 'terrace'] as const).map((ex) => (
                    <div
                      key={ex}
                      onClick={() => toggleExtra(ex)}
                      className={`p-3.5 rounded-xl font-bold text-xs border transition-all flex items-center gap-3 cursor-pointer select-none ${
                        extras[ex]
                          ? 'bg-sky-50 text-[#005FAE] border-sky-300 shadow-2xs'
                          : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                        extras[ex] ? 'bg-[#005FAE] border-[#005FAE] text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {extras[ex] && <LucideIcon name="Check" size={14} />}
                      </div>
                      <span>{t.extras[ex][lang]}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Live Estimate Display Card */}
            <div className="lg:col-span-5 sticky top-24">
              <div className="glass-card-dark p-8 text-white space-y-6 shadow-2xl relative overflow-hidden bg-gradient-to-br from-[#1E3A8A] to-[#005FAE]">
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#1EB5E9]/20 rounded-full blur-2xl pointer-events-none" />
                
                <div className="space-y-2 text-center pb-6 border-b border-white/15">
                  <span className="text-xs font-bold text-[#7CCEEB] uppercase tracking-widest">
                    {t.estPrice[lang]}
                  </span>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl sm:text-6xl font-black tracking-tight text-white">
                      €{finalEstimatedPrice}
                    </span>
                    <span className="text-sm font-bold text-blue-200">
                      {t.perVisit[lang]}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 text-xs text-blue-100">
                  <div className="flex justify-between">
                    <span>{lang === 'en' ? 'Property:' : 'Bien :'}</span>
                    <span className="font-bold text-white">{t.types[propType][lang]} ({sqm}m²)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{lang === 'en' ? 'Frequency:' : 'Fréquence :'}</span>
                    <span className="font-bold text-white">{t.freq[freq][lang]}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{lang === 'en' ? 'Included Eco Supplies:' : 'Produits Écolos Inclus :'}</span>
                    <span className="font-bold text-emerald-300">{lang === 'en' ? 'FREE' : 'GRATUIT'}</span>
                  </div>
                </div>

                <button
                  onClick={handleBook}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#1EB5E9] to-[#7CCEEB] text-[#1E3A8A] font-black text-base shadow-lg shadow-sky-400/25 hover:shadow-xl hover:scale-102 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <LucideIcon name="CalendarCheck" size={20} />
                  <span>{t.bookThisEst[lang]}</span>
                </button>

                <p className="text-[11px] text-blue-200 text-center leading-normal">
                  {t.note[lang]}
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
