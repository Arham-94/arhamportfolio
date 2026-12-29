import { Hero } from "@/components/hero/hero";
import { Navbar } from "@/components/navbar";
import AboutSection from "@/components/about-section";
import ServicesSection from "@/components/services-section";
import ProjectsSection from "@/components/projects-section";
import SkillsSection from "@/components/skills-section";
import CertificatesSection from "@/components/certificates-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer-section";

export default function Page() {
  return (
    <main id="top" className="relative bg-background">
      <Navbar />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <SkillsSection />
      <CertificatesSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
