import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Logo } from './Logo';
import { LucideIcon } from './LucideIcon';

interface FooterProps {
  lang: Language;
  setLang: (lang: Language) => void;
  onRequestQuote: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, setLang, onRequestQuote }) => {
  const t = TRANSLATIONS.footer;

  const scrollTo = (id: string) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const elem = document.getElementById(id);
    if (elem) {
      const top = elem.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-6">
            <div onClick={() => scrollTo('home')}>
              <Logo variant="light" />
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              {t.tagline[lang]}
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/people/BH-Clean-Services-Luxembourg/61556019361469/"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-white/10 hover:bg-[#005FAE] text-white transition-colors"
                title="Facebook"
              >
                <svg className="w-5 h-5 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              <a
                href="tel:+352661036886"
                className="p-3 rounded-xl bg-white/10 hover:bg-[#005FAE] text-white transition-colors"
                title="Call Us"
              >
                <LucideIcon name="PhoneCall" size={20} />
              </a>

              <a
                href="mailto:info@bhcleanservices.lu"
                className="p-3 rounded-xl bg-white/10 hover:bg-[#005FAE] text-white transition-colors"
                title="Email Us"
              >
                <LucideIcon name="Mail" size={20} />
              </a>
            </div>
          </div>

          {/* Navigation Links Col */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">{t.quickLinks[lang]}</h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li><button onClick={() => scrollTo('about')} className="hover:text-sky-400 transition-colors cursor-pointer">{TRANSLATIONS.nav.about[lang]}</button></li>
              <li><button onClick={() => scrollTo('services')} className="hover:text-sky-400 transition-colors cursor-pointer">{TRANSLATIONS.nav.services[lang]}</button></li>
              <li><button onClick={() => scrollTo('calculator')} className="hover:text-sky-400 transition-colors cursor-pointer">{TRANSLATIONS.nav.calculator[lang]}</button></li>
              <li><button onClick={() => scrollTo('areas')} className="hover:text-sky-400 transition-colors cursor-pointer">{TRANSLATIONS.nav.areas[lang]}</button></li>
              <li><button onClick={() => scrollTo('faq')} className="hover:text-sky-400 transition-colors cursor-pointer">{TRANSLATIONS.nav.faq[lang]}</button></li>
              <li><button onClick={() => scrollTo('contact')} className="hover:text-sky-400 transition-colors cursor-pointer">{TRANSLATIONS.nav.contact[lang]}</button></li>
            </ul>
          </div>

          {/* Top Services Col */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">{t.servicesTitle[lang]}</h4>
            <ul className="space-y-2.5 text-xs font-medium text-slate-400">
              <li><button onClick={() => { scrollTo('services'); }} className="hover:text-white cursor-pointer">Residential Cleaning</button></li>
              <li><button onClick={() => { scrollTo('services'); }} className="hover:text-white cursor-pointer">Office & Commercial</button></li>
              <li><button onClick={() => { scrollTo('services'); }} className="hover:text-white cursor-pointer">Window Cleaning</button></li>
              <li><button onClick={() => { scrollTo('services'); }} className="hover:text-white cursor-pointer">Move-in / Move-out</button></li>
              <li><button onClick={() => { scrollTo('services'); }} className="hover:text-white cursor-pointer">High-Pressure Washing</button></li>
            </ul>
          </div>

          {/* Contact Direct Col */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">{t.legalTitle[lang]}</h4>
            <div className="space-y-3 text-xs text-slate-400">
              <p className="flex items-center gap-2"><LucideIcon name="MapPin" size={14} className="text-[#1EB5E9] shrink-0" /><span>Junglinster, Luxembourg</span></p>
              <p className="flex items-center gap-2"><LucideIcon name="Phone" size={14} className="text-[#1EB5E9] shrink-0" /><span>+352 661 036 886</span></p>
              <p className="flex items-center gap-2"><LucideIcon name="Mail" size={14} className="text-[#1EB5E9] shrink-0" /><span className="break-all">info@bhcleanservices.lu</span></p>
            </div>
            <button
              onClick={onRequestQuote}
              className="mt-2 w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#005FAE] to-[#1EB5E9] text-white font-bold text-xs shadow-md cursor-pointer hover:opacity-90 transition-opacity"
            >
              ⚡ {lang === 'en' ? 'Get Instant Quote' : 'Devis Instantané'}
            </button>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div className="flex gap-6">
            <span>© 2026 BH Clean Services</span>
            <span>{t.privacy[lang]}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
              className="px-3 py-1 rounded-md bg-slate-800 text-slate-300 font-bold hover:text-white transition-colors"
            >
              🌐 {lang === 'en' ? 'Français' : 'English'}
            </button>
            <span>{t.madeWith[lang]}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
