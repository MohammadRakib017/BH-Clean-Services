import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LucideIcon } from './LucideIcon';

interface AboutProps {
  lang: Language;
}

export const About: React.FC<AboutProps> = ({ lang }) => {
  const t = TRANSLATIONS.about;

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#005FAE]/10 text-[#005FAE] text-xs font-bold tracking-widest uppercase">
              <LucideIcon name="Award" size={14} />
              <span>{t.sectionTag[lang]}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              {t.title[lang]}
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {t.desc1[lang]}
            </p>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {t.desc2[lang]}
            </p>

            {/* Checkmark Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4">
              {t.highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white/70 backdrop-blur-xs border border-white shadow-2xs">
                  <div className="p-1.5 rounded-lg bg-[#1EB5E9]/15 text-[#005FAE]">
                    <LucideIcon name="CheckCircle2" size={18} />
                  </div>
                  <span className="text-sm font-bold text-slate-800">{item[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Stats Card & Badge */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-8 relative overflow-hidden bg-gradient-to-br from-white/90 via-white/60 to-blue-50/50 shadow-xl border-white">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#1EB5E9]/20 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="text-xl font-bold text-[#1E3A8A] mb-6 flex items-center gap-2">
                <LucideIcon name="ShieldCheck" className="text-[#005FAE]" />
                <span>{lang === 'en' ? 'Luxembourg Quality Charter' : 'Charte Qualité Luxembourg'}</span>
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {t.stats.map((st, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-white/80 border border-slate-100 shadow-xs text-center flex flex-col justify-center">
                    <span className="text-3xl lg:text-4xl font-black text-[#005FAE] mb-1">{st.number}</span>
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">{st.label[lang]}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-xl bg-[#1E3A8A] text-white flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/10 text-[#7CCEEB]">
                  <LucideIcon name="MapPin" size={24} />
                </div>
                <div className="text-xs">
                  <p className="font-bold text-[#7CCEEB] uppercase tracking-wider">Junglinster • P6C9+GH</p>
                  <p className="text-slate-200">{lang === 'en' ? 'Central dispatch for all communes in Luxembourg' : 'Intervention centrale sur toutes les communes du Luxembourg'}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
