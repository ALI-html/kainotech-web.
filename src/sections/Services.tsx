import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import {
  Server, Network, Camera, ShieldCheck, Lock,
  ChevronDown, Cable, Wifi, Router, HardDrive,
  Flame, Accessibility, Fingerprint, Eye, Video,
  Radio, Bell, Siren, BadgeCheck, GraduationCap,
  Monitor, Scan
} from 'lucide-react';

interface ServiceItem {
  key: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface ServiceCategory {
  id: string;
  titleKey: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  borderColor: string;
  bgColor: string;
  items: ServiceItem[];
}

export default function Services() {
  const { language, t, direction } = useLanguage();
  const [expandedTier, setExpandedTier] = useState<number | null>(null);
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const serviceTiers: ServiceCategory[] = [
    {
      id: 'infrastructure',
      titleKey: 'cat_infrastructure',
      icon: Server,
      color: 'text-[#B87333]',
      borderColor: 'border-[#B87333]/30',
      bgColor: 'bg-[#B87333]/5',
      items: [
        { key: 'infra_network_design', icon: Network },
        { key: 'infra_cable_pulling', icon: Cable },
        { key: 'infra_fiber_optics', icon: Wifi },
        { key: 'infra_rack', icon: Server },
        { key: 'infra_patch_panels', icon: Router },
        { key: 'infra_structured_cabling', icon: Cable },
        { key: 'infra_data_center', icon: HardDrive },
      ],
    },
    {
      id: 'network_systems',
      titleKey: 'cat_network_systems',
      icon: Router,
      color: 'text-[#8B9DAF]',
      borderColor: 'border-[#8B9DAF]/30',
      bgColor: 'bg-[#8B9DAF]/5',
      items: [
        { key: 'net_switch', icon: Router },
        { key: 'net_vlan', icon: Network },
        { key: 'net_routing', icon: Radio },
        { key: 'net_mikrotik', icon: Wifi },
        { key: 'net_cisco', icon: Server },
        { key: 'net_fortinet', icon: ShieldCheck },
        { key: 'net_vpn', icon: Lock },
        { key: 'net_firewall', icon: ShieldCheck },
      ],
    },
    {
      id: 'surveillance',
      titleKey: 'cat_surveillance',
      icon: Camera,
      color: 'text-[#1B3A5C]',
      borderColor: 'border-[#1B3A5C]/40',
      bgColor: 'bg-[#1B3A5C]/10',
      items: [
        { key: 'surv_cctv', icon: Camera },
        { key: 'surv_ip_cameras', icon: Video },
        { key: 'surv_nvr_dvr', icon: HardDrive },
        { key: 'surv_remote', icon: Eye },
        { key: 'surv_smart', icon: Scan },
      ],
    },
    {
      id: 'safety',
      titleKey: 'cat_safety',
      icon: ShieldCheck,
      color: 'text-[#C9A84C]',
      borderColor: 'border-[#C9A84C]/30',
      bgColor: 'bg-[#C9A84C]/5',
      items: [
        { key: 'safety_fire_alarm', icon: Flame },
        { key: 'safety_smoke', icon: Siren },
        { key: 'safety_emergency', icon: Bell },
        { key: 'safety_access', icon: Accessibility },
        { key: 'safety_biometric', icon: Fingerprint },
      ],
    },
    {
      id: 'cybersecurity',
      titleKey: 'cat_cybersecurity',
      icon: Lock,
      color: 'text-[#C9A84C]',
      borderColor: 'border-[#C9A84C]/50',
      bgColor: 'bg-[#C9A84C]/10',
      items: [
        { key: 'cyber_pentest', icon: Scan },
        { key: 'cyber_soc', icon: Monitor },
        { key: 'cyber_edr', icon: ShieldCheck },
        { key: 'cyber_siem', icon: BadgeCheck },
        { key: 'cyber_awareness', icon: GraduationCap },
      ],
    },
  ];

  const getTierWidth = (tierIndex: number) => {
    const widths = ['w-full', 'w-[96%]', 'w-[92%]', 'w-[88%]', 'w-[84%]'];
    return direction === 'rtl' ? widths[tierIndex] : widths[tierIndex];
  };

  const getTierAlignment = (_tierIndex: number) => {
    return direction === 'rtl' ? 'mr-auto' : 'ml-auto';
  };

  return (
    <section id="services" ref={sectionRef} className="relative py-20 lg:py-32 bg-[#0D1B2A]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A84C' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Section Header */}
        <div className={`
          text-center mb-16 transition-all duration-1000
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
        `}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/5">
            <span className="w-2 h-2 rounded-full bg-[#C9A84C]" />
            <span className="text-sm text-[#C9A84C] font-medium">{t('services_title')}</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-[#E8E4DC] mb-4 ${
            language === 'ar' ? 'font-ar' : 'font-en'
          }`}>
            {t('services_title')}
          </h2>
          <p className="text-[#8B9DAF] text-lg max-w-2xl mx-auto">
            {t('services_subtitle')}
          </p>
        </div>

        {/* Ziggurat Tiers */}
        <div className="space-y-4 max-w-5xl mx-auto">
          {serviceTiers.map((tier, index) => {
            const isExpanded = expandedTier === index;
            const isTopTier = index === serviceTiers.length - 1;

            return (
              <div
                key={tier.id}
                className={`
                  ${getTierWidth(index)} ${getTierAlignment(index)}
                  transition-all duration-700
                  ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
                `}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div
                  className={`
                    rounded-xl border-2 transition-all duration-300 cursor-pointer
                    ${isTopTier ? 'border-[#C9A84C]/50 shadow-lg shadow-[#C9A84C]/10' : tier.borderColor}
                    ${isExpanded ? 'bg-[#1B3A5C]/40' : tier.bgColor}
                    hover:border-[#C9A84C]/40
                  `}
                  onClick={() => setExpandedTier(isExpanded ? null : index)}
                >
                  {/* Tier Header */}
                  <div className={`
                    flex items-center justify-between p-5 lg:p-6
                    ${direction === 'rtl' ? 'flex-row-reverse' : ''}
                  `}>
                    <div className={`flex items-center gap-4 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                      <div className={`
                        w-12 h-12 rounded-lg flex items-center justify-center
                        ${isTopTier ? 'bg-[#C9A84C]/20' : 'bg-[#1B3A5C]/30'}
                      `}>
                        <tier.icon className={`w-6 h-6 ${isTopTier ? 'text-[#C9A84C]' : tier.color}`} />
                      </div>
                      <div>
                        <h3 className={`text-lg lg:text-xl font-bold text-[#E8E4DC] ${
                          language === 'ar' ? 'font-ar' : 'font-en'
                        }`}>
                          {t(tier.titleKey)}
                        </h3>
                        <p className="text-sm text-[#8B9DAF]">
                          {tier.items.length} {language === 'ar' ? 'خدمة' : 'services'}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C9A84C] transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>

                  {/* Expanded Content */}
                  <div className={`
                    overflow-hidden transition-all duration-500
                    ${isExpanded ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}
                  `}>
                    <div className="px-5 lg:px-6 pb-6">
                      <div className="border-t border-[#C9A84C]/10 pt-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {tier.items.map((item) => (
                            <div
                              key={item.key}
                              className={`
                                flex items-center gap-3 p-3 rounded-lg
                                bg-[#0D1B2A]/50 border border-[#C9A84C]/10
                                hover:border-[#C9A84C]/30 hover:bg-[#C9A84C]/5
                                transition-all duration-300
                                ${direction === 'rtl' ? 'flex-row-reverse text-right' : ''}
                              `}
                            >
                              <item.icon className={`w-5 h-5 ${tier.color} flex-shrink-0`} />
                              <span className="text-sm text-[#E8E4DC]/90">{t(item.key)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
