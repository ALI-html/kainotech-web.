import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Menu, X, Globe, Shield, Phone } from 'lucide-react';

export default function Navigation() {
  const { language, direction, toggleLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowEmergency(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { key: 'nav_services' as const, href: '#services' },
    { key: 'nav_cybersecurity' as const, href: '#cybersecurity' },
    { key: 'nav_about' as const, href: '#about' },
    { key: 'nav_contact' as const, href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0D1B2A]/95 backdrop-blur-md shadow-lg shadow-[#C9A84C]/5'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-2 lg:gap-3 group"
            >
              <Shield className="w-7 h-7 lg:w-8 lg:h-8 text-[#C9A84C] group-hover:scale-110 transition-transform" />
              <div className="flex flex-col">
                <span className={`font-bold text-base lg:text-lg text-[#E8E4DC] leading-tight ${language === 'ar' ? 'font-ar' : 'font-en'}`}>
                  {language === 'ar' ? 'الخطوات البابلية' : 'Babylonian Steps'}
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className={`hidden lg:flex items-center gap-8 ${direction === 'rtl' ? 'flex-row' : 'flex-row'}`}>
              {navLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className="text-sm text-[#E8E4DC]/80 hover:text-[#C9A84C] transition-colors duration-300 font-medium tracking-wide"
                >
                  {t(link.key)}
                </a>
              ))}

              {/* Language Switcher */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#C9A84C]/30 hover:border-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all duration-300"
              >
                <Globe className="w-4 h-4 text-[#C9A84C]" />
                <span className="text-sm text-[#C9A84C] font-medium">
                  {language === 'ar' ? 'EN' : 'AR'}
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-3">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[#C9A84C]/30"
              >
                <Globe className="w-4 h-4 text-[#C9A84C]" />
                <span className="text-xs text-[#C9A84C]">{language === 'ar' ? 'EN' : 'AR'}</span>
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-[#E8E4DC] hover:text-[#C9A84C] transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden absolute top-full left-0 right-0 bg-[#0D1B2A]/98 backdrop-blur-lg border-t border-[#C9A84C]/10 transition-all duration-300 overflow-hidden ${
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                className="block px-4 py-3 text-[#E8E4DC]/80 hover:text-[#C9A84C] hover:bg-[#C9A84C]/5 rounded-lg transition-all"
              >
                {t(link.key)}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Emergency Sticky CTA */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 transition-transform duration-500 ${
          showEmergency ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="bg-gradient-to-r from-[#A8233A] to-[#8B1D30] shadow-lg">
          <div className="w-full px-4 sm:px-6 lg:px-12 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-white animate-pulse" />
              <div>
                <p className="text-white text-sm font-bold">{language === 'ar' ? 'دعم طارئ؟' : 'Emergency Support?'}</p>
                <p className="text-white/80 text-xs">{language === 'ar' ? 'فريقنا جاهز للاستجابة الفورية' : 'Our team is ready for immediate response'}</p>
              </div>
            </div>
            <a
              href="tel:+9647714922012"
              className="px-4 py-2 bg-white text-[#A8233A] rounded-lg font-bold text-sm hover:bg-[#E8E4DC] transition-colors whitespace-nowrap"
            >
              {language === 'ar' ? 'اتصل الآن' : 'Call Now'}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
