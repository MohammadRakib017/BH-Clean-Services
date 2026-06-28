import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LucideIcon } from './LucideIcon';

interface FAQProps {
  lang: Language;
}

export const FAQ: React.FC<FAQProps> = ({ lang }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = TRANSLATIONS.faq;

  const toggleAccordion = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="py-20 md:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#005FAE]/10 text-[#005FAE] text-xs font-bold tracking-widest uppercase">
            <LucideIcon name="HelpCircle" size={14} />
            <span>{t.sectionTag[lang]}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            {t.title[lang]}
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* Accordions List */}
        <div className="space-y-4">
          {t.items.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`glass-card overflow-hidden transition-all duration-300 border ${
                  isOpen
                    ? 'bg-white shadow-xl shadow-blue-900/10 border-[#1EB5E9]'
                    : 'bg-white/70 hover:bg-white/90 border-white'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-6 sm:p-7 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
                    {item.question[lang]}
                  </span>

                  <div className={`p-2 rounded-xl bg-slate-100 text-slate-700 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-[#005FAE] text-white' : ''
                  }`}>
                    <LucideIcon name="ChevronDown" size={18} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-7 sm:px-7 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-4 animate-in fade-in duration-200">
                    {item.answer[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-[#1E3A8A] to-[#005FAE] text-white text-center sm:flex sm:items-center sm:justify-between shadow-xl">
          <div className="text-left mb-6 sm:mb-0">
            <h3 className="text-xl font-bold mb-1">
              {lang === 'en' ? 'Still have specific questions?' : 'Vous avez encore des questions ?'}
            </h3>
            <p className="text-xs sm:text-sm text-blue-200">
              {lang === 'en' ? 'Our Junglinster team answers inquiries 6 days a week.' : 'Notre équipe à Junglinster vous répond 6 jours sur 7.'}
            </p>
          </div>
          <a
            href="mailto:info@bhcleanservices.lu"
            className="px-6 py-3.5 rounded-xl bg-white text-[#1E3A8A] font-bold text-sm hover:bg-sky-50 transition-colors inline-flex items-center gap-2 shrink-0 shadow-md"
          >
            <LucideIcon name="Mail" size={16} />
            <span>info@bhcleanservices.lu</span>
          </a>
        </div>

      </div>
    </section>
  );
};
