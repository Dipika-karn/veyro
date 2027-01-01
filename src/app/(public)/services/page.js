
import HeroSection from "@/components/services/HeroSection";
import ServicesSection from "@/components/services/ServicesSection";
import ServicesCTA from "@/components/services/ServicesCTA";

export default function ServicesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#020A14] text-white">

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Services Section */}
      <ServicesSection />

      {/* 3. Portfolio CTA */}
      <ServicesCTA />

    </main>
  );
}
