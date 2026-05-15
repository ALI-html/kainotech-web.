import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: { ar: string; en: string };
  rating: number;
}

export default function Testimonials() {
  const { language, t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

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

  const testimonials: Testimonial[] = [
    {
      name: language === 'ar' ? 'أحمد محمد' : 'Ahmad Mohammed',
      role: language === 'ar' ? 'مدير تقنية المعلومات' : 'IT Director',
      company: language === 'ar' ? 'شركة الرافدين' : 'Al-Rafidain Corp',
      text: {
        ar: 'فريق الخطوات البابلية قام بتأمين شبكتنا بالكامل باحترافية عالية. خدمتهم ممتازة والاستجابة سريعة جداً.',
        en: 'The Babylonian Steps team secured our entire network with the highest professionalism. Excellent service and very fast response.',
      },
      rating: 5,
    },
    {
      name: language === 'ar' ? 'ليلى حسين' : 'Layla Hussein',
      role: language === 'ar' ? 'مديرة الأمن السيبراني' : 'Cybersecurity Manager',
      company: language === 'ar' ? 'بنك بغداد' : 'Baghdad Bank',
      text: {
        ar: 'اختبار الاختراق الذي قاموا به كشف عن ثغرات لم نكن نعلم بوجودها. أنصح بهم بشدة.',
        en: 'The penetration testing they conducted revealed vulnerabilities we didn\'t know existed. I highly recommend them.',
      },
      rating: 5,
    },
    {
      name: language === 'ar' ? 'علي كريم' : 'Ali Kareem',
      role: language === 'ar' ? 'المدير التنفيذي' : 'CEO',
      company: language === 'ar' ? 'مجموعة الرافدين' : 'Al-Rafidain Group',
      text: {
        ar: 'نظام المراقبة والكاميرات الذي ثبتوه كان ممتازاً. جودة الصورة رائعة والدعم الفني متواصل.',
        en: 'The surveillance and camera system they installed was excellent. Image quality is superb and technical support is ongoing.',
      },
      rating: 5,
    },
    {
      name: language === 'ar' ? 'سارة جمال' : 'Sara Jamal',
      role: language === 'ar' ? 'مديرة الموارد البشرية' : 'HR Manager',
      company: language === 'ar' ? 'شركة دجلة' : 'Dijla Company',
      text: {
        ar: 'نظام الحضور البيومتري غيّر طريقة إدارتنا للموظفين. دقيق وسهل الاستخدام. شكراً للخطوات البابلية.',
        en: 'The biometric attendance system changed how we manage employees. Accurate and easy to use. Thanks to Babylonian Steps.',
      },
      rating: 5,
    },
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-32 bg-[#0D1B2A]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent" />

      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className={`
          text-center mb-16 transition-all duration-1000
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
        `}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/5">
            <Quote className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-sm text-[#C9A84C] font-medium">{t('testimonials_subtitle')}</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-[#E8E4DC] ${
            language === 'ar' ? 'font-ar' : 'font-en'
          }`}>
            {t('testimonials_title')}
          </h2>
        </div>

        {/* Carousel */}
        <div className={`
          max-w-4xl mx-auto transition-all duration-700 delay-200
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
        `}>
          <div className="relative">
            {/* Main Card */}
            <div className="relative p-8 lg:p-12 rounded-2xl bg-[#1B3A5C]/15 border border-[#C9A84C]/15 overflow-hidden">
              {/* Quote Icon Background */}
              <Quote className="absolute top-6 right-6 w-24 h-24 text-[#C9A84C]/5" />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonials[activeIndex].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#C9A84C] fill-[#C9A84C]" />
                ))}
              </div>

              {/* Text */}
              <p className={`text-lg lg:text-xl text-[#E8E4DC] leading-relaxed mb-8 ${
                language === 'ar' ? 'font-ar' : ''
              }`}>
                "{testimonials[activeIndex].text[language]}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/30 flex items-center justify-center">
                  <span className="text-lg font-bold text-[#C9A84C]">
                    {testimonials[activeIndex].name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-bold text-[#E8E4DC]">{testimonials[activeIndex].name}</p>
                  <p className="text-sm text-[#8B9DAF]">
                    {testimonials[activeIndex].role} — {testimonials[activeIndex].company}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded-full border border-[#C9A84C]/30 flex items-center justify-center hover:bg-[#C9A84C]/10 transition-colors"
              >
                {language === 'ar' ? <ChevronRight className="w-5 h-5 text-[#C9A84C]" /> : <ChevronLeft className="w-5 h-5 text-[#C9A84C]" />}
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? 'bg-[#C9A84C] w-8'
                        : 'bg-[#C9A84C]/30 hover:bg-[#C9A84C]/50'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded-full border border-[#C9A84C]/30 flex items-center justify-center hover:bg-[#C9A84C]/10 transition-colors"
              >
                {language === 'ar' ? <ChevronLeft className="w-5 h-5 text-[#C9A84C]" /> : <ChevronRight className="w-5 h-5 text-[#C9A84C]" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
