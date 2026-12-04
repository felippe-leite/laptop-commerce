"use client";

import { openWhatsApp } from "@/lib/whatsapp";

export function ContactSection() {
  return (
    <section className="bottom-cta">
      <div className="bottom-cta-icon" aria-hidden="true">✳</div>
      <div>
        <h2>Ficou com alguma dúvida?</h2>
        <p>Chame no WhatsApp. Vamos ajudar você a encontrar o notebook ideal.</p>
      </div>
      <button
        className="button button-dark"
        type="button"
        onClick={() => openWhatsApp("Olá! Estou olhando o catálogo de notebooks e gostaria de tirar algumas dúvidas.")}
      >
        Falar pelo WhatsApp <span aria-hidden="true">↗</span>
      </button>
    </section>
  );
}
