"use client";

import { WhatsAppIcon } from "@/components/icons/site-icons";
import { openWhatsApp } from "@/lib/whatsapp";

export function ContactSection() {
  return (
    <section className="bottom-cta" id="fale-conosco">
      <div>
        <h2>Fale conosco</h2>
        <p>Precisa escolher um modelo ou quer combinar a retirada? Fale com a loja.</p>
        <a className="bottom-cta-email" href="mailto:castroinformaticabsb@gmail.com">
          castroinformaticabsb@gmail.com
        </a>
      </div>
      <button
        className="button button-dark"
        type="button"
        onClick={() => openWhatsApp("Olá! Estou olhando o catálogo de notebooks e gostaria de tirar algumas dúvidas.")}
      >
        <WhatsAppIcon className="contact-whatsapp-icon" />
        Falar pelo WhatsApp <span aria-hidden="true">↗</span>
      </button>
    </section>
  );
}
