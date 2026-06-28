import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LucideIcon } from './LucideIcon';

interface IndustriesProps {
  lang: Language;
}

export const Industries: React.FC<IndustriesProps> = ({ lang }) => {
  const t = TRANSLATIONS.industries;

  return (
    <section className="py-20 relative bg-gradient-to-b from-transparent via-slate-100/50 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A] text-xs font-bold tracking-widest uppercase">
            <LucideIcon name="Building2" size={14} />
            <span>{t.sectionTag[lang]}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            {t.title[lang]}
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* 8 Bento Industry Items */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {t.items.map((item, idx) => (
            <div
              key={idx}
              className="glass-card p-6 flex flex-col items-center text-center justify-center gap-4 bg-white/80 border border-white hover:bg-white hover:scale-103 hover:shadow-xl hover:border-[#1EB5E9] transition-all group"
            >
              <div className="p-4 rounded-2xl bg-blue-50 text-[#005FAE] group-hover:bg-[#005FAE] group-hover:text-white transition-colors duration-300 shadow-xs">
                <LucideIcon name={item.icon} size={28} />
              </div>

              <span className="font-extrabold text-sm sm:text-base text-slate-800 tracking-tight">
                {item[lang]}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
