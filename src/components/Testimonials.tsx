import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LucideIcon } from './LucideIcon';

interface TestimonialsProps {
  lang: Language;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ lang }) => {
  const t = TRANSLATIONS.testimonials;

  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1EB5E9]/15 text-[#005FAE] text-xs font-bold tracking-widest uppercase">
            <LucideIcon name="ThumbsUp" size={14} />
            <span>{t.sectionTag[lang]}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            {t.title[lang]}
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.reviews.map((rev) => (
            <div
              key={rev.id}
              className="glass-card p-8 flex flex-col justify-between bg-white/75 border border-white hover:shadow-2xl hover:bg-white transition-all duration-300 relative"
            >
              {/* Quote Mark Watermark */}
              <div className="absolute top-4 right-6 text-7xl font-serif text-slate-100 pointer-events-none select-none">
                “
              </div>

              <div className="space-y-4 relative z-10">
                {/* Star Rating */}
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, si) => (
                    <LucideIcon key={si} name="Star" size={18} className="fill-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic">
                  "{rev.content[lang]}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="mt-8 pt-6 border-t border-slate-200/60 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#1EB5E9] text-white font-black flex items-center justify-center text-sm shadow-sm">
                    {rev.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{rev.name}</h4>
                    <p className="text-xs text-[#005FAE] font-semibold">{rev.role[lang]}</p>
                    <p className="text-[11px] text-slate-400">{rev.location}</p>
                  </div>
                </div>

                <span className="text-[11px] font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-md">
                  {rev.date}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
