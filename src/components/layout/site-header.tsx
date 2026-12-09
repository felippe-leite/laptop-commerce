import Image from "next/image";
import Link from "next/link";
import { CartButton } from "@/components/cart/cart-button";
import {
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/icons/site-icons";
import { SiteNavigation } from "@/components/layout/site-navigation";
import { INSTAGRAM_URL, WHATSAPP_DIRECT_URL } from "@/lib/whatsapp";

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
      <SiteNavigation />
      <div className="header-actions">
        <a
          className="header-social-link"
          href={WHATSAPP_DIRECT_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar pelo WhatsApp"
        >
          <WhatsAppIcon />
          <span>WhatsApp</span>
        </a>
        <a
          className="header-social-link"
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visitar Instagram da Castro Notebooks"
        >
          <InstagramIcon />
          <span>Instagram</span>
        </a>
        <CartButton />
      </div>
    </header>
  );
}
