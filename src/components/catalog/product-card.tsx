import Image from "next/image";
import type { Product } from "@/data/products";
import { openWhatsApp } from "@/lib/whatsapp";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const message = `Olá! Tenho interesse no ${product.brand} ${product.name} (${product.price}). Pode me passar mais informações?`;

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Image
          className="product-image"
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
        />
        <span className="product-tag">{product.tag}</span>
      </div>
      <div className="product-info">
        <span className="product-brand">{product.brand}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="spec-list">
          {product.specs.map((spec) => <span className="spec-chip" key={spec}>{spec}</span>)}
        </div>
        <div className="product-bottom">
          <div>
            <span className="price-label">A partir de</span>
            <strong className="product-price">{product.price}</strong>
          </div>
          <button className="button product-cta" type="button" onClick={() => openWhatsApp(message)}>
            Consultar <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </article>
  );
}
