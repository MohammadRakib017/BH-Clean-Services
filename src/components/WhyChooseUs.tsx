import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LucideIcon } from './LucideIcon';

interface WhyChooseUsProps {
  lang: Language;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ lang }) => {
  const t = TRANSLATIONS.whyChooseUs;

  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A] text-xs font-bold tracking-widest uppercase">
            <LucideIcon name="Award" size={14} />
            <span>{t.sectionTag[lang]}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            {t.title[lang]}
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.cards.map((card, idx) => (
            <div
              key={idx}
              className="glass-card p-8 flex flex-col justify-between group hover:bg-white/90 hover:shadow-2xl hover:shadow-blue-900/10 hover:-translate-y-1 transition-all duration-300 border border-white/80"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#005FAE] text-white flex items-center justify-center mb-6 shadow-md shadow-blue-900/20 group-hover:scale-110 transition-transform">
                  <LucideIcon name={card.icon} size={28} />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                  {card.title[lang]}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {card.desc[lang]}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-[#005FAE]">
                <span>{lang === 'en' ? 'Certified Quality' : 'Qualité Certifiée'}</span>
                <LucideIcon name="CheckCircle2" size={14} />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
