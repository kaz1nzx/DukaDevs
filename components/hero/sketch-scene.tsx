import { depth, landing, phone, stage, system } from "./layout";

const line = "rgb(88 152 255 / 0.62)";
const soft = "rgb(88 152 255 / 0.34)";
const paper = "#090d16";

/** Caixa com diagonais: a convenção de wireframe para "imagem aqui". */
function ImageBox({ x, y, width, height }: { x: number; y: number; width: number; height: number }) {
  return (
    <g stroke={soft}>
      <rect x={x} y={y} width={width} height={height} stroke={line} />
      <path d={`M${x} ${y}l${width} ${height}M${x + width} ${y}l${-width} ${height}`} />
    </g>
  );
}

function Note({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} fontSize={12} fill="#7fb0ff" stroke="none">
      {children}
    </text>
  );
}

/** As mesmas três interfaces, ainda no rascunho. */
export function SketchScene() {
  return (
    <svg
      viewBox={`0 0 ${stage.width} ${stage.height}`}
      className="block h-auto w-full overflow-visible font-mono"
      fill="none"
      stroke={line}
      strokeWidth={1.25}
    >
      <defs>
        <pattern id="hero-dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgb(120 165 240 / 0.3)" stroke="none" />
        </pattern>
        <linearGradient id="hero-dots-fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.35" stopColor="#fff" />
          <stop offset="0.75" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="hero-dots-mask" maskUnits="userSpaceOnUse" x="-800" y="-60" width="2840" height="740">
          <rect x="-800" y="-60" width="2840" height="740" fill="url(#hero-dots-fade)" stroke="none" />
        </mask>
      </defs>
      <rect
        x={-800}
        y={-60}
        width={2840}
        height={740}
        fill="url(#hero-dots)"
        stroke="none"
        mask="url(#hero-dots-mask)"
      />

      {/* Sistema */}
      <g style={depth(-5)}>
        <rect {...system} rx={8} fill={paper} />
        <path d="M124 150V570" stroke={soft} />
        <rect x={20} y={174} width={40} height={16} />
        {[0, 1, 2, 3, 4].map((item) => (
          <path key={item} d={`M22 ${224 + item * 36}h${[46, 58, 52, 50, 56][item]}`} stroke={soft} />
        ))}
        <Note x={146} y={194}>
          lista de pedidos
        </Note>
        <rect x={290} y={176} width={96} height={30} rx={4} strokeDasharray="5 4" />
        {[0, 1, 2, 3, 4, 5].map((row) => (
          <g key={row} transform={`translate(0 ${236 + row * 52})`} stroke={soft}>
            <path d="M146 0H520M146 27h72" />
            <rect x={270} y={17} width={86} height={20} rx={4} stroke={line} />
          </g>
        ))}
      </g>

      {/* Landing page */}
      <g style={depth(6)}>
        <path d="M400 8h760M400 3v10M1160 3v10" stroke={soft} />
        <rect {...landing} rx={8} fill={paper} />
        <path d="M400 54h760" stroke={soft} />
        <Note x={424} y={42}>
          landing page
        </Note>
        <rect x={436} y={78} width={96} height={22} />
        <path d="M806 90h50M880 90h36M938 90h48" stroke={soft} />
        <rect x={1020} y={74} width={116} height={32} rx={4} />
        <rect x={436} y={146} width={368} height={40} />
        <rect x={436} y={196} width={380} height={40} />
        <Note x={448} y={171}>
          título
        </Note>
        <path d="M436 267h270M436 291h310" stroke={soft} />
        <rect x={436} y={328} width={184} height={46} rx={4} strokeDasharray="5 4" />
        <Note x={452} y={355}>
          botão de contato
        </Note>
        <path d="M648 352h86" stroke={soft} />
        <ImageBox x={870} y={120} width={266} height={262} />
        <path d="M436 412h700" stroke={soft} />
        {[436, 640, 844].map((x) => (
          <g key={x}>
            <rect x={x} y={432} width={20} height={14} />
            <path d={`M${x + 32} 440h96M${x} 467h158M${x} 483h112`} stroke={soft} />
          </g>
        ))}
      </g>

      {/* Agenda no celular */}
      <g style={depth(12)}>
        <rect {...phone} rx={20} fill={paper} />
        <path d="M1112 249h46" stroke={soft} />
        <Note x={1058} y={288}>
          agenda
        </Note>
        {[0, 1, 2, 3].map((day) => (
          <rect key={day} x={1058 + day * 39.5} y={308} width={35} height={46} rx={4} />
        ))}
        <path d="M1058 380h96" stroke={soft} />
        {[0, 1, 2, 3, 4, 5].map((slot) => (
          <rect
            key={slot}
            x={1058.5 + (slot % 2) * 79}
            y={398.5 + Math.floor(slot / 2) * 44}
            width={74}
            height={36}
            rx={4}
            stroke={soft}
          />
        ))}
        <rect x={1058} y={542} width={154} height={42} rx={4} strokeDasharray="5 4" />
      </g>
    </svg>
  );
}
