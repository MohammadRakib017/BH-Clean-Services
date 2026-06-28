import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LucideIcon } from './LucideIcon';

interface QuoteModalProps {
  lang: Language;
  onClose: () => void;
  initialService?: string;
  initialPrice?: number;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ lang, onClose, initialService, initialPrice }) => {
  const [service, setService] = useState(initialService || 'Residential Cleaning');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [property, setProperty] = useState('Apartment');
  const [sqm, setSqm] = useState('');
  const [msg, setMsg] = useState(initialPrice ? `Estimated budget reference: ~€${initialPrice}/visit.` : '');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="glass-card max-w-lg w-full p-6 sm:p-8 bg-white relative shadow-2xl border border-white space-y-6 max-h-[92vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
          aria-label="Close"
        >
          <LucideIcon name="X" size={20} />
        </button>

        <div className="flex items-center gap-3.5 border-b border-slate-100 pb-4">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-[#005FAE] to-[#1EB5E9] text-white shadow-md">
            <LucideIcon name="Sparkles" size={26} />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#005FAE]">
              BH Clean Services • Luxembourg
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              {lang === 'en' ? 'Express Free Quotation' : 'Devis Gratuit Express'}
            </h3>
          </div>
        </div>

        {done ? (
          <div className="py-8 text-center space-y-4 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
              <LucideIcon name="Check" size={36} />
            </div>
            <h4 className="text-2xl font-black text-slate-900">
              {lang === 'en' ? 'Request Confirmed!' : 'Demande Enregistrée !'}
            </h4>
            <p className="text-slate-600 text-sm">
              {lang === 'en'
                ? 'Thank you! Our Junglinster dispatch office will contact you via Phone or WhatsApp within 2 hours.'
                : 'Merci ! Notre bureau de Junglinster vous recontactera par téléphone ou WhatsApp sous 2 heures maximum.'}
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-8 py-3 rounded-xl bg-[#1E3A8A] text-white font-bold text-sm shadow-md"
            >
              {lang === 'en' ? 'Close Window' : 'Fermer la fenêtre'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {initialPrice && (
              <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-100 text-xs text-[#1E3A8A] flex items-center justify-between">
                <span>{lang === 'en' ? 'Online Calculator Estimate:' : 'Estimation Calculateur en Ligne :'}</span>
                <span className="font-extrabold text-sm text-[#005FAE]">~€{initialPrice}</span>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                {lang === 'en' ? 'Full Name *' : 'Nom Complet *'}
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder={lang === 'en' ? 'e.g. Marc Thill' : 'ex: Marc Thill'}
                className="w-full p-3 glass-input text-sm text-slate-800"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  {lang === 'en' ? 'Phone / WhatsApp *' : 'Téléphone *'}
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+352 ..."
                  className="w-full p-3 glass-input text-sm text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  {lang === 'en' ? 'Email *' : 'E-mail *'}
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@mail.lu"
                  className="w-full p-3 glass-input text-sm text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  {lang === 'en' ? 'Service Required' : 'Prestation'}
                </label>
                <select
                  value={service}
                  onChange={e => setService(e.target.value)}
                  className="w-full p-3 glass-input text-xs font-bold text-slate-800 bg-white"
                >
                  <option value="Residential Cleaning">Residential Cleaning</option>
                  <option value="Office Cleaning">Office Cleaning</option>
                  <option value="Commercial Cleaning">Commercial Cleaning</option>
                  <option value="Window Cleaning">Window Cleaning</option>
                  <option value="Move-In / Move-Out Cleaning">Move-In / Move-Out</option>
                  <option value="High-Pressure Cleaning">High-Pressure Washing</option>
                  <option value="Post-Construction Cleaning">Post-Construction</option>
                  <option value="Staircase & Common Area">Staircase & Common Area</option>
                  <option value="Ironing Services">Ironing Services</option>
                  <option value="Building Maintenance">Building Maintenance</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  {lang === 'en' ? 'Approx. Size (m²)' : 'Surface (m²)'}
                </label>
                <input
                  type="number"
                  value={sqm}
                  onChange={e => setSqm(e.target.value)}
                  placeholder="100"
                  className="w-full p-3 glass-input text-sm text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                {lang === 'en' ? 'Message / Special Instructions' : 'Message / Instructions'}
              </label>
              <textarea
                rows={2}
                value={msg}
                onChange={e => setMsg(e.target.value)}
                placeholder={lang === 'en' ? 'Window counts, ironing hours...' : 'Nombre de vitres, heures repassage...'}
                className="w-full p-3 glass-input text-sm text-slate-800"
              />
            </div>

            <button
              disabled={submitting}
              type="submit"
              className="w-full py-4 rounded-2xl btn-accent text-white font-black text-sm shadow-lg shadow-sky-500/25 hover:scale-101 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {submitting ? (
                <span>{lang === 'en' ? 'Submitting...' : 'Transmission...'}</span>
              ) : (
                <>
                  <LucideIcon name="Sparkle" size={18} />
                  <span>{lang === 'en' ? 'Request Free Quote Now' : 'Demander mon devis gratuit'}</span>
                </>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
