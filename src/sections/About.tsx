import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Award, Users, Network } from 'lucide-react';

export default function About() {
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Award, value: '10+', label: t('about_stat1') },
    { icon: Users, value: '200+', label: t('about_stat2') },
    { icon: Network, value: '500+', label: t('about_stat3') },
  ];

  return (
    <section id="about" ref={sectionRef} className="relative py-20 lg:py-32 bg-[#0D1B2A]">
      {/* Decorative Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-[#C9A84C]/30" />

      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
          direction === 'rtl' ? 'lg:grid-flow-dense' : ''
        }`}>
          {/* Image Side */}
          <div className={`relative ${direction === 'rtl' ? 'lg:col-start-2' : ''}`}>
            <div className={`
              relative transition-all duration-1000
              ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
            `}>
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#1B3A5C]/30">
                <img
                  src="/images/ziggurat.jpg"
                  alt="Babylonian Ziggurat"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/40 to-transparent" />
              </div>

              {/* Floating Stats Card */}
              <div className={`absolute -bottom-6 ${direction === 'rtl' ? '-left-4' : '-right-4'} bg-[#1B3A5C]/90 backdrop-blur-md rounded-xl p-4 border border-[#C9A84C]/20 shadow-lg`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#C9A84C]/20 flex items-center justify-center">
                    <Award className="w-5 h-5 text-[#C9A84C]" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#C9A84C]">10+</p>
                    <p className="text-xs text-[#8B9DAF]">{t('about_stat1')}</p>
                  </div>
                </div>
              </div>

              {/* Decorative Border */}
              <div className={`absolute -top-4 ${direction === 'rtl' ? '-right-4' : '-left-4'} w-full h-full border-2 border-[#C9A84C]/20 rounded-2xl -z-10`} />
            </div>
          </div>

          {/* Content Side */}
          <div className={`
            transition-all duration-1000 delay-300
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
          `}>
            {/* Section Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/5">
              <span className="w-2 h-2 rounded-full bg-[#C9A84C]" />
              <span className="text-sm text-[#C9A84C] font-medium">{t('about_title')}</span>
            </div>

            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-[#E8E4DC] mb-6 leading-tight ${
              language === 'ar' ? 'font-ar' : 'font-en'
            }`}>
              {t('about_subtitle')}
            </h2>

            <div className="space-y-4 mb-8">
              <p className={`text-[#8B9DAF] leading-relaxed text-base lg:text-lg ${
                language === 'ar' ? 'font-ar' : ''
              }`}>
                {t('about_p1')}
              </p>
              <p className={`text-[#8B9DAF] leading-relaxed text-base lg:text-lg ${
                language === 'ar' ? 'font-ar' : ''
              }`}>
                {t('about_p2')}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-4 rounded-xl bg-[#1B3A5C]/30 border border-[#C9A84C]/10 hover:border-[#C9A84C]/30 transition-all duration-300"
                >
                  <stat.icon className="w-6 h-6 text-[#C9A84C] mx-auto mb-2" />
                  <p className="text-2xl font-bold text-[#E8E4DC]">{stat.value}</p>
                  <p className="text-xs text-[#8B9DAF] mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
