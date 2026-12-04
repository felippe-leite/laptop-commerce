import Image from "next/image";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot" /> Seu próximo notebook está aqui</div>
        <h1>Mais tecnologia.<br /><span>Mais possibilidades.</span></h1>
        <p>
          Notebooks selecionados para estudar, trabalhar e criar. Escolha o seu
          e tire suas dúvidas direto com a gente.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="#catalogo">Explorar notebooks <span aria-hidden="true">↓</span></a>
          <span className="hero-note"><span className="note-star">✳</span> Atendimento próximo, sem complicação</span>
        </div>
        <div className="hero-proof">
          <div className="proof-avatars" aria-hidden="true"><span>R</span><span>M</span><span>A</span></div>
          <span><strong>Atendimento de verdade</strong><br />Ajuda para escolher o modelo certo</span>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-image">
          <Image
            src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=85"
            alt="Notebook aberto sobre uma mesa"
            fill
            priority
            sizes="(max-width: 640px) 100vw, 50vw"
            className="hero-photo"
          />
        </div>
        <div className="image-label"><span className="label-dot" /> Tecnologia que acompanha você</div>
        <div className="hero-sticker"><span>✦</span><strong>Seu próximo<br />começa aqui.</strong></div>
        <span className="hero-scribble" aria-hidden="true">✳</span>
      </div>
    </section>
  );
}
