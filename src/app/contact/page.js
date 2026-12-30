
import ContactHero from "@/components/contact/ContactHero";
import ProjectInquiry from "@/components/contact/ProjectInquiry";
import ContactOptions from "@/components/contact/ContactOptions";

export const metadata = {
  title: "Contact VEYRO | Start Your Video Project",
  description:
    "Get in touch with VEYRO for professional video editing and creative project inquiries.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#020A14]">

      <ContactHero />

      <ProjectInquiry />

      <ContactOptions />

    </main>
  );
}
