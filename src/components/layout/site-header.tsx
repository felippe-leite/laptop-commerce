import Image from "next/image";
import Link from "next/link";
import { WHATSAPP_CATALOG_URL } from "@/lib/whatsapp";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Castro Notebooks, início">
        <Image
          className="brand-logo"
          src="/images/castro-notebooks-symbol.png"
          alt=""
          width={600}
          height={316}
          priority
        />
      </Link>
      <nav className="main-nav" aria-label="Navegação principal">
        <Link href="/#catalogo">Notebooks</Link>
        <Link href="/#sobre">Por que comprar aqui?</Link>
      </nav>
      <a className="header-cta" href={WHATSAPP_CATALOG_URL} target="_blank" rel="noopener noreferrer">
        Catálogo WhatsApp <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
