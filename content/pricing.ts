/** Planos e valores definidos pela Duka Devs. `amount` é usado também nos dados para buscadores. */
export const landingPagePlan = {
  title: "Landing Page",
  amount: 500,
  description:
    "Criação de uma página profissional, moderna e responsiva para apresentar sua empresa ou serviço na internet.",
  includes: [
    "Design personalizado",
    "Layout responsivo",
    "Apresentação de serviços",
    "Botões de contato",
    "Integração com WhatsApp",
    "Publicação e configuração inicial",
  ],
  cta: "Solicitar Landing Page",
};

export const systemPlan = {
  title: "Sistema Exclusivo",
  amountLabel: "Investimento inicial",
  amount: 1499,
  /**
   * Parcelamento com juros. `monthlyRate` é a taxa ao mês (0.0299 = 2,99%): use a mesma que você
   * cobra ou que sua maquininha repassa. `counts` são as opções exibidas; 1 = à vista.
   */
  installments: {
    monthlyRate: 0.0299,
    counts: [1, 2, 3, 4, 5, 6],
  },
  description:
    "Sistemas desenvolvidos sob medida para atender às necessidades específicas de cada negócio.",
  customQuoteTitle: "Orçamento personalizado",
  customQuote:
    "O valor final depende das funcionalidades, integrações e complexidade do projeto.",
  cta: "Solicitar orçamento personalizado",
};
