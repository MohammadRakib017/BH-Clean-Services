import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LucideIcon } from './LucideIcon';

interface HeroProps {
  lang: Language;
  onRequestQuote: () => void;
  onContactClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onRequestQuote, onContactClick }) => {
  const t = TRANSLATIONS.hero;

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background Decorative Blur Orbs */}
      <div className="absolute top-16 right-[5%] w-72 h-72 md:w-96 md:h-96 bg-[#7CCEEB]/30 rounded-full blur-3xl pointer-events-none animate-pulse duration-1000" />
      <div className="absolute -bottom-10 left-[10%] w-80 h-80 bg-[#1EB5E9]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Main Hero Glass Card */}
          <div className="lg:col-span-7 glass-card p-8 sm:p-12 md:p-14 relative overflow-hidden flex flex-col justify-center shadow-xl shadow-blue-900/5">
            {/* Top Rating Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1EB5E9]/15 text-[#005FAE] text-xs font-bold tracking-wider uppercase mb-6 w-fit border border-[#1EB5E9]/30">
              <LucideIcon name="Star" size={14} className="fill-[#005FAE]" />
              <span>{t.badge[lang]}</span>
            </div>

            {/* Bilingual Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] mb-6 blue-gradient-text">
              {t.title[lang]}
            </h1>

            {/* Bilingual Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl mb-8 leading-relaxed font-normal">
              {t.subtitle[lang]}
            </p>

            {/* CTA Button Cluster */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={onRequestQuote}
                className="btn-accent text-white px-8 py-4 rounded-2xl font-bold text-base sm:text-lg shadow-lg shadow-sky-500/25 flex items-center justify-center gap-3 group"
              >
                <LucideIcon name="Sparkles" size={20} className="group-hover:rotate-12 transition-transform" />
                <span>{t.btnQuote[lang]}</span>
              </button>
              
              <button
                onClick={onContactClick}
                className="bg-white/80 backdrop-blur-md border-2 border-slate-200/80 text-[#1E3A8A] px-8 py-4 rounded-2xl font-bold text-base sm:text-lg hover:bg-white hover:border-[#005FAE] transition-all flex items-center justify-center gap-2"
              >
                <LucideIcon name="Mail" size={18} />
                <span>{t.btnContact[lang]}</span>
              </button>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-6 border-t border-slate-200/60 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2.5 text-xs font-bold text-slate-700">
                <div className="p-1 rounded-full bg-emerald-100 text-emerald-700">
                  <LucideIcon name="Leaf" size={14} />
                </div>
                <span>{t.trust1[lang]}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-bold text-slate-700">
                <div className="p-1 rounded-full bg-blue-100 text-[#005FAE]">
                  <LucideIcon name="ShieldCheck" size={14} />
                </div>
                <span>{t.trust2[lang]}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-bold text-slate-700">
                <div className="p-1 rounded-full bg-sky-100 text-sky-700">
                  <LucideIcon name="Clock" size={14} />
                </div>
                <span>{t.trust3[lang]}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Collage & Direct Hotline Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Top Bento Image Card */}
            <div className="glass-card p-4 sm:p-6 relative group overflow-hidden shadow-xl">
              <div className="aspect-16/10 rounded-2xl overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
                  alt="Spotless luxury home interior Luxembourg"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A8A]/60 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="px-2.5 py-1 rounded-md bg-white/20 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider mb-1.5 inline-block">
                    {lang === 'en' ? 'Luxembourg City & Junglinster' : 'Luxembourg-Ville & Junglinster'}
                  </span>
                  <p className="text-sm sm:text-base font-bold drop-shadow">
                    {lang === 'en' ? 'Impeccable standards for homes & corporate offices' : 'Standards irréprochables pour particuliers & bureaux'}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-5 flex flex-col justify-center hover:bg-white/80 transition-all">
                <span className="text-3xl font-black text-[#005FAE] mb-1">500+</span>
                <span className="text-xs font-bold text-slate-600">
                  {lang === 'en' ? 'Regular Clients' : 'Clients Réguliers'}
                </span>
              </div>
              <div className="glass-card p-5 flex flex-col justify-center hover:bg-white/80 transition-all">
                <span className="text-3xl font-black text-[#1EB5E9] mb-1">100%</span>
                <span className="text-xs font-bold text-slate-600">
                  {lang === 'en' ? 'Spotless Guarantee' : 'Garantie Propreté'}
                </span>
              </div>
            </div>

            {/* Direct Line Frosted Card (Dark Navy Accent) */}
            <div className="glass-card-dark p-6 bg-[#1E3A8A] text-white flex items-center justify-between shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3.5 rounded-2xl backdrop-blur-md text-[#7CCEEB]">
                  <LucideIcon name="PhoneCall" size={26} className="animate-pulse" />
                </div>
                <div>
                  <p className="text-[#7CCEEB] text-[10px] uppercase font-black tracking-[0.15em]">
                    {lang === 'en' ? 'Direct Hotline & WhatsApp' : 'Ligne Directe & WhatsApp'}
                  </p>
                  <a href="tel:+352661036886" className="text-xl sm:text-2xl font-black tracking-tight hover:text-sky-300 transition-colors">
                    +352 661 036 886
                  </a>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/15">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
                <span className="text-[11px] font-bold">
                  {lang === 'en' ? 'Available' : 'Disponible'}
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
