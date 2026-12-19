import type { ServiceType } from "@/lib/quote";

export type Service = {
  id: ServiceType;
  title: string;
  description: string;
  cta: string;
};

export const services: Service[] = [
  {
    id: "landing-page",
    title: "Landing Pages",
    description:
      "Páginas modernas e estratégicas para apresentar negócios, divulgar produtos e converter visitantes em clientes.",
    cta: "Quero uma landing page",
  },
  {
    id: "sistema",
    title: "Sistemas Personalizados",
    description:
      "Desenvolvimento de plataformas e sistemas exclusivos, adaptados às necessidades e aos processos de cada empresa.",
    cta: "Quero um sistema",
  },
  {
    id: "solucao-digital",
    title: "Soluções Digitais",
    description:
      "Desenvolvimento de ferramentas e experiências digitais para modernizar negócios e melhorar operações.",
    cta: "Quero uma solução digital",
  },
];
