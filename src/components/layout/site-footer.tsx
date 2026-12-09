import Link from "next/link";
import { INSTAGRAM_URL, WHATSAPP_DIRECT_URL } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link className="footer-name" href="/">Castro Notebooks</Link>
          <address>
            Edifício Via Import Center<br />
            1º andar, sala 208 · ao lado da Feira dos Importados
          </address>
        </div>
        <nav aria-label="Loja">
          <strong>Loja</strong>
          <Link href="/#catalogo">Ver notebooks</Link>
          <Link href="/gerenciar" prefetch={false}>Área do lojista</Link>
          <Link href="/#perguntas-frequentes">Perguntas frequentes</Link>
          <Link href="/#fale-conosco">Fale conosco</Link>
        </nav>
        <nav aria-label="Canais de atendimento">
          <strong>Atendimento</strong>
          <a href={WHATSAPP_DIRECT_URL} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
        </nav>
      </div>
      <small>© {new Date().getFullYear()} Castro Notebooks</small>
    </footer>
  );
}
