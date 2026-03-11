import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main className="md:pl-24">
        <HeroSection />
        <div className="section-void" />
        <AboutSection />
        <div className="section-void" />
        <ServicesSection />
        <div className="section-void" />
        <PortfolioSection />
        <div className="section-void" />
        <ProcessSection />
        <div className="section-void" />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
