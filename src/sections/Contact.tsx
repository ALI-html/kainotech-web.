import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Phone, Mail, Send, CheckCircle, Loader2 } from 'lucide-react';

export default function Contact() {
  const { language, t, direction } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setFormSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const serviceOptions = [
    { value: '', label: language === 'ar' ? 'اختر الخدمة' : 'Select Service' },
    { value: 'infrastructure', label: t('cat_infrastructure') },
    { value: 'network', label: t('cat_network_systems') },
    { value: 'surveillance', label: t('cat_surveillance') },
    { value: 'safety', label: t('cat_safety') },
    { value: 'cybersecurity', label: t('cat_cybersecurity') },
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative py-20 lg:py-32 bg-[#0D1B2A]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent" />

      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className={`
          text-center mb-16 transition-all duration-1000
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
        `}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/5">
            <Mail className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-sm text-[#C9A84C] font-medium">
              {language === 'ar' ? 'نحن هنا لمساعدتك' : 'We Are Here to Help'}
            </span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-[#E8E4DC] mb-4 ${
            language === 'ar' ? 'font-ar' : 'font-en'
          }`}>
            {t('contact_title')}
          </h2>
          <p className="text-[#8B9DAF] text-lg max-w-xl mx-auto">
            {t('contact_subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className={`
            lg:col-span-2 space-y-6 transition-all duration-1000 delay-200
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
          `}>
            {/* Phone */}
            <div className="p-6 rounded-xl bg-[#1B3A5C]/15 border border-[#C9A84C]/10 hover:border-[#C9A84C]/25 transition-all">
              <div className={`flex items-center gap-4 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-[#C9A84C]" />
                </div>
                <div className={direction === 'rtl' ? 'text-right' : ''}>
                  <p className="text-sm text-[#8B9DAF] mb-1">{t('contact_phone')}</p>
                  <a href="tel:+9647714922012" className="text-lg font-bold text-[#E8E4DC] hover:text-[#C9A84C] transition-colors">
                    +964 771 492 2012
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="p-6 rounded-xl bg-[#1B3A5C]/15 border border-[#C9A84C]/10 hover:border-[#C9A84C]/25 transition-all">
              <div className={`flex items-center gap-4 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-[#C9A84C]" />
                </div>
                <div className={direction === 'rtl' ? 'text-right' : ''}>
                  <p className="text-sm text-[#8B9DAF] mb-1">{t('contact_email')}</p>
                  <a href="mailto:info@kainotech.net" className="text-lg font-bold text-[#E8E4DC] hover:text-[#C9A84C] transition-colors">
                    info@kainotech.net
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Contact Buttons */}
            <div className="flex flex-col gap-3 pt-4">
              <a
                href="tel:+9647714922012"
                className="flex items-center justify-center gap-3 px-6 py-4 bg-[#C9A84C] text-[#0D1B2A] font-bold rounded-lg hover:bg-[#E8D5A3] transition-all hover:scale-[1.02]"
              >
                <Phone className="w-5 h-5" />
                {language === 'ar' ? 'اتصل بنا مباشرة' : 'Call Us Directly'}
              </a>
              <a
                href="mailto:info@kainotech.net"
                className="flex items-center justify-center gap-3 px-6 py-4 border-2 border-[#C9A84C]/30 text-[#C9A84C] font-bold rounded-lg hover:bg-[#C9A84C]/10 hover:border-[#C9A84C] transition-all"
              >
                <Mail className="w-5 h-5" />
                {language === 'ar' ? 'أرسل بريد إلكتروني' : 'Send Email'}
              </a>
            </div>
          </div>

          {/* Form */}
          <div className={`
            lg:col-span-3 transition-all duration-1000 delay-400
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
          `}>
            <div className="p-6 lg:p-8 rounded-2xl bg-[#1B3A5C]/10 border border-[#C9A84C]/10">
              {formSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#2D8A5E]/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-[#2D8A5E]" />
                  </div>
                  <h3 className={`text-2xl font-bold text-[#E8E4DC] mb-2 ${language === 'ar' ? 'font-ar' : ''}`}>
                    {language === 'ar' ? 'تم الإرسال بنجاح!' : 'Sent Successfully!'}
                  </h3>
                  <p className="text-[#8B9DAF]">{t('contact_form_success')}</p>
                </div>
              ) : (
                <>
                  <h3 className={`text-xl font-bold text-[#E8E4DC] mb-6 ${language === 'ar' ? 'font-ar' : ''}`}>
                    {t('contact_form_title')}
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-[#8B9DAF] mb-2">
                          {t('contact_form_name')} *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg bg-[#0D1B2A] border border-[#C9A84C]/20 text-[#E8E4DC] placeholder-[#8B9DAF]/50 focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C] outline-none transition-all"
                          placeholder={language === 'ar' ? 'اسمك' : 'Your name'}
                          dir={direction}
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-[#8B9DAF] mb-2">
                          {t('contact_form_email')} *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg bg-[#0D1B2A] border border-[#C9A84C]/20 text-[#E8E4DC] placeholder-[#8B9DAF]/50 focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C] outline-none transition-all"
                          placeholder={language === 'ar' ? 'بريدك@مثال.com' : 'your@email.com'}
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-[#8B9DAF] mb-2">
                          {t('contact_form_phone')}
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg bg-[#0D1B2A] border border-[#C9A84C]/20 text-[#E8E4DC] placeholder-[#8B9DAF]/50 focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C] outline-none transition-all"
                          placeholder="+964 XXX XXX XXXX"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-[#8B9DAF] mb-2">
                          {t('contact_form_service')}
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg bg-[#0D1B2A] border border-[#C9A84C]/20 text-[#E8E4DC] focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C] outline-none transition-all appearance-none"
                        >
                          {serviceOptions.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-[#8B9DAF] mb-2">
                        {t('contact_form_message')} *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-[#0D1B2A] border border-[#C9A84C]/20 text-[#E8E4DC] placeholder-[#8B9DAF]/50 focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C] outline-none transition-all resize-none"
                        placeholder={language === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                        dir={direction}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-[#C9A84C] text-[#0D1B2A] font-bold rounded-lg hover:bg-[#E8D5A3] transition-all hover:shadow-lg hover:shadow-[#C9A84C]/25 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Send className="w-5 h-5" />
                      )}
                      {t('contact_form_submit')}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
