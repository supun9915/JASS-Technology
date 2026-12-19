import type { Category } from "../data/products";

/**
 * Original vector illustrations (not manufacturer photos) so the site works
 * offline and carries no third-party image rights. Replace with real product
 * photography by editing ProductImage or adding an `image` field to products.
 */
const tones = [
  ["#0b1d2f", "#16395a"],
  ["#102A43", "#1d4ed8"],
  ["#0e3b52", "#0891b2"],
];

function Waves({ x, y, color = "#06B6D4" }: { x: number; y: number; color?: string }) {
  return (
    <g fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" opacity="0.9">
      <path d={`M${x} ${y - 14} a14 14 0 0 1 0 28`} />
      <path d={`M${x + 14} ${y - 28} a28 28 0 0 1 0 56`} opacity="0.7" />
      <path d={`M${x + 28} ${y - 42} a42 42 0 0 1 0 84`} opacity="0.45" />
    </g>
  );
}

function Art({ category, id }: { category: Category; id: string }) {
  const metal = "#cbd5e1";
  const dark = "#1e293b";
  switch (category) {
    case "RFID Readers":
      return (
        <g>
          <rect x="110" y="95" width="180" height="110" rx="14" fill={metal} />
          <rect x="110" y="95" width="180" height="26" rx="14" fill="#94a3b8" />
          <rect x="128" y="140" width="144" height="40" rx="6" fill={dark} />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={145 + i * 36} cy="160" r="8" fill="#06B6D4" opacity={0.5 + i * 0.12} />
          ))}
          <circle cx="126" cy="108" r="4" fill="#22c55e" />
          <Waves x={300} y={150} />
          <rect x="150" y="205" width="12" height="18" fill="#64748b" />
          <rect x="238" y="205" width="12" height="18" fill="#64748b" />
        </g>
      );
    case "RFID Handheld Readers": {
      const hash = id.length % 2;
      return (
        <g transform={hash ? "translate(0 0)" : "translate(8 0)"}>
          <rect x="150" y="60" width="100" height="150" rx="16" fill={dark} />
          <rect x="160" y="72" width="80" height="84" rx="6" fill="#0ea5e9" opacity="0.9" />
          <rect x="168" y="82" width="64" height="8" rx="3" fill="#fff" opacity="0.8" />
          <rect x="168" y="98" width="44" height="6" rx="3" fill="#fff" opacity="0.5" />
          <rect x="168" y="112" width="52" height="6" rx="3" fill="#fff" opacity="0.5" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={164 + i * 26} y="170" width="20" height="14" rx="4" fill="#475569" />
          ))}
          <path d="M165 210 h70 l-8 40 h-54 z" fill="#334155" />
          <rect x="196" y="40" width="8" height="24" fill="#64748b" />
          <Waves x={262} y={100} />
        </g>
      );
    }
    case "RFID Tags":
      return (
        <g>
          <rect x="105" y="105" width="190" height="90" rx="12" fill="#f8fafc" />
          <path
            d="M125 125 h150 v50 h-150 z M135 135 h130 v30 h-130 z M145 145 h110 v10 h-110"
            fill="none" stroke="#2563EB" strokeWidth="3" strokeLinejoin="round"
          />
          <rect x="185" y="138" width="30" height="24" rx="4" fill={dark} />
          <circle cx="200" cy="150" r="5" fill="#06B6D4" />
          <Waves x={304} y={150} />
        </g>
      );
    case "RFID Cards":
      return (
        <g transform="rotate(-8 200 150)">
          <rect x="105" y="90" width="190" height="120" rx="14" fill="#f8fafc" />
          <rect x="105" y="90" width="190" height="120" rx="14" fill="none" stroke="#94a3b8" strokeWidth="2" />
          <rect x="125" y="115" width="38" height="30" rx="5" fill="#fbbf24" />
          <path d="M125 130 h38 M144 115 v30" stroke="#b45309" strokeWidth="1.5" />
          <rect x="125" y="170" width="90" height="8" rx="3" fill="#cbd5e1" />
          <rect x="125" y="186" width="60" height="6" rx="3" fill="#e2e8f0" />
          <Waves x={255} y={135} color="#2563EB" />
        </g>
      );
    case "RFID Antennas":
      return (
        <g>
          <rect x="120" y="70" width="160" height="150" rx="10" fill={metal} />
          <rect x="132" y="82" width="136" height="126" rx="6" fill="#e2e8f0" />
          <circle cx="200" cy="145" r="40" fill="none" stroke="#2563EB" strokeWidth="4" />
          <circle cx="200" cy="145" r="22" fill="none" stroke="#06B6D4" strokeWidth="4" />
          <circle cx="200" cy="145" r="5" fill={dark} />
          <rect x="192" y="220" width="16" height="22" fill="#64748b" />
          <rect x="165" y="242" width="70" height="8" rx="3" fill="#475569" />
          <path d="M282 150 q 30 -20 55 0" fill="none" stroke="#06B6D4" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case "RFID Printers":
      return (
        <g>
          <rect x="105" y="100" width="190" height="110" rx="14" fill={metal} />
          <rect x="105" y="100" width="190" height="40" rx="14" fill="#94a3b8" />
          <rect x="125" y="155" width="150" height="10" rx="3" fill={dark} />
          <rect x="140" y="170" width="120" height="46" rx="3" fill="#f8fafc" />
          <rect x="150" y="180" width="80" height="6" rx="2" fill="#94a3b8" />
          <rect x="150" y="192" width="50" height="6" rx="2" fill="#cbd5e1" />
          <circle cx="262" cy="188" r="6" fill="#06B6D4" />
          <circle cx="125" cy="120" r="5" fill="#22c55e" />
          <Waves x={300} y={160} />
        </g>
      );
    default:
      return (
        <g>
          {/* wall plate + arm bracket */}
          <rect x="110" y="80" width="22" height="140" rx="4" fill="#94a3b8" />
          <circle cx="121" cy="100" r="4" fill="#475569" />
          <circle cx="121" cy="200" r="4" fill="#475569" />
          <rect x="132" y="130" width="90" height="18" rx="4" fill={metal} />
          <path d="M132 190 L200 148" stroke={metal} strokeWidth="10" strokeLinecap="round" />
          {/* mounted panel */}
          <rect x="214" y="84" width="70" height="100" rx="8" fill="#f8fafc" />
          <circle cx="249" cy="134" r="20" fill="none" stroke="#2563EB" strokeWidth="4" />
          <circle cx="249" cy="134" r="4" fill={dark} />
          {/* cable */}
          <path d="M249 184 q 0 40 50 38 t 60 -14" fill="none" stroke="#06B6D4" strokeWidth="6" strokeLinecap="round" />
          <rect x="352" y="198" width="22" height="20" rx="4" fill={dark} />
        </g>
      );
  }
}

export default function ProductImage({
  category,
  id,
  view = 0,
  className = "",
  label,
}: {
  category: Category;
  id: string;
  view?: number;
  className?: string;
  label?: string;
}) {
  const [a, b] = tones[(view + (id.length % 3)) % tones.length];
  const gid = `g-${id}-${view}`;
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={label ?? `${category} illustration`}
      className={`block h-full w-full ${className}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
        <pattern id={`dots-${gid}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#fff" opacity="0.08" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={`url(#${gid})`} />
      <rect width="400" height="300" fill={`url(#dots-${gid})`} />
      <g transform={view === 1 ? "translate(0 6) scale(1)" : view === 2 ? "translate(-30 -10) scale(1.15)" : undefined}>
        <Art category={category} id={id} />
      </g>
    </svg>
  );
}
