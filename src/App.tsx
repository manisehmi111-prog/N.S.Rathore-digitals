import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ProcessSection } from './components/ProcessSection';
import { PortfolioSection } from './components/PortfolioSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export function App() {
  const [preselectedService, setPreselectedService] = useState<string>(
    'Free Consultation / General Inquiry'
  );

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestConsultation = (serviceOrPlan?: string) => {
    if (serviceOrPlan) {
      setPreselectedService(serviceOrPlan);
    } else {
      setPreselectedService('Free Consultation / General Inquiry');
    }
    scrollToSection('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#F5D76E] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#080808]"
        >
          Skip to main content
        </a>

        <Navbar onConsultationClick={() => handleRequestConsultation()} />

        <main id="main-content">
          <HeroSection
            onConsultationClick={() => handleRequestConsultation()}
            onExploreServicesClick={() => scrollToSection('services')}
          />

          <AboutSection />

          <ServicesSection
            onSelectServiceForContact={(serviceTitle) => handleRequestConsultation(serviceTitle)}
          />

          <WhyChooseUsSection />

          <ProcessSection />

          <PortfolioSection
            onDiscussProjectClick={(category) => handleRequestConsultation(category)}
          />

          <PricingSection onSelectPlan={(planName) => handleRequestConsultation(planName)} />

          <TestimonialsSection />

          <FaqSection />

          <ContactSection preselectedService={preselectedService} />
        </main>

        <Footer onSelectService={(serviceTitle) => handleRequestConsultation(serviceTitle)} />

        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}

export default App;
