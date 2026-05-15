import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Shield, Clock, Award, Headphones, CheckCircle } from 'lucide-react';

export default function WhyChooseUs() {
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
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: '500+', label: t('why_stat1'), icon: Shield },
    { value: '99.9%', label: t('why_stat2'), icon: Clock },
    { value: '24/7', label: t('why_stat3'), icon: Clock },
  ];

  const features = [
    { key: 'why_feature1', icon: Award },
    { key: 'why_feature2', icon: Shield },
    { key: 'why_feature3', icon: Headphones },
    { key: 'why_feature4', icon: CheckCircle },
  ];

  const certifications = ['MikroTik', 'Cisco', 'Fortinet'];

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-32 bg-[#0D1B2A]">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent" />

      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className={`
          text-center mb-16 transition-all duration-1000
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
        `}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/5">
            <Award className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-sm text-[#C9A84C] font-medium">
              {language === 'ar' ? 'ثقة تُبنى على نتائج' : 'Trust Built on Results'}
            </span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-[#E8E4DC] mb-4 ${
            language === 'ar' ? 'font-ar' : 'font-en'
          }`}>
            {t('why_title')}
          </h2>
          <p className="text-[#8B9DAF] text-lg max-w-2xl mx-auto">
            {t('why_subtitle')}
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`
                relative p-6 rounded-2xl text-center border transition-all duration-500
                bg-[#1B3A5C]/20 border-[#C9A84C]/15
                hover:border-[#C9A84C]/30 hover:bg-[#1B3A5C]/30 hover:-translate-y-1
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              `}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <stat.icon className="w-8 h-8 text-[#C9A84C] mx-auto mb-3" />
              <p className="text-3xl lg:text-4xl font-bold text-gradient-gold mb-1">{stat.value}</p>
              <p className="text-sm text-[#8B9DAF]">{stat.label}</p>

              {/* Corner Accent */}
              <div className={`absolute top-0 ${direction === 'rtl' ? 'right-0' : 'left-0'} w-8 h-8 border-t-2 border-${direction === 'rtl' ? 'r' : 'l'}-2 border-[#C9A84C]/30 rounded-tl-none rounded-tr-lg`} 
                style={{ borderRadius: direction === 'rtl' ? '0 0 0 8px' : '0 0 8px 0' }} />
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`
                flex items-center gap-3 p-4 rounded-xl transition-all duration-500
                bg-[#1B3A5C]/10 border border-[#C9A84C]/10
                hover:border-[#C9A84C]/25 hover:bg-[#1B3A5C]/20
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              `}
              style={{ transitionDelay: `${500 + index * 100}ms` }}
            >
              <div className="w-10 h-10 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-5 h-5 text-[#C9A84C]" />
              </div>
              <span className={`text-sm text-[#E8E4DC] font-medium ${language === 'ar' ? 'font-ar' : ''}`}>
                {t(feature.key)}
              </span>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className={`
          text-center transition-all duration-700 delay-700
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
        `}>
          <p className="text-sm text-[#8B9DAF] mb-4">
            {language === 'ar' ? 'شهادات وشركاء موثوقين' : 'Trusted Certifications & Partners'}
          </p>
          <div className="flex justify-center gap-6 flex-wrap">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="px-6 py-3 rounded-lg bg-[#1B3A5C]/20 border border-[#C9A84C]/15 hover:border-[#C9A84C]/30 transition-all"
              >
                <span className="text-sm font-semibold text-[#C9A84C]">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
