import React, { useState } from 'react';
import { Language } from '../types';
import { SERVICES } from '../data/services';
import { TRANSLATIONS } from '../data/translations';
import { LucideIcon } from './LucideIcon';

interface ServicesProps {
  lang: Language;
  onRequestQuote: (serviceId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ lang, onRequestQuote }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'residential' | 'commercial' | 'specialized'>('all');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const t = TRANSLATIONS.services;

  const filteredServices = activeFilter === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeFilter);

  const activeModalService = SERVICES.find(s => s.id === selectedServiceId);

  return (
    <section id="services" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1EB5E9]/15 text-[#005FAE] text-xs font-bold tracking-widest uppercase">
            <LucideIcon name="Sparkles" size={14} />
            <span>{t.sectionTag[lang]}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            {t.title[lang]}
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {[
              { id: 'all', label: t.filterAll[lang] },
              { id: 'residential', label: t.filterRes[lang] },
              { id: 'commercial', label: t.filterCom[lang] },
              { id: 'specialized', label: t.filterSpec[lang] }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-[#1E3A8A] text-white shadow-md shadow-blue-900/20 scale-105'
                    : 'bg-white/80 text-slate-700 hover:bg-white border border-slate-200/80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredServices.map((srv) => (
            <div
              key={srv.id}
              className="glass-card flex flex-col justify-between overflow-hidden group hover:shadow-2xl hover:shadow-blue-900/10 hover:border-[#1EB5E9]/50 transition-all duration-300 relative bg-white/70 backdrop-blur-md"
            >
              {srv.popular && (
                <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-gradient-to-r from-[#005FAE] to-[#1EB5E9] text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
                  {lang === 'en' ? 'Top Requested' : 'Plus Demandé'}
                </div>
              )}

              {/* Service Image Banner */}
              <div className="aspect-16/10 relative overflow-hidden bg-slate-100">
                <img
                  src={srv.image}
                  alt={srv.title[lang]}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-3 text-white">
                  <div className="p-2.5 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white">
                    <LucideIcon name={srv.iconName} size={22} />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight drop-shadow">{srv.title[lang]}</h3>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <p className="text-slate-600 text-sm leading-relaxed">
                  {srv.shortDesc[lang]}
                </p>

                {/* Features list bullet summary */}
                <ul className="space-y-2 border-t border-slate-200/60 pt-4">
                  {srv.features[lang].slice(0, 3).map((ft, fi) => (
                    <li key={fi} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                      <LucideIcon name="Check" size={14} className="text-[#005FAE] mt-0.5 shrink-0" />
                      <span>{ft}</span>
                    </li>
                  ))}
                </ul>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => setSelectedServiceId(srv.id)}
                    className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs text-center transition-colors cursor-pointer"
                  >
                    {t.learnMore[lang]}
                  </button>

                  <button
                    onClick={() => onRequestQuote(srv.id)}
                    className="py-2.5 px-3 rounded-xl btn-accent text-white font-bold text-xs text-center shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>{t.getQuote[lang]}</span>
                    <LucideIcon name="ArrowRight" size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Detail Overlay */}
        {activeModalService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 relative bg-white shadow-2xl space-y-6 border border-white">
              <button
                onClick={() => setSelectedServiceId(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                aria-label="Close"
              >
                <LucideIcon name="X" size={20} />
              </button>

              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-[#005FAE] text-white">
                  <LucideIcon name={activeModalService.iconName} size={28} />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#1EB5E9] uppercase tracking-wider">
                    {activeModalService.category} cleaning Luxembourg
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-slate-900">
                    {activeModalService.title[lang]}
                  </h3>
                </div>
              </div>

              <div className="aspect-16/9 rounded-xl overflow-hidden bg-slate-100">
                <img
                  src={activeModalService.image}
                  alt={activeModalService.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-slate-700 text-base leading-relaxed font-normal">
                {activeModalService.fullDesc[lang]}
              </p>

              <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100 space-y-3">
                <h4 className="font-bold text-sm text-[#1E3A8A] uppercase tracking-wider">
                  {lang === 'en' ? 'Included Checklist Features:' : 'Prestations Incluses au Cahier des Charges :'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeModalService.features[lang].map((ft, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-800">
                      <LucideIcon name="CheckCircle" size={16} className="text-[#005FAE]" />
                      <span>{ft}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  onClick={() => setSelectedServiceId(null)}
                  className="px-5 py-3 rounded-xl font-bold text-sm text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  {lang === 'en' ? 'Close' : 'Fermer'}
                </button>
                <button
                  onClick={() => {
                    const id = activeModalService.id;
                    setSelectedServiceId(null);
                    onRequestQuote(id);
                  }}
                  className="btn-accent text-white px-8 py-3 rounded-xl font-bold text-sm shadow-md cursor-pointer flex items-center gap-2"
                >
                  <LucideIcon name="Sparkles" size={16} />
                  <span>{lang === 'en' ? 'Request Quote for This Service' : 'Demander un devis pour ce service'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
