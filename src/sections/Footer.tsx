import { useLanguage } from '@/context/LanguageContext';
import { Shield, Phone, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const { language, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { label: t('nav_about'), href: '#about' },
    { label: t('nav_services'), href: '#services' },
    { label: t('nav_cybersecurity'), href: '#cybersecurity' },
    { label: t('nav_contact'), href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#0a1520] border-t border-[#C9A84C]/10">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); scrollToTop(); }}
              className="flex items-center gap-2 mb-4 group"
            >
              <Shield className="w-8 h-8 text-[#C9A84C] group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xl text-[#E8E4DC]">
                {language === 'ar' ? 'الخطوات البابلية' : 'Babylonian Steps'}
              </span>
            </a>
            <p className="text-sm text-[#8B9DAF] leading-relaxed mb-6 max-w-xs">
              {t('footer_tagline')}
            </p>
            <div className="space-y-2">
              <a href="tel:+9647714922012" className="flex items-center gap-2 text-sm text-[#8B9DAF] hover:text-[#C9A84C] transition-colors">
                <Phone className="w-4 h-4" />
                +964 771 492 2012
              </a>
              <a href="mailto:info@kainotech.net" className="flex items-center gap-2 text-sm text-[#8B9DAF] hover:text-[#C9A84C] transition-colors">
                <Mail className="w-4 h-4" />
                info@kainotech.net
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-[#E8E4DC] mb-4">{t('footer_quick_links')}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-sm text-[#8B9DAF] hover:text-[#C9A84C] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-[#E8E4DC] mb-4">{t('footer_services')}</h4>
            <ul className="space-y-2">
              <li className="text-sm text-[#8B9DAF]">{t('cat_infrastructure')}</li>
              <li className="text-sm text-[#8B9DAF]">{t('cat_network_systems')}</li>
              <li className="text-sm text-[#8B9DAF]">{t('cat_surveillance')}</li>
              <li className="text-sm text-[#8B9DAF]">{t('cat_safety')}</li>
              <li className="text-sm text-[#C9A84C]">{t('cat_cybersecurity')}</li>
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="font-bold text-[#E8E4DC] mb-4">
              {language === 'ar' ? 'شهاداتنا' : 'Our Certifications'}
            </h4>
            <div className="flex flex-wrap gap-2">
              {['MikroTik', 'Cisco', 'Fortinet'].map((cert) => (
                <span
                  key={cert}
                  className="px-3 py-1 rounded-md bg-[#1B3A5C]/30 border border-[#C9A84C]/15 text-xs text-[#C9A84C]"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#C9A84C]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#8B9DAF]">
            © 2024 {language === 'ar' ? 'الخطوات البابلية' : 'Babylonian Steps'}. {t('footer_rights')}.
          </p>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#C9A84C]/20 text-sm text-[#C9A84C] hover:bg-[#C9A84C]/10 hover:border-[#C9A84C] transition-all"
          >
            <ArrowUp className="w-4 h-4" />
            {language === 'ar' ? 'العودة للأعلى' : 'Back to Top'}
          </button>
        </div>
      </div>
    </footer>
  );
}
