import type { Drink } from "@/lib/types";

interface Props {
  name: string;
  kind: string;
  drink: Drink;
  colour: string;
  strength: number;
}

const bubbles = [
  [62, 168, 17], [112, 154, 12], [138, 184, 15], [88, 196, 9], [100, 126, 8],
];

/** A bag for coffee and a tin for tea. Filled bubbles on the label show strength. */
export default function Pack({ name, kind, drink, colour, strength }: Props) {
  const words = name.split(" ");
  const coffee = drink === "coffee";
  return (
    <svg viewBox="0 0 200 250" width="100%" height="100%" role="img" aria-label={`${name}, ${kind}`}>
      <ellipse cx="100" cy="234" rx="72" ry="7" fill="#17261f" opacity=".13" />
      {coffee ? (
        <>
          <path d="M34 34 H166 L172 226 Q172 232 166 232 H34 Q28 232 28 226 Z" fill={colour} />
          <path d="M34 34 H166 L167 54 H33 Z" fill="#000" opacity=".2" />
          <path d="M150 54 H167 L172 226 Q172 232 166 232 H156 Z" fill="#000" opacity=".1" />
          <rect x="30" y="24" width="140" height="12" rx="3" fill="#17261f" />
        </>
      ) : (
        <>
          <path d="M30 52 V220 Q30 234 100 234 Q170 234 170 220 V52 Z" fill={colour} />
          <path d="M148 52 H170 V220 Q170 227 148 231 Z" fill="#000" opacity=".1" />
          <path d="M26 30 Q26 18 100 18 Q174 18 174 30 V54 Q174 64 100 64 Q26 64 26 54 Z" fill="#17261f" />
          <ellipse cx="100" cy="30" rx="74" ry="11" fill="#33473d" />
        </>
      )}
      <g fill="#fff" fontFamily="'Bricolage Grotesque Variable', sans-serif">
        <text x="44" y="90" fontSize="23" fontWeight="700" letterSpacing="-.6">
          {words.map((w, i) => <tspan key={i} x="44" dy={i ? 23 : 0}>{w}</tspan>)}
        </text>
      </g>
      {bubbles.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y + 8} r={r - 1} fill={i < strength ? "#fff" : "none"} stroke="#fff" strokeWidth="1.5" />
      ))}
    </svg>
  );
}
