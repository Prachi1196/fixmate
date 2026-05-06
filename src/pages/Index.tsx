import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import AvailableTechnicians from "@/components/AvailableTechnicians";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";

import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const Index = () => {
  const location = useLocation();
  const [selectedService, setSelectedService] = useState<string | null>(null);

  useEffect(() => {
    if (location.state?.scrollTo) {
      const sectionId = location.state.scrollTo;
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const offset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  const handleServiceSelect = (service: string) => {
    setSelectedService((prev) => (prev === service ? null : service));
    setTimeout(() => {
      const el = document.getElementById("available-technicians");
      if (el) {
        const offset = 80;
        const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 50);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <div id="services">
          <Services
            selectedService={selectedService}
            onSelectService={handleServiceSelect}
          />
        </div>
        <AvailableTechnicians
          selectedService={selectedService}
          onClearFilter={() => setSelectedService(null)}
        />
        <div id="how-it-works">
          <HowItWorks />
        </div>
        <div id="features">
          <Features />
        </div>
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
