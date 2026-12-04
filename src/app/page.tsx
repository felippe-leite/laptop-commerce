import { CatalogSection } from "@/components/catalog/catalog-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BenefitsSection } from "@/components/sections/benefits-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <CatalogSection />
        <BenefitsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
