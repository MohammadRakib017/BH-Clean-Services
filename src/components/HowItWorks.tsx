import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LucideIcon } from './LucideIcon';

interface HowItWorksProps {
  lang: Language;
  onRequestQuote: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ lang, onRequestQuote }) => {
  const t = TRANSLATIONS.howItWorks;

  return (
    <section className="py-20 md:py-28 relative bg-gradient-to-b from-transparent via-blue-50/50 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#005FAE]/10 text-[#005FAE] text-xs font-bold tracking-widest uppercase">
            <LucideIcon name="Clock" size={14} />
            <span>{t.sectionTag[lang]}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            {t.title[lang]}
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* 4 Steps Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative">
          
          {/* Connector Dashed Line (Desktop) */}
          <div className="hidden lg:block absolute top-24 left-[15%] right-[15%] h-0.5 border-t-2 border-dashed border-sky-300 z-0 pointer-events-none" />

          {t.steps.map((st, i) => (
            <div
              key={i}
              className="glass-card p-8 text-center relative z-10 flex flex-col items-center justify-between bg-white/80 border border-white hover:shadow-xl transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#005FAE] to-[#1EB5E9] text-white font-black text-2xl flex items-center justify-center mb-6 shadow-lg shadow-sky-500/20 group-hover:scale-110 transition-transform">
                {st.step}
              </div>

              <div className="space-y-3 mb-6">
                <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
                  {st.title[lang]}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {st.desc[lang]}
                </p>
              </div>

              <div className="w-8 h-1 bg-gradient-to-r from-[#005FAE] to-[#1EB5E9] rounded-full opacity-60" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={onRequestQuote}
            className="btn-premium text-white px-8 py-4 rounded-2xl font-bold text-base shadow-lg shadow-blue-900/15 cursor-pointer inline-flex items-center gap-2"
          >
            <span>{lang === 'en' ? 'Start Step 1: Request Free Quote' : 'Étape 1 : Demander Votre Devis Gratuit'}</span>
            <LucideIcon name="ArrowRight" size={18} />
          </button>
        </div>

      </div>
    </section>
  );
};
