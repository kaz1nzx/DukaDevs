/**
 * Dados da empresa usados em todo o site.
 * Preencha aqui; nenhum componente precisa ser alterado.
 */
export const site = {
  name: "Duka Devs",
  title: "Duka Devs | Sites, sistemas e soluções digitais",
  description:
    "Desenvolvemos sites e sistemas personalizados que ajudam empresas a crescer, fortalecer sua presença digital e otimizar seus processos.",
  footerDescription:
    "Desenvolvimento de sites, sistemas e soluções digitais personalizadas.",

  /**
   * Número do WhatsApp com DDI e DDD, só dígitos. Ex.: "5511999998888".
   * Enquanto estiver vazio, os botões de WhatsApp não aparecem no site publicado.
   */
  whatsapp: "5515996448521",

  /** E-mail público exibido no contato e no rodapé. Vazio = não aparece. */
  email: "kauaadias2008@gmail.com",

  /** Só as redes com endereço preenchido aparecem no rodapé. */
  social: [
    { name: "Instagram", url: "https://www.instagram.com/dukadevs/" },
    { name: "LinkedIn", url: "" },
    { name: "GitHub", url: "" },
  ],
};

export const navigation = [
  { label: "Início", id: "inicio" },
  { label: "Serviços", id: "servicos" },
  { label: "Projetos", id: "projetos" },
  { label: "Sobre", id: "sobre" },
  { label: "Contato", id: "contato" },
] as const;
