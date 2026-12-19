# Site da Duka Devs

Next.js 16, TypeScript, Tailwind CSS 4, Motion (Framer Motion) e Lucide.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # versão de produção
npm run lint
npm test           # build + testes no Google Chrome instalado
```

## Antes de publicar

Em `content/site.ts`, preencha o e-mail público e as redes sociais, se quiser exibi-los. O que estiver vazio não aparece no site publicado.

Os pedidos de orçamento chegam no WhatsApp definido nesse mesmo arquivo. Para receber também por e-mail, configure `RESEND_API_KEY` e `QUOTE_EMAIL_TO` (veja `.env.example`).

### Como o formulário entrega a solicitação

| Configuração | O que acontece |
| --- | --- |
| Resend configurado | A solicitação chega por e-mail, e o visitante pode continuar no WhatsApp. |
| Só o WhatsApp preenchido (atual) | A conversa abre com a solicitação já escrita; o visitante toca em enviar. |
| Nenhum dos dois | O visitante vê um aviso de erro e não perde o que digitou. |

## Preços e parcelamento

Ficam em `content/pricing.ts`. No Sistema Exclusivo, `monthlyRate` é a taxa de juros ao mês (`0.0299` = 2,99%) e `counts` são as opções de parcelas (`1` = à vista). O valor de cada parcela, o total e a taxa anual são calculados sozinhos, no card, no formulário e na mensagem do WhatsApp.

## Adicionar um projeto

Coloque a imagem (proporção 16:10, com pelo menos 1600 px de largura) em `public/projetos/` e inclua um item em `content/projects.ts`:

```ts
{
  name: "Nome do projeto",
  description: "O que foi desenvolvido, em uma ou duas frases.",
  category: "Landing Page",
  image: "/projetos/nome-do-projeto.png",
  imageAlt: "Tela inicial do projeto",
  url: "https://endereco-do-projeto.com.br",
},
```

O primeiro item vira o destaque. O botão "Visualizar projeto" aparece quando há `url`.

## Publicar na Vercel

Importe o repositório na Vercel (a configuração é detectada sozinha) e cadastre as variáveis de `.env.example` em Settings > Environment Variables. Com domínio próprio, defina também `NEXT_PUBLIC_SITE_URL`.

## Onde fica cada coisa

- `content/`: textos, preços, projetos e contatos
- `components/sections/`: uma seção da página por arquivo
- `components/hero/`: ilustração do topo (rascunho e interface pronta)
- `components/ui/`: botões, títulos e animação de entrada
- `lib/`: validação, envio e formatação
- `assets/brand/logo-original.png`: logo oficial; `public/brand/` tem os recortes usados no site
- `app/globals.css`: cores, tipografia e o ângulo da marca (`--lean`)
