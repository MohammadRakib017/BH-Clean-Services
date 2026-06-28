import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LucideIcon } from './LucideIcon';

interface ServiceAreasProps {
  lang: Language;
}

export const ServiceAreas: React.FC<ServiceAreasProps> = ({ lang }) => {
  const t = TRANSLATIONS.serviceAreas;

  return (
    <section id="areas" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: List of Municipalities */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1EB5E9]/15 text-[#005FAE] text-xs font-bold tracking-widest uppercase">
              <LucideIcon name="MapPin" size={14} />
              <span>{t.sectionTag[lang]}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
              {t.title[lang]}
            </h2>

            <p className="text-slate-600 text-base sm:text-lg">
              {t.subtitle[lang]}
            </p>

            <div className="p-4 rounded-2xl bg-[#1E3A8A] text-white flex items-center gap-3 w-fit shadow-md">
              <LucideIcon name="Globe" className="text-[#7CCEEB] animate-spin" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">{t.hqLabel[lang]}</span>
            </div>

            {/* Towns Chips */}
            <div className="flex flex-wrap gap-2.5 pt-4">
              {t.towns.map((twn, i) => (
                <span
                  key={i}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                    twn === 'Junglinster' || twn === 'Luxembourg City'
                      ? 'bg-gradient-to-r from-[#005FAE] to-[#1EB5E9] text-white border-transparent shadow-sm'
                      : 'bg-white/80 text-slate-800 border-slate-200 hover:bg-white hover:border-[#005FAE]'
                  }`}
                >
                  📍 {twn}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Embedded Google Map & Callout */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-4 relative overflow-hidden bg-white shadow-2xl border border-white">
              <div className="aspect-square sm:aspect-4/3 rounded-xl overflow-hidden relative border border-slate-100">
                <iframe
                  title="BH Clean Services Junglinster Luxembourg Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d41334.88764020921!2d6.2166!3d49.7166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4795451a660a9eeb%3A0x400d1d6d1056ef0!2sJunglinster%2C%20Luxembourg!5e0!3m2!1sen!2slu!4v1700000000000!5m2!1sen!2slu"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>

              <div className="mt-4 p-4 bg-slate-50 rounded-xl flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700">Junglinster P6C9+GH</span>
                <a
                  href="https://maps.google.com/?q=Junglinster,+Luxembourg"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#005FAE] font-bold hover:underline inline-flex items-center gap-1"
                >
                  <span>{lang === 'en' ? 'Open in Google Maps' : 'Ouvrir dans Maps'}</span>
                  <LucideIcon name="ExternalLink" size={12} />
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
