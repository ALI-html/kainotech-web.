import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ChevronDown, Shield } from 'lucide-react';

export default function Hero() {
  const { language, t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let isActive = true;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Network particles
    const particleCount = Math.min(80, Math.floor(window.innerWidth / 20));
    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      radius: number; opacity: number;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    const animate = () => {
      if (!isActive) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(201, 168, 76, ${0.15 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw and update particles
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 168, 76, ${p.opacity})`;
        ctx.fill();

        // Glow effect for larger particles
        if (p.radius > 2) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(201, 168, 76, ${p.opacity * 0.05})`;
          ctx.fill();
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      isActive = false;
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const scrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Babylonian Gate"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B2A]/70 via-[#0D1B2A]/50 to-[#0D1B2A]" />
      </div>

      {/* Animated Network Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-10 pointer-events-none"
      />

      {/* Content */}
      <div className={`relative z-20 w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-32 ${
        language === 'ar' ? 'text-right' : 'text-left'
      }`}>
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/5 backdrop-blur-sm">
            <Shield className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-sm text-[#C9A84C] font-medium">
              {language === 'ar' ? 'أمن سيبراني متقدم' : 'Advanced Cybersecurity'}
            </span>
          </div>

          {/* Title */}
          <h1 className={`text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black mb-4 tracking-tight ${
            language === 'ar' ? 'font-ar' : 'font-en'
          }`}>
            <span className="text-gradient-gold">{t('hero_title')}</span>
          </h1>

          {/* Subtitle */}
          <p className={`text-xl sm:text-2xl lg:text-3xl text-[#E8E4DC]/90 font-light mb-4 ${
            language === 'ar' ? 'font-ar' : 'font-en'
          }`}>
            {t('hero_subtitle')}
          </p>

          {/* Description */}
          <p className="text-base sm:text-lg text-[#8B9DAF] max-w-2xl mx-auto mb-10 leading-relaxed">
            {t('hero_description')}
          </p>

          {/* CTAs */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center ${
            language === 'ar' ? 'sm:flex-row-reverse' : ''
          }`}>
            <button
              onClick={scrollToServices}
              className="px-8 py-4 bg-[#C9A84C] text-[#0D1B2A] font-bold rounded-lg hover:bg-[#E8D5A3] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#C9A84C]/25"
            >
              {t('hero_cta_primary')}
            </button>
            <button
              onClick={scrollToContact}
              className="px-8 py-4 border-2 border-[#C9A84C]/50 text-[#C9A84C] font-bold rounded-lg hover:bg-[#C9A84C]/10 hover:border-[#C9A84C] transition-all duration-300"
            >
              {t('hero_cta_secondary')}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown className="w-6 h-6 text-[#C9A84C]/60" />
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0D1B2A] to-transparent z-10" />
    </section>
  );
}
