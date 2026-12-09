import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="brand footer-brand" href="/" aria-label="Castro Notebooks, início">
        <Image
          className="brand-logo"
          src="/images/castro-notebooks-symbol.png"
          alt=""
          width={600}
          height={316}
        />
      </Link>
      <span>Seu próximo notebook, sem complicação.</span>
      <span>© {new Date().getFullYear()} Castro Notebooks</span>
    </footer>
  );
}
