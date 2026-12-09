import Image from "next/image";
import Link from "next/link";
import { getProductSlug, type Product } from "@/data/products";
import { openWhatsApp } from "@/lib/whatsapp";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const message = `Olá! Tenho interesse no ${product.brand} ${product.name} (${product.price}). Pode me passar mais informações?`;
  const productUrl = `/produtos/${getProductSlug(product)}`;

  return (
    <article className="product-card">
      <Link
        className="product-card-link"
        href={productUrl}
        aria-label={`Ver detalhes de ${product.brand} ${product.name}`}
      >
        <div className="product-image-wrap">
          <Image
            className="product-image"
            src={product.image}
            alt={product.imageAlt}
            width={product.imageDimensions.width}
            height={product.imageDimensions.height}
            sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
          />
          <span className="product-tag">{product.tag}</span>
        </div>
        <div className="product-info product-card-content">
          <span className="product-brand">{product.brand}</span>
          <h3 className="product-name">{product.name}</h3>
          <p className="product-description">{product.description}</p>
          <div className="spec-list">
            {product.specs.map((spec) => <span className="spec-chip" key={spec}>{spec}</span>)}
          </div>
          <span className="product-details-hint">
            Ver detalhes <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
      <div className="product-info product-card-footer">
        <div className="product-bottom">
          <div>
            <span className="price-label">A partir de</span>
            <strong className="product-price">{product.price}</strong>
            <del className="product-previous-price">{product.previousPrice}</del>
          </div>
          <button className="button product-cta" type="button" onClick={() => openWhatsApp(message)}>
            Consultar <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </article>
  );
}
