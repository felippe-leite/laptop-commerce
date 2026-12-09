"use client";

import type { FormEvent } from "react";
import { openWhatsApp } from "@/lib/whatsapp";

export function ProductReviews({ productName }: { productName: string }) {
  function sendReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const comment = String(data.get("comment") ?? "").trim();
    if (!comment) {
      event.currentTarget.querySelector("textarea")?.focus();
      return;
    }

    openWhatsApp(`Olá! Quero avaliar o ${productName}.\nNota: ${data.get("rating")}/5\n\n${comment}`);
  }

  return (
    <section className="product-detail-panel product-reviews" id="avaliacoes">
      <h2>Avaliações do produto</h2>
      <p>Ainda não há avaliações publicadas. Já comprou este modelo? Conte como foi sua experiência.</p>
      <form onSubmit={sendReview}>
        <fieldset className="review-rating">
          <legend>Sua nota</legend>
          <div className="review-stars">
            {[1, 2, 3, 4, 5].map((rating) => (
              <label key={rating}>
                <input className="sr-only" type="radio" name="rating" value={rating} required />
                <span className="sr-only">{rating === 1 ? "1 estrela" : `${rating} estrelas`}</span>
                <span className="review-star" aria-hidden="true" />
              </label>
            ))}
          </div>
        </fieldset>
        <label>
          Sua avaliação
          <textarea name="comment" rows={3} required maxLength={600} />
        </label>
        <button type="submit" className="button button-dark">Enviar avaliação pelo WhatsApp</button>
      </form>
    </section>
  );
}
