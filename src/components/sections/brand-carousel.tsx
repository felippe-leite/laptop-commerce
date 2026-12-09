"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { useCatalog } from "@/lib/catalog-context";

const brandsWithLogo = new Set(["Acer", "Alienware", "Apple", "ASUS", "Dell", "Lenovo", "Samsung"]);

export function BrandCarousel() {
  const { products } = useCatalog();
  const brands = [...new Set(products.map(({ brand }) => brand))].sort();
  const trackRef = useRef<HTMLUListElement>(null);

  function scrollBrands(direction: number) {
    const track = trackRef.current;
    if (track) track.scrollBy({ left: direction * track.clientWidth * 0.75 });
  }

  return (
    <section className="brand-section section-wrap" aria-labelledby="brand-title">
      <h2 id="brand-title">Marcas que trabalhamos</h2>
      <div className="brand-carousel">
        <button type="button" aria-label="Marcas anteriores" onClick={() => scrollBrands(-1)}>‹</button>
        <ul className="brand-track" ref={trackRef}>
          {brands.map((brand) => (
            <li key={brand}>
              <Link href={`/?brand=${encodeURIComponent(brand)}#catalogo`}>
                {brandsWithLogo.has(brand) && <Image src={`/images/brands/${brand.toLowerCase()}.svg`} alt="" width={88} height={44} unoptimized />}
                <span>{brand}</span>
              </Link>
            </li>
          ))}
        </ul>
        <button type="button" aria-label="Próximas marcas" onClick={() => scrollBrands(1)}>›</button>
      </div>
    </section>
  );
}
