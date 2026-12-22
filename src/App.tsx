import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import {
  BlouseDesignerSection,
  type ExternalBlousePreset,
} from './components/BlouseDesignerSection';
import { TrendingBlousesSection } from './components/TrendingBlousesSection';
import { GallerySection } from './components/GallerySection';
import { CreationsSection } from './components/CreationsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { MeasurementGuideSection } from './components/MeasurementGuideSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import {
  ContactSection,
  type GarmentTypeOption,
  type PreselectedEnquiry,
} from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { PeacockCursor } from './components/PeacockCursor';

export default function App() {
  const [preselectedEnquiry, setPreselectedEnquiry] =
    useState<PreselectedEnquiry | null>(null);
  const [externalPreset, setExternalPreset] =
    useState<ExternalBlousePreset | null>(null);

  const handleSelectTrendingDesign = (
    config: ExternalBlousePreset['config'],
    title: string
  ) => {
    setExternalPreset({ config, title, timestamp: Date.now() });
    const el = document.getElementById('design-blouse');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const sendToEnquiryForm = (
    garmentType: GarmentTypeOption,
    selectedDesign: string
  ) => {
    setPreselectedEnquiry({
      garmentType,
      selectedDesign,
      timestamp: Date.now(),
    });
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF5F8] text-[#4A2334]">
      <PeacockCursor />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#C94F7C] focus:text-white focus:rounded-full focus:text-sm"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <BlouseDesignerSection
          onUseDesignInEnquiry={(summary) =>
            sendToEnquiryForm('Blouse', summary)
          }
          externalPreset={externalPreset}
        />
        <TrendingBlousesSection onSelectDesign={handleSelectTrendingDesign} />
        <AboutSection />
        <ServicesSection />
        <GallerySection onSelectStyle={sendToEnquiryForm} />
        <CreationsSection />
        <HowItWorksSection />
        <MeasurementGuideSection />
        <WhyChooseSection />
        <ContactSection preselected={preselectedEnquiry} />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
