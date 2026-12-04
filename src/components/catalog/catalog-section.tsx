"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { products, type ProductCategory } from "@/data/products";
import { ProductCard } from "@/components/catalog/product-card";

type CatalogFilter = "todos" | ProductCategory;

const filters: { id: CatalogFilter; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "trabalho", label: "Trabalho" },
  { id: "estudo", label: "Estudo" },
  { id: "desempenho", label: "Alto desempenho" },
];

export function CatalogSection() {
  const [activeFilter, setActiveFilter] = useState<CatalogFilter>("todos");
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");

    return products.filter((product) => {
      const matchesCategory =
        activeFilter === "todos" || product.category.includes(activeFilter);
      const searchableText = [
        product.brand,
        product.name,
        product.description,
        ...product.specs,
      ]
        .join(" ")
        .toLocaleLowerCase("pt-BR");

      return matchesCategory && searchableText.includes(normalizedQuery);
    });
  }, [activeFilter, query]);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLocaleLowerCase("pt-BR") === "k") {
        event.preventDefault();
        searchInput.current?.focus();
      }
    }

    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <section className="catalog section-wrap" id="catalogo">
      <div className="section-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> Catálogo</div>
          <h2>Encontre o seu <span>match.</span></h2>
        </div>
        <p>Modelos para diferentes rotinas, com atendimento<br className="desktop-break" /> para ajudar você a decidir.</p>
      </div>

      <div className="catalog-tools">
        <div className="filter-list" role="group" aria-label="Filtrar notebooks por categoria">
          {filters.map((filter) => (
            <button
              className={`filter-button${activeFilter === filter.id ? " is-active" : ""}`}
              key={filter.id}
              type="button"
              aria-pressed={activeFilter === filter.id}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
              {filter.id === "todos" && <span>{String(products.length).padStart(2, "0")}</span>}
            </button>
          ))}
        </div>
        <label className="search-box">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <span className="sr-only">Buscar notebooks</span>
          <input
            ref={searchInput}
            type="search"
            placeholder="Buscar modelo..."
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <kbd>⌘ K</kbd>
        </label>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="product-grid" aria-live="polite">
          {filteredProducts.map((product) => (
            <ProductCard key={`${product.brand}-${product.name}`} product={product} />
          ))}
        </div>
      ) : (
        <p className="empty-state">Nenhum notebook encontrado. Tente outro termo ou categoria.</p>
      )}
      <div className="catalog-footnote">
        <span className="footnote-icon">i</span>
        <span>Preços e disponibilidade podem mudar. Confirme os detalhes pelo WhatsApp.</span>
      </div>
    </section>
  );
}
