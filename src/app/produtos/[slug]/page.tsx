import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/catalog/product-gallery";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getProductSlug, products } from "@/data/products";
import { getWhatsAppMessageUrl, WHATSAPP_CATALOG_URL } from "@/lib/whatsapp";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

function findProduct(slug: string) {
  return products.find((product) => getProductSlug(product) === slug);
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: getProductSlug(product) }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(slug);

  if (!product) {
    return { title: "Produto não encontrado | Castro Notebooks" };
  }

  return {
    title: `${product.brand} ${product.name} | Castro Notebooks`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = findProduct(slug);

  if (!product) notFound();

  const specifications = [
    ...new Set([...product.specs, ...(product.details?.extraSpecs ?? [])]),
  ];
  const message = `Olá! Tenho interesse no ${product.brand} ${product.name} (${product.price}). Pode me passar mais informações?`;
  const whatsappUrl = getWhatsAppMessageUrl(message);
  const details = product.details;

  return (
    <>
      <SiteHeader />
      <main className="product-detail-page">
        <div className="product-detail-shell">
          <Link className="product-detail-back" href="/#catalogo">
            <span aria-hidden="true">←</span> Voltar ao catálogo
          </Link>

          <div className="product-detail-hero">
            <ProductGallery
              key={slug}
              brand={product.brand}
              name={product.name}
              tag={product.tag}
              images={product.gallery}
            />

            <div className="product-detail-summary">
              <span className="product-brand">{product.brand}</span>
              <h1>{product.name}</h1>
              <p className="product-detail-description">{product.description}</p>
              <div className="product-detail-price">
                <span>
                  <small>Preço atual</small>
                  <strong>{product.price}</strong>
                </span>
                <del>{product.previousPrice}</del>
              </div>
              {whatsappUrl ? (
                <a
                  className="button product-detail-cta"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar pelo WhatsApp <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <p className="product-detail-contact-error" role="alert">
                  O contato pelo WhatsApp não está configurado no momento.
                </p>
              )}
              <p className="product-detail-price-note">
                Confirme preço e disponibilidade diretamente com a loja.
              </p>
            </div>
          </div>

          <div className="product-detail-panels">
            <section className="product-detail-panel">
              <h2>Especificações</h2>
              <ul className="product-detail-specs">
                {specifications.map((spec) => <li key={spec}>{spec}</li>)}
              </ul>
            </section>

            {details && (
              <section className="product-detail-panel">
                <h2>Sobre este notebook</h2>
                <ul className="product-detail-facts">
                  {details.condition && (
                    <li><strong>Condição</strong><span>{details.condition}</span></li>
                  )}
                  {details.battery && (
                    <li><strong>Bateria</strong><span>{details.battery}</span></li>
                  )}
                  {details.includedItems?.map((item) => (
                    <li key={item}><strong>Incluso</strong><span>{item}</span></li>
                  ))}
                  {details.installedSoftware?.map((software) => (
                    <li key={software}><strong>Programas</strong><span>{software}</span></li>
                  ))}
                  {details.warranty && (
                    <li><strong>Garantia</strong><span>{details.warranty}</span></li>
                  )}
                  {details.note && (
                    <li><strong>Destaque</strong><span>{details.note}</span></li>
                  )}
                </ul>
              </section>
            )}
          </div>

          <section className="product-detail-purchase">
            <div>
              <h2>Compra e atendimento</h2>
              <p>Parcelamento em até 12x no cartão; consulte as taxas.</p>
              <p>Para pagamento via PIX ou dinheiro, confirme o valor atualizado com a loja.</p>
              <p>
                Edifício Via Import Center, 1º andar, sala 208, ao lado da Feira dos Importados.
              </p>
              <span>@castroinfor</span>
            </div>
            <a
              className="product-detail-catalog-link"
              href={WHATSAPP_CATALOG_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver catálogo no WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
