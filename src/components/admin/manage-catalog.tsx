"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getProductSlug, type Product, type ProductCategory, type ProductGalleryImage } from "@/data/products";
import { changeCatalogVisibility, createCatalogProduct, logoutCatalog } from "@/app/gerenciar/actions";
import { useCatalog } from "@/lib/catalog-context";

const profiles: { value: ProductCategory; label: string }[] = [
  { value: "estudo", label: "Estudo" },
  { value: "trabalho", label: "Trabalho" },
  { value: "gamer", label: "Jogos" },
];

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

async function preparePhoto(file: File): Promise<ProductGalleryImage> {
  if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) {
    throw new Error("Escolha fotos JPG, PNG, WebP ou AVIF.");
  }

  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error(`Não foi possível abrir a foto ${file.name}.`);
  });
  try {
    const scale = Math.min(1, 900 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Não foi possível preparar a foto.");
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return { src: canvas.toDataURL("image/webp", 0.72), width: canvas.width, height: canvas.height };
  } finally {
    bitmap.close();
  }
}

export function ManageCatalog({ hiddenProducts }: { hiddenProducts: Product[] }) {
  const { products } = useCatalog();
  const [saving, setSaving] = useState(false);
  const [pendingRemoval, setPendingRemoval] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submitProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (field: string) => String(data.get(field) ?? "").trim();
    const lines = (field: string) => [...new Set(read(field).split("\n").map((line) => line.trim()).filter(Boolean))];

    setSaving(true);
    setMessage("");
    setError("");
    try {
      const brand = read("brand");
      const name = read("name");
      const description = read("description");
      const category = profiles.map(({ value }) => value).filter((value) => data.getAll("category").includes(value));
      if (!brand || !name || !description || !getProductSlug({ brand, name })) {
        throw new Error("Preencha marca, modelo e descrição.");
      }
      if (!category.length) throw new Error("Selecione pelo menos um tipo de uso.");

      const files = data.getAll("photos").filter((file): file is File => file instanceof File && file.size > 0);
      if (files.length < 1 || files.length > 6) throw new Error("Selecione de uma a seis fotos.");
      const gallery = [];
      for (const file of files) gallery.push(await preparePhoto(file));

      const failure = await createCatalogProduct({
        brand: products.find((item) => item.brand.toLowerCase() === brand.toLowerCase())?.brand ?? brand,
        name,
        description,
        category,
        price: currency.format(Number(read("price"))),
        previousPrice: read("previousPrice") ? currency.format(Number(read("previousPrice"))) : "",
        tag: read("tag") || "Notebook",
        specs: ["processor", "ram", "storage", "screen", "graphics"].map(read).filter(Boolean),
        gallery,
        details: {
          condition: read("condition"),
          battery: read("battery"),
          warranty: read("warranty"),
          includedItems: lines("included"),
          installedSoftware: lines("software"),
          extraSpecs: lines("extraSpecs"),
        },
      });
      if (failure) throw new Error(failure);
      form.reset();
      setMessage(`${name} publicado no catálogo.`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível cadastrar o produto.");
    } finally {
      setSaving(false);
    }
  }

  async function changeVisibility(slug: string, restore: boolean) {
    setMessage("");
    setError("");
    try {
      const failure = await changeCatalogVisibility(slug, restore);
      if (failure) throw new Error(failure);
      setPendingRemoval(null);
      setMessage(restore ? "Produto restaurado." : "Produto removido do catálogo.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível atualizar o catálogo.");
    }
  }

  return (
    <main className="catalog-admin product-detail-page">
      <div className="product-detail-shell">
        <Link className="product-detail-back" href="/#catalogo">← Voltar ao catálogo</Link>
        <h1>Gerenciar catálogo</h1>
        <p>Os produtos adicionados e as remoções aparecem para todos os visitantes.</p>
        <form className="admin-export" action={logoutCatalog}>
          <button className="button button-dark" type="submit">Sair da conta</button>
        </form>
        <div className="admin-feedback" role="status">{message}</div>
        {error && <p className="admin-error" role="alert">{error}</p>}
        <div className="admin-grid">
          <section className="product-detail-panel">
            <h2>Novo notebook</h2>
            <form className="admin-form" onSubmit={submitProduct}>
              <fieldset disabled={saving}>
                <legend>Dados do produto</legend>
                <div className="admin-fields">
                  <label>Marca<input name="brand" required maxLength={40} /></label>
                  <label>Modelo<input name="name" required maxLength={80} /></label>
                  <label>Preço em reais<input name="price" type="number" min="0.01" max="999999" step="0.01" required /></label>
                  <label>Preço anterior (opcional)<input name="previousPrice" type="number" min="0.01" max="999999" step="0.01" /></label>
                  <label>Destaque (opcional)<input name="tag" placeholder="Ex. Ryzen 5" maxLength={24} /></label>
                  <label className="admin-wide">Descrição<textarea name="description" required rows={3} maxLength={700} /></label>
                </div>
              </fieldset>
              <fieldset className="admin-profiles" disabled={saving}>
                <legend>Tipo de uso</legend>
                {profiles.map(({ value, label }) => (
                  <label key={value}><input name="category" type="checkbox" value={value} /> {label}</label>
                ))}
              </fieldset>
              <fieldset disabled={saving}>
                <legend>Especificações</legend>
                <div className="admin-fields">
                  <label>Processador<input name="processor" required maxLength={100} /></label>
                  <label>Memória RAM<input name="ram" required maxLength={100} /></label>
                  <label>Armazenamento<input name="storage" required maxLength={100} /></label>
                  <label>Tela<input name="screen" maxLength={100} /></label>
                  <label>Placa de vídeo<input name="graphics" maxLength={100} /></label>
                  <label>Condição<input name="condition" maxLength={150} /></label>
                  <label>Bateria<input name="battery" maxLength={150} /></label>
                  <label>Garantia<input name="warranty" maxLength={150} /></label>
                  <label>Itens inclusos<textarea name="included" placeholder="Um por linha" maxLength={350} /></label>
                  <label>Programas instalados<textarea name="software" placeholder="Um por linha" maxLength={350} /></label>
                  <label className="admin-wide">Outras especificações<textarea name="extraSpecs" placeholder="Uma por linha" maxLength={600} /></label>
                </div>
              </fieldset>
              <label>Fotos (1 a 6, a primeira será a capa)
                <input name="photos" type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple required disabled={saving} />
              </label>
              <button type="submit" className="button button-dark" disabled={saving}>
                {saving ? "Salvando…" : "Adicionar produto"}
              </button>
            </form>
          </section>

          <section className="product-detail-panel">
            <h2>Produtos do catálogo ({products.length})</h2>
            <ul className="admin-list">
              {products.map((product) => {
                const slug = getProductSlug(product);
                return (
                  <li key={slug}>
                    <Link href={`/produtos/${slug}`}>{product.brand} {product.name}</Link>
                    {pendingRemoval === slug ? (
                      <div className="admin-actions">
                        <button type="button" onClick={() => changeVisibility(slug, false)}>Confirmar remoção</button>
                        <button type="button" onClick={() => setPendingRemoval(null)}>Cancelar</button>
                      </div>
                    ) : (
                      <button type="button" onClick={() => setPendingRemoval(slug)} aria-label={`Remover ${product.name}`}>Remover</button>
                    )}
                  </li>
                );
              })}
            </ul>
            {hiddenProducts.length > 0 && (
              <>
                <h2>Produtos originais ocultos</h2>
                <ul className="admin-list">
                  {hiddenProducts.map((product) => (
                    <li key={getProductSlug(product)}>
                      <span>{product.brand} {product.name}</span>
                      <button type="button" onClick={() => changeVisibility(getProductSlug(product), true)}>Restaurar</button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
