const questions = [
  {
    title: "Qual é a garantia do notebook?",
    answer: "Quando informada, a garantia aparece na seção “Sobre este notebook”. Confirme com a loja o prazo e a cobertura do modelo escolhido.",
  },
  {
    title: "Posso parcelar a compra?",
    answer: "Você pode parcelar em até 12 vezes no cartão. Consulte as taxas e confirme com a loja o valor para pagamento via Pix ou dinheiro.",
  },
  {
    title: "Onde posso retirar o notebook?",
    answer: "A loja fica no Edifício Via Import Center, 1º andar, sala 208, ao lado da Feira dos Importados. Combine a retirada e consulte as opções de entrega pelo WhatsApp.",
  },
  {
    title: "O notebook já vem formatado? Posso pedir um upgrade?",
    answer: "Os programas informados aparecem na ficha de cada modelo. Consulte a loja sobre formatação e sobre a compatibilidade de upgrades de memória ou armazenamento.",
  },
];

export function ShoppingGuide() {
  return (
    <section className="shopping-guide section-wrap" id="perguntas-frequentes" aria-labelledby="faq-title">
      <h2 id="faq-title">Perguntas frequentes</h2>
      {questions.map(({ title, answer }) => (
        <details key={title}>
          <summary>{title}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </section>
  );
}
