import { depth, landing, phone, stage, system } from "./layout";

const ink = "#080b12";
const slate = "#455268";
const blue = "#0a69ea";
const signal = "#00a8ff";
const hairline = "rgb(160 184 226 / 0.16)";

const orders = [
  { id: "Pedido 318", step: "Recebido", tone: "#8390a6" },
  { id: "Pedido 317", step: "Em produção", tone: signal },
  { id: "Pedido 316", step: "Em produção", tone: signal },
  { id: "Pedido 315", step: "Pronto", tone: "#5fd6a4" },
  { id: "Pedido 314", step: "Entregue", tone: "#8390a6" },
  { id: "Pedido 313", step: "Entregue", tone: "#8390a6" },
];

const menu = ["Painel", "Pedidos", "Clientes", "Agenda", "Estoque"];

const blocks = [
  { x: 436, title: "Serviços" },
  { x: 640, title: "Como funciona" },
  { x: 844, title: "Onde estamos" },
];

const slots = ["09:00", "10:30", "14:00", "15:30", "16:00", "17:30"];

/** Interfaces prontas: sistema, landing page e agenda no celular. */
export function FinalScene() {
  return (
    <svg
      viewBox={`0 0 ${stage.width} ${stage.height}`}
      className="block h-auto w-full overflow-visible font-sans"
    >
      <defs>
        <clipPath id="hero-photo">
          <rect x={870} y={120} width={266} height={262} rx={4} />
        </clipPath>
        <linearGradient id="hero-slash" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#087bff" />
          <stop offset="1" stopColor="#00b8fc" />
        </linearGradient>
        <filter id="hero-shadow" x="-60%" y="-30%" width="220%" height="170%">
          <feDropShadow dx="0" dy="24" stdDeviation="28" floodColor="#02040a" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Sistema */}
      <g style={depth(-5)}>
        <rect {...system} rx={8} fill="#0f1623" stroke={hairline} filter="url(#hero-shadow)" />
        <path d="M124 150V570" stroke={hairline} />
        <path d="M30 176h14l-11 11H19z" fill={signal} />
        <path d="M48 176h9l-11 11h-9z" fill={signal} opacity={0.6} />
        {menu.map((item, index) => (
          <g key={item}>
            {item === "Pedidos" && (
              <rect x={10} y={208 + index * 36} width={104} height={30} rx={4} fill="#1c2638" />
            )}
            <text
              x={22}
              y={228 + index * 36}
              fontSize={13}
              fill={item === "Pedidos" ? "#f4f8fd" : "#8390a6"}
            >
              {item}
            </text>
          </g>
        ))}
        <text x={146} y={196} fontSize={20} fontWeight={600} letterSpacing={-0.5} fill="#f4f8fd">
          Pedidos
        </text>
        <rect x={290} y={176} width={96} height={30} rx={4} fill={blue} />
        <text x={338} y={195.5} fontSize={12.5} fontWeight={500} textAnchor="middle" fill="#fff">
          Novo pedido
        </text>
        {orders.map((order, index) => (
          <g key={order.id} transform={`translate(0 ${236 + index * 52})`}>
            <path d="M146 0H520" stroke={hairline} />
            <text x={146} y={31} fontSize={13.5} fill="#dfe8f5">
              {order.id}
            </text>
            <circle cx={276} cy={26.5} r={3.5} fill={order.tone} />
            <text x={288} y={31} fontSize={13} fill="#a3afc2">
              {order.step}
            </text>
          </g>
        ))}
      </g>

      {/* Landing page */}
      <g style={depth(6)}>
        <rect {...landing} rx={8} fill="#f4f8fd" filter="url(#hero-shadow)" />
        <path d="M400 54V28a8 8 0 0 1 8-8h744a8 8 0 0 1 8 8v26z" fill="#18202f" />
        <text x={424} y={42} fontSize={12.5} fill="#a3afc2">
          suaempresa.com.br
        </text>

        <text x={436} y={96} fontSize={18} fontWeight={600} letterSpacing={-0.4} fill={ink}>
          Sua empresa
        </text>
        {["Serviços", "Sobre", "Contato"].map((item, index) => (
          <text key={item} x={[806, 880, 938][index]} y={95} fontSize={13.5} fill={slate}>
            {item}
          </text>
        ))}
        <rect x={1020} y={74} width={116} height={32} rx={4} fill={ink} />
        <text x={1078} y={94.5} fontSize={13} fontWeight={500} textAnchor="middle" fill="#fff">
          Orçamento
        </text>

        <g fontSize={45} fontWeight={600} letterSpacing={-1.9} fill={ink}>
          <text x={434} y={182}>
            Fácil de entender,
          </text>
          <text x={434} y={232}>
            fácil de contratar.
          </text>
        </g>
        <g fontSize={16} fill={slate}>
          <text x={436} y={272}>
            Quem chega entende o que você faz
          </text>
          <text x={436} y={296}>
            e encontra o caminho para falar com você.
          </text>
        </g>
        <rect x={436} y={328} width={184} height={46} rx={4} fill={blue} />
        <text x={528} y={356.5} fontSize={15} fontWeight={500} textAnchor="middle" fill="#fff">
          Chamar no WhatsApp
        </text>
        <text x={648} y={356.5} fontSize={15} fontWeight={500} fill={ink}>
          Ver serviços
        </text>
        <path d="M648 363h86" stroke={ink} strokeOpacity={0.35} />

        <g clipPath="url(#hero-photo)">
          <rect x={870} y={120} width={266} height={262} fill="#d5e6fb" />
          <path d="M1010 120h130L863 382H733z" fill="url(#hero-slash)" />
          <path d="M1156 120h70L949 382h-70z" fill="#00a8ff" opacity={0.85} />
          <path d="M1244 120h120l-277 262H967z" fill={ink} />
        </g>

        <path d="M436 412H1136" stroke={ink} strokeOpacity={0.1} />
        {blocks.map((block) => (
          <g key={block.title}>
            <path d={`M${block.x + 11} 434h12l-11 10.4h-12z`} fill={blue} />
            <text x={block.x + 32} y={444} fontSize={15} fontWeight={600} fill={ink}>
              {block.title}
            </text>
            <rect x={block.x} y={464} width={158} height={6} rx={1} fill={ink} opacity={0.13} />
            <rect x={block.x} y={480} width={112} height={6} rx={1} fill={ink} opacity={0.13} />
          </g>
        ))}
      </g>

      {/* Agenda no celular */}
      <g style={depth(12)}>
        <rect
          {...phone}
          rx={20}
          fill="#0f1623"
          stroke="#33415a"
          strokeWidth={1.5}
          filter="url(#hero-shadow)"
        />
        <rect x={1112} y={247} width={46} height={5} rx={2.5} fill="#2a364b" />
        <text x={1058} y={290} fontSize={19} fontWeight={600} letterSpacing={-0.5} fill="#f4f8fd">
          Agenda
        </text>
        {["seg", "ter", "qua", "qui"].map((day, index) => (
          <g key={day} transform={`translate(${1058 + index * 39.5} 308)`}>
            <rect width={35} height={46} rx={4} fill={index === 2 ? "#f4f8fd" : "#1c2638"} />
            <text
              x={17.5}
              y={18}
              fontSize={10.5}
              textAnchor="middle"
              fill={index === 2 ? slate : "#a3afc2"}
            >
              {day}
            </text>
            <text
              x={17.5}
              y={36}
              fontSize={14.5}
              fontWeight={600}
              textAnchor="middle"
              fill={index === 2 ? ink : "#f4f8fd"}
            >
              {9 + index}
            </text>
          </g>
        ))}
        <text x={1058} y={384} fontSize={12} fill="#a3afc2">
          Escolha um horário
        </text>
        {slots.map((slot, index) => {
          const selected = slot === "14:00";
          return (
            <g
              key={slot}
              transform={`translate(${1058 + (index % 2) * 79} ${398 + Math.floor(index / 2) * 44})`}
            >
              <rect
                x={0.5}
                y={0.5}
                width={74}
                height={36}
                rx={4}
                fill={selected ? "#0d2c50" : "none"}
                stroke={selected ? signal : "#33415a"}
              />
              <text
                x={37.5}
                y={23}
                fontSize={13.5}
                textAnchor="middle"
                fill={selected ? "#fff" : "#dfe8f5"}
              >
                {slot}
              </text>
            </g>
          );
        })}
        <rect x={1058} y={542} width={154} height={42} rx={4} fill={blue} />
        <text x={1135} y={568} fontSize={14} fontWeight={500} textAnchor="middle" fill="#fff">
          Confirmar
        </text>
      </g>
    </svg>
  );
}
