import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Logo } from './Logo';
import { LucideIcon } from './LucideIcon';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  onRequestQuote: (serviceId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, onRequestQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS.nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const elem = document.getElementById(id);
    if (elem) {
      const offset = 80;
      const top = elem.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'fr' : 'en');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-blue-900/5 py-3 border-b border-gray-100'
          : 'bg-white/80 backdrop-blur-sm py-4 md:py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div onClick={() => scrollToSection('home')}>
            <Logo />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            <button
              onClick={() => scrollToSection('home')}
              className="text-sm font-semibold text-gray-700 hover:text-[#005FAE] transition-colors cursor-pointer"
            >
              {t.home[lang]}
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-sm font-semibold text-gray-700 hover:text-[#005FAE] transition-colors cursor-pointer"
            >
              {t.about[lang]}
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-sm font-semibold text-gray-700 hover:text-[#005FAE] transition-colors cursor-pointer"
            >
              {t.services[lang]}
            </button>
            <button
              onClick={() => scrollToSection('calculator')}
              className="text-sm font-semibold text-gray-700 hover:text-[#005FAE] transition-colors cursor-pointer"
            >
              {t.calculator[lang]}
            </button>
            <button
              onClick={() => scrollToSection('areas')}
              className="text-sm font-semibold text-gray-700 hover:text-[#005FAE] transition-colors cursor-pointer"
            >
              {t.areas[lang]}
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-sm font-semibold text-gray-700 hover:text-[#005FAE] transition-colors cursor-pointer"
            >
              {t.faq[lang]}
            </button>
          </nav>

          {/* Desktop Action Cluster */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Click to Call */}
            <a
              href="tel:+352661036886"
              className="flex items-center gap-2 text-xs font-bold text-[#1E3A8A] bg-blue-50 px-3.5 py-2 rounded-full border border-blue-100 hover:bg-blue-100 transition-all shadow-xs"
            >
              <LucideIcon name="PhoneCall" size={14} className="text-[#005FAE] animate-bounce" />
              <span>+352 661 036 886</span>
            </a>

            {/* Language Switcher Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs transition-colors cursor-pointer border border-gray-200 shadow-2xs"
              title={lang === 'en' ? 'Passer en Français' : 'Switch to English'}
              aria-label="Language Switcher"
            >
              <span className="text-sm">{lang === 'en' ? '🇬🇧' : '🇫🇷'}</span>
              <span className="uppercase tracking-wider">{lang === 'en' ? 'EN' : 'FR'}</span>
            </button>

            {/* CTA Button */}
            <button
              onClick={() => onRequestQuote()}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#005FAE] to-[#1EB5E9] text-white font-bold text-sm shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-blue-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer flex items-center gap-2"
            >
              <LucideIcon name="Sparkle" size={16} />
              <span>{t.quoteBtn[lang]}</span>
            </button>
          </div>

          {/* Mobile Menu & Lang Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="tel:+352661036886"
              className="p-2 rounded-lg bg-blue-50 text-[#005FAE] border border-blue-100"
              aria-label="Call Now"
            >
              <LucideIcon name="PhoneCall" size={18} />
            </a>

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gray-100 text-gray-800 font-bold text-xs border border-gray-200"
            >
              <span>{lang === 'en' ? '🇬🇧' : '🇫🇷'}</span>
              <span>{lang === 'en' ? 'EN' : 'FR'}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-700 hover:text-[#1E3A8A] focus:outline-none"
              aria-label="Menu"
            >
              <LucideIcon name={mobileMenuOpen ? 'X' : 'Menu'} size={26} />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-gray-100 pb-5 space-y-3 bg-white rounded-2xl p-4 shadow-xl shadow-blue-900/10 border border-gray-100 animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => scrollToSection('home')}
                className="text-left px-4 py-2.5 rounded-xl font-semibold text-gray-700 hover:bg-blue-50 hover:text-[#005FAE]"
              >
                {t.home[lang]}
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-left px-4 py-2.5 rounded-xl font-semibold text-gray-700 hover:bg-blue-50 hover:text-[#005FAE]"
              >
                {t.about[lang]}
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-left px-4 py-2.5 rounded-xl font-semibold text-gray-700 hover:bg-blue-50 hover:text-[#005FAE]"
              >
                {t.services[lang]}
              </button>
              <button
                onClick={() => scrollToSection('calculator')}
                className="text-left px-4 py-2.5 rounded-xl font-semibold text-gray-700 hover:bg-blue-50 hover:text-[#005FAE]"
              >
                {t.calculator[lang]}
              </button>
              <button
                onClick={() => scrollToSection('areas')}
                className="text-left px-4 py-2.5 rounded-xl font-semibold text-gray-700 hover:bg-blue-50 hover:text-[#005FAE]"
              >
                {t.areas[lang]}
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="text-left px-4 py-2.5 rounded-xl font-semibold text-gray-700 hover:bg-blue-50 hover:text-[#005FAE]"
              >
                {t.faq[lang]}
              </button>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestQuote();
                }}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#005FAE] to-[#1EB5E9] text-white font-bold text-center shadow-md shadow-blue-500/25 flex items-center justify-center gap-2"
              >
                <LucideIcon name="Sparkle" size={18} />
                <span>{t.quoteBtn[lang]}</span>
              </button>
            </div>
            
            <div className="text-center pt-1">
              <a
                href="tel:+352661036886"
                className="text-xs font-bold text-gray-500 hover:text-[#1E3A8A] flex items-center justify-center gap-1.5"
              >
                <LucideIcon name="Phone" size={14} />
                <span>+352 661 036 886</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
