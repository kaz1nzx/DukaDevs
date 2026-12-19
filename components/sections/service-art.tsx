import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import type { ServiceType } from "@/lib/quote";

const ink = "#080b12";
const signal = "#00a8ff";

/** Só movimento de transform, disparado pelo hover da linha (.group no card). */
const move = "transition-transform duration-900 ease-cut";

function LandingArt() {
  return (
    <>
      <path d="M486.4 -200H631.4L-66.4 460H-211.4z" fill={signal} opacity={0.35} />
      <g className={`${move} group-hover:-translate-y-44 group-data-playing:-translate-y-44`}>
        <rect x={214} y={34} width={206} height={420} rx={5} fill="#f4f8fd" />
        <path d="M232 56h14l-10 9.4h-14z" fill="#0a69ea" />
        <path d="M330 60.5h18M356 60.5h18M382 60.5h18" stroke={ink} strokeOpacity={0.3} strokeWidth={3} />
        <text x={230} y={102} fontSize={20} fontWeight={600} letterSpacing={-0.8} fill={ink}>
          Seu serviço,
        </text>
        <text x={230} y={124} fontSize={20} fontWeight={600} letterSpacing={-0.8} fill={ink}>
          bem explicado.
        </text>
        <rect x={230} y={138} width={84} height={22} rx={3} fill="#0a69ea" />
        <text x={272} y={152.5} fontSize={9.5} fontWeight={500} textAnchor="middle" fill="#fff">
          Pedir orçamento
        </text>
        <rect x={230} y={178} width={174} height={92} rx={3} fill="#cfe2fb" />
        <path d="M340 178h64v60l-33.8 32h-127.6z" fill="#0a69ea" opacity={0.85} />
        {[0, 1, 2].map((item) => (
          <g key={item} transform={`translate(${230 + item * 60} 288)`}>
            <rect width={54} height={62} rx={3} fill="#fff" />
            <path d="M17 12h10l-7 6.6h-10z" fill={signal} />
            <path d="M10 34h34M10 43h22" stroke={ink} strokeOpacity={0.22} strokeWidth={3} />
          </g>
        ))}
        <rect x={230} y={366} width={174} height={56} rx={3} fill={ink} />
        <text x={244} y={398} fontSize={11.5} fontWeight={600} fill="#fff">
          Fale com a gente
        </text>
        <rect x={352} y={384} width={40} height={20} rx={3} fill={signal} />
      </g>
    </>
  );
}

function SystemArt() {
  const columns = [
    { x: 272, title: "Em produção" },
    { x: 372, title: "Pronto" },
  ];
  const cards = [
    { x: 172, y: 118 },
    { x: 172, y: 168 },
    { x: 272, y: 118 },
    { x: 372, y: 68 },
    { x: 372, y: 118 },
    { x: 372, y: 168 },
  ];
  return (
    <>
      {columns.map((column) => (
        <text key={column.x} x={column.x} y={50} fontSize={12} fontWeight={500} fill="#a3afc2">
          {column.title}
        </text>
      ))}
      {cards.map((card) => (
        <g key={`${card.x}-${card.y}`} transform={`translate(${card.x} ${card.y})`}>
          <rect width={88} height={42} rx={4} fill="#202a3d" />
          <path d="M10 15h40M10 27h58" stroke="#5b6a84" strokeWidth={4} />
        </g>
      ))}
      <rect x={272.5} y={68.5} width={87} height={41} rx={4} fill="none" stroke="#3a4862" strokeDasharray="4 4" />
      <g className={`${move} group-hover:translate-x-[100px] group-data-playing:translate-x-[100px]`}>
        <rect x={172} y={68} width={88} height={42} rx={4} fill={signal} />
        <path d="M182 83h40M182 95h58" stroke={ink} strokeOpacity={0.55} strokeWidth={4} />
      </g>
    </>
  );
}

function DigitalArt() {
  const steps = [
    { x: 290, y: 34, label: "Pedido no site" },
    { x: 221, y: 106, label: "Baixa no estoque" },
    { x: 152, y: 178, label: "Aviso ao cliente" },
  ];
  return (
    <>
      {/* As etapas descem na mesma diagonal do logo. */}
      {[0, 1].map((index) => {
        const { x, y } = steps[index];
        return (
          <g key={index} fill="none" strokeWidth={2}>
            <path d={`M${x + 34} ${y + 46}v13h-30v13`} stroke={ink} strokeOpacity={0.25} />
            <path
              d={`M${x + 34} ${y + 46}v13h-30v13`}
              pathLength={1}
              stroke="#0a69ea"
              strokeDasharray={1}
              className="transition-[stroke-dashoffset] duration-500 ease-cut [stroke-dashoffset:1] group-hover:[stroke-dashoffset:0] group-data-playing:[stroke-dashoffset:0]"
              style={{ transitionDelay: `${index * 320}ms` }}
            />
          </g>
        );
      })}
      {steps.map((step, index) => (
        <g key={step.label} transform={`translate(${step.x} ${step.y})`}>
          <rect width={162} height={46} rx={4} fill={index === 0 ? "#0a69ea" : ink} />
          <path d="M22 17h14l-11 11.5H11z" fill={index === 0 ? "#fff" : signal} />
          <text x={44} y={27.5} fontSize={12.5} fontWeight={500} fill="#fff">
            {step.label}
          </text>
        </g>
      ))}
    </>
  );
}

const art: Partial<Record<ServiceType, { Art: () => ReactNode; background: string }>> = {
  "landing-page": { Art: LandingArt, background: "bg-electric-deep" },
  sistema: { Art: SystemArt, background: "bg-raised" },
  "solucao-digital": { Art: DigitalArt, background: "bg-paper" },
};

/** Ilustração de cada serviço, alinhada à direita em qualquer proporção. */
export function ServiceArt({ id }: { id: ServiceType }) {
  const entry = art[id];
  if (!entry) return null;
  const { Art, background } = entry;
  return (
    <div aria-hidden="true" className={cx("h-full overflow-hidden select-none", background)}>
      <svg
        viewBox="0 0 480 260"
        preserveAspectRatio="xMaxYMid"
        className="block size-full overflow-visible font-sans"
      >
        <Art />
      </svg>
    </div>
  );
}
