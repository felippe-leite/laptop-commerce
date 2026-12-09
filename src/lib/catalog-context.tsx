"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Product } from "@/data/products";

type Catalog = { products: Product[] };
const CatalogContext = createContext<Catalog | null>(null);

export function CatalogProvider({ catalog, children }: { catalog: Catalog; children: ReactNode }) {
  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const catalog = useContext(CatalogContext);
  if (!catalog) throw new Error("O catálogo precisa do CatalogProvider.");
  return catalog;
}
