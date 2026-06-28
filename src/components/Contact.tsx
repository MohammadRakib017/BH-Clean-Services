import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LucideIcon } from './LucideIcon';

interface ContactProps {
  lang: Language;
  preselectedService?: string;
  prefilledPrice?: number;
}

export const Contact: React.FC<ContactProps> = ({ lang, preselectedService, prefilledPrice }) => {
  const t = TRANSLATIONS.contact;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceRequired: preselectedService || 'Residential Cleaning',
    preferredDate: '',
    propertyType: 'Apartment',
    sqm: '',
    message: prefilledPrice ? `Online estimate reference: ~€${prefilledPrice}/visit.` : ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1EB5E9]/15 text-[#005FAE] text-xs font-bold tracking-widest uppercase">
            <LucideIcon name="Send" size={14} />
            <span>{t.sectionTag[lang]}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            {t.title[lang]}
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Info & Facebook */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card-dark p-8 sm:p-10 text-white space-y-8 bg-gradient-to-br from-[#1E3A8A] via-[#005FAE] to-[#1E3A8A] shadow-2xl">
              <h3 className="text-2xl font-black tracking-tight border-b border-white/20 pb-4">
                {t.infoTitle[lang]}
              </h3>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-white/10 text-[#7CCEEB] shrink-0">
                    <LucideIcon name="PhoneCall" size={24} />
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase text-blue-200 tracking-wider">
                      {t.phoneLabel[lang]}
                    </p>
                    <a href="tel:+352661036886" className="text-xl font-bold tracking-tight hover:text-sky-300 transition-colors">
                      +352 661 036 886
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-white/10 text-[#7CCEEB] shrink-0">
                    <LucideIcon name="Mail" size={24} />
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase text-blue-200 tracking-wider">
                      {t.emailLabel[lang]}
                    </p>
                    <a href="mailto:info@bhcleanservices.lu" className="text-base sm:text-lg font-bold hover:text-sky-300 transition-colors break-all">
                      info@bhcleanservices.lu
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-white/10 text-[#7CCEEB] shrink-0">
                    <LucideIcon name="MapPin" size={24} />
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase text-blue-200 tracking-wider">
                      {t.addressLabel[lang]}
                    </p>
                    <p className="text-base font-bold leading-snug">
                      P6C9+GH, Junglinster, Luxembourg
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-white/10 text-[#7CCEEB] shrink-0">
                    <LucideIcon name="Clock" size={24} />
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase text-blue-200 tracking-wider">
                      {t.hoursLabel[lang]}
                    </p>
                    <p className="text-sm font-semibold text-slate-200 leading-snug">
                      {t.hoursVal[lang]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Facebook Button */}
              <div className="pt-4">
                <a
                  href="https://www.facebook.com/people/BH-Clean-Services-Luxembourg/61556019361469/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-4 px-6 rounded-2xl bg-white text-[#1E3A8A] font-bold text-sm shadow-lg hover:bg-sky-50 transition-all flex items-center justify-center gap-3 group"
                >
                  <svg className="w-5 h-5 fill-[#005FAE] group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span>{t.facebookBtn[lang]}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Conversion Quotation Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-8 sm:p-10 bg-white/90 shadow-2xl border border-white">
              
              <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center justify-between">
                <span>{t.formTitle[lang]}</span>
                <span className="text-xs px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                  {lang === 'en' ? 'Free Estimate' : 'Devis Gratuit'}
                </span>
              </h3>

              {submitted ? (
                <div className="p-8 rounded-3xl bg-emerald-50 border-2 border-emerald-300 text-center space-y-4 animate-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
                    <LucideIcon name="Check" size={36} />
                  </div>
                  <h4 className="text-2xl font-black text-slate-900">
                    {lang === 'en' ? 'Quote Request Sent!' : 'Demande Envoyée !'}
                  </h4>
                  <p className="text-slate-700 text-base max-w-md mx-auto">
                    {t.successMsg[lang]}
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData(prev => ({ ...prev, message: '' }));
                    }}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-[#1E3A8A] text-white font-bold text-xs"
                  >
                    {lang === 'en' ? 'Send Another Request' : 'Envoyer une autre demande'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        {t.fields.name.label[lang]}
                      </label>
                      <input
                        required
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t.fields.name.place[lang]}
                        className="w-full p-3.5 glass-input text-sm text-slate-800 font-medium"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        {t.fields.phone.label[lang]}
                      </label>
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={t.fields.phone.place[lang]}
                        className="w-full p-3.5 glass-input text-sm text-slate-800 font-medium"
                      />
                    </div>
                  </div>

                  {/* Email & Preferred Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        {t.fields.email.label[lang]}
                      </label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={t.fields.email.place[lang]}
                        className="w-full p-3.5 glass-input text-sm text-slate-800 font-medium"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        {t.fields.date.label[lang]}
                      </label>
                      <input
                        type="date"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        className="w-full p-3.5 glass-input text-sm text-slate-800 font-medium"
                      />
                    </div>
                  </div>

                  {/* Service & Property Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        {t.fields.service.label[lang]}
                      </label>
                      <select
                        name="serviceRequired"
                        value={formData.serviceRequired}
                        onChange={handleChange}
                        className="w-full p-3.5 glass-input text-sm text-slate-800 font-bold bg-white"
                      >
                        <option value="Residential Cleaning">Residential Cleaning</option>
                        <option value="Office Cleaning">Office Cleaning</option>
                        <option value="Commercial Cleaning">Commercial Cleaning</option>
                        <option value="Window Cleaning">Window Cleaning</option>
                        <option value="Move-In / Move-Out Cleaning">Move-In / Move-Out Cleaning</option>
                        <option value="High-Pressure Cleaning">High-Pressure Cleaning</option>
                        <option value="Post-Construction Cleaning">Post-Construction Cleaning</option>
                        <option value="Staircase & Common Area">Staircase & Common Area</option>
                        <option value="Ironing Services">Ironing Services</option>
                        <option value="Building Maintenance">Building Maintenance</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        {t.fields.property.label[lang]}
                      </label>
                      <select
                        name="propertyType"
                        value={formData.propertyType}
                        onChange={handleChange}
                        className="w-full p-3.5 glass-input text-sm text-slate-800 font-bold bg-white"
                      >
                        {t.fields.property.opts.map((opt, oi) => (
                          <option key={oi} value={opt.val}>{opt[lang]}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Size Sqm */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      {t.fields.sqm.label[lang]}
                    </label>
                    <input
                      type="number"
                      name="sqm"
                      value={formData.sqm}
                      onChange={handleChange}
                      placeholder={t.fields.sqm.place[lang]}
                      className="w-full p-3.5 glass-input text-sm text-slate-800 font-medium"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      {t.fields.message.label[lang]}
                    </label>
                    <textarea
                      rows={3}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t.fields.message.place[lang]}
                      className="w-full p-3.5 glass-input text-sm text-slate-800 font-medium"
                    />
                  </div>

                  <button
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full py-4 px-8 rounded-2xl btn-premium text-white font-black text-base shadow-xl shadow-blue-900/20 hover:scale-101 transition-all cursor-pointer flex items-center justify-center gap-3 disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <>
                        <LucideIcon name="Globe" className="animate-spin" size={20} />
                        <span>{t.submitting[lang]}</span>
                      </>
                    ) : (
                      <>
                        <LucideIcon name="Sparkles" size={20} />
                        <span>{t.submitBtn[lang]}</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-slate-400 font-medium">
                    🔒 {lang === 'en' ? 'Your personal data is protected under EU GDPR Luxembourg.' : 'Vos données sont protégées par le RGPD européen.'}
                  </p>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
