export type Language = 'ar' | 'en';

export interface Translations {
  [key: string]: string | string[] | { [key: string]: string[] };
}

export const translations = {
  ar: {
    // Navigation
    nav_services: 'الخدمات',
    nav_cybersecurity: 'الأمن السيبراني',
    nav_about: 'من نحن',
    nav_contact: 'تواصل معنا',

    // Hero
    hero_title: 'الخطوات البابلية',
    hero_subtitle: 'حيث يلتقي إرث الحضارة بأمن المستقبل',
    hero_description: 'حلول سيبرانية متقدمة، بنيت على أسس ٤٠٠٠ عام من الابتكار العراقي',
    hero_cta_primary: 'استكشف خدماتنا',
    hero_cta_secondary: 'تواصل معنا',

    // About
    about_title: 'من نحن',
    about_subtitle: 'نحن الخطوات البابلية',
    about_p1: 'كما بنا بابل أقوى أسوار العالم القديم، نحن نبني الدفاعات الرقمية للعصر الحديث. من أرض منحت الإنسانية أولى القوانين المكتوبة، نكتب الآن البروتوكولات التي تحمي مملكتك الرقمية.',
    about_p2: 'نحن نجمع بين التراث العراقي العريق والتقنيات المتطورة لتقديم حلول أمن سيبراني شاملة. فريقنا من الخبراء المهنيين يعمل على مدار الساعة لحماية بنيتك التحتية الرقمية من التهديدات المتطورة.',
    about_stat1: 'عام من الخبرة',
    about_stat2: 'عميل راضٍ',
    about_stat3: 'شبكة آمنة',

    // Services
    services_title: 'خدماتنا',
    services_subtitle: 'بنينا خدماتنا على درجات زقورة بابل',
    services_cta: 'اطلب الخدمة',

    // Service Categories
    cat_infrastructure: 'البنية التحتية والشبكات',
    cat_network_systems: 'أنظمة الشبكات',
    cat_surveillance: 'أنظمة المراقبة',
    cat_safety: 'أنظمة السلامة',
    cat_cybersecurity: 'الأمن السيبراني',

    // Infrastructure services
    infra_network_design: 'تصميم وتنفيذ الشبكات',
    infra_cable_pulling: 'سحب وتركيب الكابلات',
    infra_fiber_optics: 'الألياف الضوئية',
    infra_rack: 'إعداد الرفوف والخزائن',
    infra_patch_panels: 'لوحات التوصيل',
    infra_structured_cabling: 'الكابلات المنظمة',
    infra_data_center: 'بنية مركز البيانات',

    // Network systems services
    net_switch: 'إعداد السويتشات',
    net_vlan: 'شبكات VLAN',
    net_routing: 'التوجيه والتبديل',
    net_mikrotik: 'MikroTik',
    net_cisco: 'Cisco',
    net_fortinet: 'Fortinet',
    net_vpn: 'VPN',
    net_firewall: 'حلول الجدار الناري',

    // Surveillance services
    surv_cctv: 'CCTV',
    surv_ip_cameras: 'كاميرات IP',
    surv_nvr_dvr: 'NVR/DVR',
    surv_remote: 'المراقبة عن بُعد',
    surv_smart: 'المراقبة الذكية',

    // Safety services
    safety_fire_alarm: 'أنظمة إنذار الحريق',
    safety_smoke: 'كشف الدخان',
    safety_emergency: 'أنظمة الطوارئ',
    safety_access: 'التحكم بالدخول',
    safety_biometric: 'الحضور البيومتري',

    // Cybersecurity services
    cyber_pentest: 'اختبار الاختراق',
    cyber_soc: 'مركز العمليات الأمنية SOC',
    cyber_edr: 'EDR',
    cyber_siem: 'SIEM',
    cyber_awareness: 'التدريب التوعوي',

    // Cybersecurity Fortress
    fortress_title: 'حصنك الرقمي',
    fortress_subtitle: 'الأمن السيبراني المتقدم',
    fortress_desc: 'حماية شاملة لبنيتك التحتية الرقمية من التهديدات السيبرانية المتطورة',
    fortress_cta: 'أمن شبكتك الآن',

    // Why Choose Us
    why_title: 'لماذا الخطوات البابلية؟',
    why_subtitle: 'نبني الدفاعات الرقمية بخبرة لا تُضاهى',
    why_stat1: 'شبكة آمنة',
    why_stat2: 'ضمان وقت التشغيل',
    why_stat3: 'مراقبة SOC على مدار الساعة',
    why_feature1: 'فريق من الخبراء المعتمدين',
    why_feature2: 'حلول مخصصة لكل عميل',
    why_feature3: 'دعم فني على مدار الساعة',
    why_feature4: 'أحدث التقنيات والأدوات',

    // Testimonials
    testimonials_title: 'آراء عملائنا',
    testimonials_subtitle: 'ثقة تُبنى على نتائج',

    // Contact
    contact_title: 'تواصل معنا',
    contact_subtitle: 'نحن هنا لحماية عالمك الرقمي',
    contact_phone: 'الهاتف',
    contact_email: 'البريد الإلكتروني',
    contact_form_title: 'أرسل لنا رسالة',
    contact_form_name: 'الاسم',
    contact_form_email: 'البريد الإلكتروني',
    contact_form_phone: 'الهاتف',
    contact_form_service: 'الخدمة المطلوبة',
    contact_form_message: 'الرسالة',
    contact_form_submit: 'إرسال الرسالة',
    contact_form_success: 'تم استلام رسالتك بنجاح! سنقوم بالتواصل معك خلال ٢٤ ساعة.',

    // Emergency CTA
    emergency_title: 'دعم طارئ؟',
    emergency_desc: 'فريقنا جاهز للاستجابة الفورية',
    emergency_cta: 'اتصل الآن',

    // Footer
    footer_tagline: 'حيث يلتقي إرث الحضارة بأمن المستقبل',
    footer_quick_links: 'روابط سريعة',
    footer_services: 'خدماتنا',
    footer_contact: 'معلومات التواصل',
    footer_rights: 'جميع الحقوق محفوظة',
  },
  en: {
    // Navigation
    nav_services: 'Services',
    nav_cybersecurity: 'Cybersecurity',
    nav_about: 'About',
    nav_contact: 'Contact',

    // Hero
    hero_title: 'Babylonian Steps',
    hero_subtitle: 'Where Ancient Civilization Meets Future Security',
    hero_description: 'Advanced cybersecurity solutions built on 4,000 years of Iraqi innovation',
    hero_cta_primary: 'Explore Services',
    hero_cta_secondary: 'Contact Us',

    // About
    about_title: 'Who We Are',
    about_subtitle: 'We Are Babylonian Steps',
    about_p1: 'Just as Babylon built the ancient world\'s most formidable walls, we architect digital defenses for the modern age. From the land that gave humanity its first written laws, we now write the protocols that protect your digital kingdom.',
    about_p2: 'We combine rich Iraqi heritage with cutting-edge technology to deliver comprehensive cybersecurity solutions. Our team of expert professionals works around the clock to protect your digital infrastructure from advanced threats.',
    about_stat1: 'Years Experience',
    about_stat2: 'Happy Clients',
    about_stat3: 'Networks Secured',

    // Services
    services_title: 'Our Services',
    services_subtitle: 'Built on the Steps of Babylon\'s Ziggurat',
    services_cta: 'Request Service',

    // Service Categories
    cat_infrastructure: 'Infrastructure & Networks',
    cat_network_systems: 'Network Systems',
    cat_surveillance: 'Surveillance Systems',
    cat_safety: 'Safety Systems',
    cat_cybersecurity: 'Cybersecurity',

    // Infrastructure services
    infra_network_design: 'Network Design & Implementation',
    infra_cable_pulling: 'Cable Pulling & Laying',
    infra_fiber_optics: 'Fiber Optics',
    infra_rack: 'Rack & Cabinet Setup',
    infra_patch_panels: 'Patch Panels',
    infra_structured_cabling: 'Structured Cabling',
    infra_data_center: 'Data Center Infrastructure',

    // Network systems services
    net_switch: 'Switch Configuration',
    net_vlan: 'VLAN',
    net_routing: 'Routing & Switching',
    net_mikrotik: 'MikroTik',
    net_cisco: 'Cisco',
    net_fortinet: 'Fortinet',
    net_vpn: 'VPN',
    net_firewall: 'Firewall Solutions',

    // Surveillance services
    surv_cctv: 'CCTV',
    surv_ip_cameras: 'IP Cameras',
    surv_nvr_dvr: 'NVR/DVR',
    surv_remote: 'Remote Monitoring',
    surv_smart: 'Smart Surveillance',

    // Safety services
    safety_fire_alarm: 'Fire Alarm Systems',
    safety_smoke: 'Smoke Detection',
    safety_emergency: 'Emergency Systems',
    safety_access: 'Access Control',
    safety_biometric: 'Biometric Attendance',

    // Cybersecurity services
    cyber_pentest: 'Penetration Testing',
    cyber_soc: 'SOC',
    cyber_edr: 'EDR',
    cyber_siem: 'SIEM',
    cyber_awareness: 'Awareness Training',

    // Cybersecurity Fortress
    fortress_title: 'Your Digital Fortress',
    fortress_subtitle: 'Advanced Cybersecurity',
    fortress_desc: 'Comprehensive protection for your digital infrastructure against advanced cyber threats',
    fortress_cta: 'Secure Your Network Now',

    // Why Choose Us
    why_title: 'Why Babylonian Steps?',
    why_subtitle: 'We Build Digital Defenses With Unmatched Expertise',
    why_stat1: 'Networks Secured',
    why_stat2: 'Uptime Guaranteed',
    why_stat3: 'SOC Monitoring',
    why_feature1: 'Certified Expert Team',
    why_feature2: 'Tailored Client Solutions',
    why_feature3: '24/7 Technical Support',
    why_feature4: 'Latest Technologies & Tools',

    // Testimonials
    testimonials_title: 'Client Testimonials',
    testimonials_subtitle: 'Trust Built on Results',

    // Contact
    contact_title: 'Contact Us',
    contact_subtitle: 'We Are Here to Protect Your Digital World',
    contact_phone: 'Phone',
    contact_email: 'Email',
    contact_form_title: 'Send Us a Message',
    contact_form_name: 'Name',
    contact_form_email: 'Email',
    contact_form_phone: 'Phone',
    contact_form_service: 'Service Required',
    contact_form_message: 'Message',
    contact_form_submit: 'Send Message',
    contact_form_success: 'Your message has been received! We will contact you within 24 hours.',

    // Emergency CTA
    emergency_title: 'Emergency Support?',
    emergency_desc: 'Our team is ready for immediate response',
    emergency_cta: 'Call Now',

    // Footer
    footer_tagline: 'Where Ancient Civilization Meets Future Security',
    footer_quick_links: 'Quick Links',
    footer_services: 'Our Services',
    footer_contact: 'Contact Info',
    footer_rights: 'All Rights Reserved',
  }
} as const;

export type TranslationKey = keyof typeof translations.ar;
