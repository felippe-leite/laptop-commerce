import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#" aria-label="Castro Notebooks, início">
        <Image
          className="brand-logo"
          src="/images/castro-notebooks-symbol.png"
          alt=""
          width={600}
          height={316}
          priority
        />
      </a>
      <nav className="main-nav" aria-label="Navegação principal">
        <a href="#catalogo">Notebooks</a>
        <a href="#sobre">Por que comprar aqui?</a>
      </nav>
      <a className="header-cta" href="#catalogo">
        Ver catálogo <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
