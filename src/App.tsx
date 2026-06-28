import { useState, useEffect } from 'react';
import { Language } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Calculator } from './components/Calculator';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { Testimonials } from './components/Testimonials';
import { Industries } from './components/Industries';
import { ServiceAreas } from './components/ServiceAreas';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedQuoteService, setSelectedQuoteService] = useState<string | undefined>(undefined);
  const [estimatedQuotePrice, setEstimatedQuotePrice] = useState<number | undefined>(undefined);

  // Update SEO Document Title and Language attribute dynamically when language switches
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === 'en'
      ? 'BH Clean Services | Professional Cleaning Company Luxembourg'
      : 'BH Clean Services | Entreprise de Nettoyage Professionnel Luxembourg';
  }, [lang]);

  const handleOpenQuoteModal = (serviceId?: string) => {
    setSelectedQuoteService(serviceId);
    setEstimatedQuotePrice(undefined);
    setQuoteModalOpen(true);
  };

  const handleBookFromCalculator = (est: { property: string; sqm: number; freq: string; price: number }) => {
    setSelectedQuoteService(`${est.property} (${est.freq})`);
    setEstimatedQuotePrice(est.price);
    setQuoteModalOpen(true);
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-mesh min-h-screen text-[#111111] font-sans selection:bg-[#7CCEEB] selection:text-[#1E3A8A]">
      
      {/* Sticky Navigation Header with Language Switcher */}
      <Navbar
        lang={lang}
        setLang={setLang}
        onRequestQuote={handleOpenQuoteModal}
      />

      {/* Hero Banner Section */}
      <main>
        <Hero
          lang={lang}
          onRequestQuote={() => handleOpenQuoteModal()}
          onContactClick={scrollToContact}
        />

        <About lang={lang} />

        <Services
          lang={lang}
          onRequestQuote={handleOpenQuoteModal}
        />

        <Calculator
          lang={lang}
          onBookWithEstimate={handleBookFromCalculator}
        />

        <WhyChooseUs lang={lang} />

        <HowItWorks
          lang={lang}
          onRequestQuote={() => handleOpenQuoteModal()}
        />

        <Industries lang={lang} />

        <Testimonials lang={lang} />

        <ServiceAreas lang={lang} />

        <FAQ lang={lang} />

        <Contact
          lang={lang}
          preselectedService={selectedQuoteService}
          prefilledPrice={estimatedQuotePrice}
        />
      </main>

      {/* Professional Footer */}
      <Footer
        lang={lang}
        setLang={setLang}
        onRequestQuote={() => handleOpenQuoteModal()}
      />

      {/* Everywhere Lead Capture Pop-up Modal */}
      {quoteModalOpen && (
        <QuoteModal
          lang={lang}
          onClose={() => setQuoteModalOpen(false)}
          initialService={selectedQuoteService}
          initialPrice={estimatedQuotePrice}
        />
      )}

    </div>
  );
}
