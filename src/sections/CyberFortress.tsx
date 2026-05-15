import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import {
  Shield, Lock, Eye, Monitor, GraduationCap,
  AlertTriangle, CheckCircle, ArrowRight
} from 'lucide-react';

export default function CyberFortress() {
  const { language, t, direction } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const cyberServices = [
    {
      key: 'cyber_pentest',
      icon: Shield,
      desc: language === 'ar'
        ? 'اختبار اختراق احترافي لكشف الثغرات الأمنية'
        : 'Professional penetration testing to uncover security vulnerabilities',
    },
    {
      key: 'cyber_soc',
      icon: Monitor,
      desc: language === 'ar'
        ? 'مراقبة أمنية على مدار الساعة'
        : '24/7 security operations center monitoring',
    },
    {
      key: 'cyber_edr',
      icon: Lock,
      desc: language === 'ar'
        ? 'الكشف عن التهديدات والاستجابة لها'
        : 'Endpoint threat detection and response',
    },
    {
      key: 'cyber_siem',
      icon: Eye,
      desc: language === 'ar'
        ? 'إدارة معلومات الأمان والأحداث'
        : 'Security information and event management',
    },
    {
      key: 'cyber_awareness',
      icon: GraduationCap,
      desc: language === 'ar'
        ? 'برامج توعية وتدريب الموظفين'
        : 'Employee security awareness training programs',
    },
  ];

  const benefits = [
    language === 'ar' ? 'حماية شاملة' : 'Comprehensive Protection',
    language === 'ar' ? 'كشف فوري' : 'Real-time Detection',
    language === 'ar' ? 'استجابة سريعة' : 'Rapid Response',
    language === 'ar' ? 'امتثال كامل' : 'Full Compliance',
  ];

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="cybersecurity"
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/cyber-fortress.jpg"
          alt="Cybersecurity Fortress"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B2A] via-[#0D1B2A]/85 to-[#0D1B2A]" />
      </div>

      {/* Animated Grid Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(201, 168, 76, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(201, 168, 76, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className={`
          text-center mb-16 transition-all duration-1000
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
        `}>
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/10 backdrop-blur-sm">
            <Lock className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-sm text-[#C9A84C] font-medium">
              {t('fortress_subtitle')}
            </span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 ${
            language === 'ar' ? 'font-ar' : 'font-en'
          }`}>
            <span className="text-gradient-gold">{t('fortress_title')}</span>
          </h2>
          <p className="text-[#8B9DAF] text-lg max-w-2xl mx-auto">
            {t('fortress_desc')}
          </p>
        </div>

        {/* Benefits Bar */}
        <div className={`
          flex flex-wrap justify-center gap-4 mb-12 transition-all duration-700 delay-200
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
        `}>
          {benefits.map((benefit, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1B3A5C]/50 border border-[#2D8A5E]/30"
            >
              <CheckCircle className="w-4 h-4 text-[#2D8A5E]" />
              <span className="text-sm text-[#E8E4DC]">{benefit}</span>
            </div>
          ))}
        </div>

        {/* Honeycomb Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {cyberServices.map((service, index) => (
            <div
              key={service.key}
              className={`
                group relative p-6 rounded-2xl border transition-all duration-500 cursor-pointer
                ${index === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}
                ${index === cyberServices.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}
                bg-[#1B3A5C]/20 border-[#C9A84C]/20
                hover:bg-[#1B3A5C]/40 hover:border-[#C9A84C]/50 hover:shadow-lg hover:shadow-[#C9A84C]/10
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              `}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
              onClick={scrollToContact}
            >
              {/* Hexagonal Icon Container */}
              <div className="relative mb-4">
                <div className="w-14 h-14 rounded-xl bg-[#C9A84C]/10 border border-[#C9A84C]/30 flex items-center justify-center group-hover:bg-[#C9A84C]/20 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-[#C9A84C]" />
                </div>
              </div>

              <h3 className={`text-xl font-bold text-[#E8E4DC] mb-2 ${
                language === 'ar' ? 'font-ar' : 'font-en'
              }`}>
                {t(service.key)}
              </h3>
              <p className="text-sm text-[#8B9DAF] leading-relaxed">{service.desc}</p>

              {/* Hover Arrow */}
              <div className={`
                absolute top-6 ${direction === 'rtl' ? 'left-6' : 'right-6'}
                opacity-0 group-hover:opacity-100 transition-opacity duration-300
              `}>
                <ArrowRight className={`w-5 h-5 text-[#C9A84C] ${direction === 'rtl' ? 'rotate-180' : ''}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Alert Banner */}
        <div className={`
          max-w-3xl mx-auto transition-all duration-700 delay-700
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
        `}>
          <div className="flex items-center gap-4 p-4 rounded-xl bg-[#A8233A]/10 border border-[#A8233A]/30">
            <AlertTriangle className="w-6 h-6 text-[#A8233A] flex-shrink-0" />
            <p className="text-sm text-[#E8E4DC]/80">
              {language === 'ar'
                ? 'التهديدات السيبرانية تتطور باستمرار. لا تنت حتى يكون فات الأوان.'
                : 'Cyber threats are constantly evolving. Don\'t wait until it\'s too late.'}
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className={`
          text-center mt-10 transition-all duration-700 delay-800
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
        `}>
          <button
            onClick={scrollToContact}
            className="inline-flex items-center gap-3 px-10 py-4 bg-[#C9A84C] text-[#0D1B2A] font-bold rounded-lg hover:bg-[#E8D5A3] transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#C9A84C]/25"
          >
            <Shield className="w-5 h-5" />
            {t('fortress_cta')}
          </button>
        </div>
      </div>
    </section>
  );
}
