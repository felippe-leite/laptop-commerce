import { CatalogSection } from "@/components/catalog/catalog-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BenefitsSection } from "@/components/sections/benefits-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";

type HomePageProps = {
  searchParams: Promise<{
    brand?: string | string[];
    category?: string | string[];
    price?: string | string[];
    query?: string | string[];
    sort?: string | string[];
  }>;
};

export default async function Home({ searchParams }: HomePageProps) {
  const { brand, category, price, query, sort } = await searchParams;
  const firstValue = (value?: string | string[]) =>
    Array.isArray(value) ? value[0] : value;
  const requestedCategory = firstValue(category);
  const initialCategory =
    requestedCategory === "gamer" || requestedCategory === "estudo"
      ? requestedCategory
      : "todos";

  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <CatalogSection
          initialBrand={firstValue(brand) ?? "all"}
          initialCategory={initialCategory}
          initialPriceRange={firstValue(price) ?? "all"}
          initialQuery={firstValue(query) ?? ""}
          initialSortOrder={firstValue(sort) ?? "recommended"}
        />
        <BenefitsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
