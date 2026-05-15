import { LanguageProvider } from '@/context/LanguageContext';
import Navigation from '@/sections/Navigation';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Services from '@/sections/Services';
import CyberFortress from '@/sections/CyberFortress';
import WhyChooseUs from '@/sections/WhyChooseUs';
import Testimonials from '@/sections/Testimonials';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#0D1B2A] text-[#E8E4DC] overflow-x-hidden">
        <Navigation />
        <main>
          <Hero />
          <About />
          <Services />
          <CyberFortress />
          <WhyChooseUs />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
