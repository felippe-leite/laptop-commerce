const benefits = [
  {
    number: "01",
    title: "Ajuda para escolher",
    description: "Conte como pretende usar e receba uma indicação que combina com a sua rotina.",
  },
  {
    number: "02",
    title: "Conversa direta",
    description: "Tire dúvidas sobre configuração, estado e disponibilidade com atendimento pelo WhatsApp.",
  },
  {
    number: "03",
    title: "Sem compromisso",
    description: "Compare as opções no seu tempo. A decisão é sua, sem pressão.",
  },
];

export function BenefitsSection() {
  return (
    <section className="why-section" id="sobre">
      <div className="why-inner">
        <div className="why-heading">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Comprar pode ser simples</div>
          <h2>Escolha com calma.<br /><span>Compre com confiança.</span></h2>
          <p>Sem robôs e sem complicação: você conversa com uma pessoa de verdade e encontra a opção que faz sentido para você.</p>
          <a className="button button-brand" href="#catalogo">Escolher meu notebook <span aria-hidden="true">↗</span></a>
        </div>
        <div className="benefit-list">
          {benefits.map((benefit) => (
            <article className="benefit" key={benefit.number}>
              <span className="benefit-number">{benefit.number}</span>
              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
              <span className="benefit-icon" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
