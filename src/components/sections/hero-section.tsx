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
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-laptop-stage" aria-hidden="true">
          <div className="hero-laptop-glow" />
          <div className="hero-laptop-shadow" />
          <span className="hero-laptop-orbit" />
          <div className="hero-laptop">
            <div className="hero-laptop-screen">
              <span className="hero-laptop-camera" />
              <div className="hero-laptop-display">
                <span className="hero-screen-shine" />
                <div className="hero-screen-brand">
                  <span className="hero-screen-mark">
                    <i /><i /><i /><i />
                  </span>
                  <strong>CASTRO</strong>
                  <small>NOTEBOOKS</small>
                </div>
              </div>
            </div>
            <div className="hero-laptop-hinge" />
            <div className="hero-laptop-base">
              <div className="hero-laptop-keyboard">
                {Array.from({ length: 4 }, (_, row) => (
                  <div className="hero-keyboard-row" key={row}>
                    {Array.from({ length: 12 }, (_, key) => (
                      <i key={key} />
                    ))}
                  </div>
                ))}
                <div className="hero-keyboard-row hero-keyboard-row-bottom">
                  <i className="hero-keyboard-wide" />
                  <i />
                  <i />
                  <i className="hero-keyboard-spacebar" />
                  <i />
                  <i />
                  <i className="hero-keyboard-wide" />
                </div>
              </div>
              <div className="hero-laptop-trackpad" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
