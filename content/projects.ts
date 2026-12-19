export type Project = {
  name: string;
  description: string;
  category: string;
  /** Caminho de uma imagem em /public. Ex.: "/projetos/minha-loja.png" (proporção 16:10). */
  image?: string;
  /** Descrição da imagem para leitores de tela. */
  imageAlt?: string;
  /** Endereço do projeto no ar. Sem ele, o card mostra "Ainda não publicado". */
  url?: string;
};

/**
 * Portfólio. Para adicionar um projeto, inclua um item nesta lista:
 *
 *   {
 *     name: "Nome do projeto",
 *     description: "O que foi desenvolvido, em uma ou duas frases.",
 *     category: "Landing Page",
 *     image: "/projetos/nome-do-projeto.png",
 *     imageAlt: "Tela inicial do projeto",
 *     url: "https://endereco-do-projeto.com.br",
 *   },
 *
 * O primeiro item ocupa a largura toda; os demais se distribuem em duas colunas
 * (se sobrar um sozinho na última linha, ele também ocupa a largura toda).
 */
export const projects: Project[] = [
  {
    name: "InkGestao",
    description:
      "Sistema de gestão para estúdios de tatuagem. Reúne orçamentos, agenda, sinais, ficha de saúde e financeiro, no celular e no computador.",
    category: "Sistema",
    image: "/projetos/inkgestao.webp",
    imageAlt: "Página inicial do InkGestao, com uma ficha de sessão de tatuagem",
    url: "https://inkgestao.vercel.app",
  },
  {
    name: "Itapê Extintores",
    description:
      "ExtinPro, sistema de gestão para empresas de extintores: estoque, vendas, financeiro, controle de validades e orçamentos em PDF. O link abre a demonstração, com dados fictícios.",
    category: "Sistema",
    image: "/projetos/itape-extintores.webp",
    imageAlt: "Visão geral do ExtinPro em modo demonstração, com vendas, despesas e estoque",
    url: "https://itapeextintores-delta.vercel.app/demo",
  },
];
