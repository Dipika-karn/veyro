
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import PortfolioSection from "@/components/home/PortfolioSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import FinalCTASection from "@/components/home/FinalCTASection";


export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <PortfolioSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <FinalCTASection />
      </main>
    </>
  );
}
