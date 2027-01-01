
import PackagesHero from "@/components/packages/PackagesHero";
import PricingSection from "@/components/packages/PricingSection";

export const metadata = {
  title: "Video Editing Packages | VEYRO",
  description:
    "Explore VEYRO's video editing packages for short-form, long-form, podcast and promotional videos.",
};

export default function PackagesPage() {
  return (
    <main className="min-h-screen bg-[#020A14]">
      <PackagesHero />
      <PricingSection />
    </main>
  );
}
