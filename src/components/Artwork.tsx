import { useId } from "react";
import type { ArtSpec, Aspect, ProjectImage } from "../types";

const SIZES: Record<Aspect, [number, number]> = {
  portrait: [800, 1000],
  landscape: [1200, 800],
  square: [1000, 1000],
  wide: [1600, 900],
  tall: [800, 1200],
};

export const RATIOS: Record<Aspect, string> = {
  portrait: "4 / 5",
  landscape: "3 / 2",
  square: "1 / 1",
  wide: "16 / 9",
  tall: "2 / 3",
};

const FALLBACK = ["#F4F2ED", "#0F0F10", "#FF4B2B", "#2F4BFF"];
const DISPLAY = "var(--font-display)";
const MONO = "var(--font-mono)";

function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Ctx {
  w: number;
  h: number;
  c: string[];
  text: string;
  sub?: string;
  r: () => number;
  id: string;
}

/* ---------- Motifs ---------- */

function Poster({ w, h, c, text, sub, r }: Ctx) {
  const lines = text.toUpperCase().split(" ");
  const longest = Math.max(...lines.map((l) => l.length));
  const fs = Math.min(h * 0.2, (w * 0.86) / (longest * 0.6), (h * 0.36) / (lines.length * 0.9));
  const cx = w * (0.52 + r() * 0.3);
  const cy = h * (0.28 + r() * 0.12);
  const rad = Math.min(w, h) * (0.28 + r() * 0.1);
  const last = h * 0.93;
  return (
    <>
      <rect width={w} height={h} fill={c[0]} />
      <circle cx={cx} cy={cy} r={rad} fill={c[2]} />
      <circle cx={w * 0.22} cy={h * 0.5} r={rad * 0.45} fill={c[3]} style={{ mixBlendMode: "multiply" }} />
      <rect x={w * 0.07} y={h * 0.045} width={w * 0.86} height={Math.max(2, h * 0.004)} fill={c[1]} />
      {sub && (
        <text x={w * 0.07} y={h * 0.095} fontSize={w * 0.026} fill={c[1]} fontFamily={MONO} letterSpacing={w * 0.003}>
          {sub.toUpperCase()}
        </text>
      )}
      {lines.map((l, i) => (
        <text
          key={i}
          x={w * 0.065}
          y={last - (lines.length - 1 - i) * fs * 0.9}
          fontSize={fs}
          fontWeight={800}
          fill={c[1]}
          fontFamily={DISPLAY}
          letterSpacing={-fs * 0.04}
        >
          {l}
        </text>
      ))}
    </>
  );
}

function Logo({ w, h, c, text, r }: Ctx) {
  const cx = w / 2;
  const cy = h * 0.43;
  const s = Math.min(w, h) * 0.24;
  const variant = Math.floor(r() * 3);
  const letter = text.charAt(0).toUpperCase();
  let mark;
  if (variant === 0) {
    mark = (
      <>
        <circle cx={cx - s * 0.2} cy={cy} r={s} fill={c[2]} />
        <circle cx={cx + s * 0.45} cy={cy} r={s * 0.65} fill={c[3]} style={{ mixBlendMode: "multiply" }} />
      </>
    );
  } else if (variant === 1) {
    mark = (
      <>
        <rect x={cx - s} y={cy - s} width={s} height={s} fill={c[2]} />
        <circle cx={cx + s / 2} cy={cy - s / 2} r={s / 2} fill={c[1]} />
        <path d={`M${cx - s} ${cy + s} L${cx - s} ${cy} A${s} ${s} 0 0 1 ${cx} ${cy + s} Z`} fill={c[3]} />
        <rect x={cx} y={cy} width={s} height={s} fill={c[1]} opacity={0.15} />
      </>
    );
  } else {
    mark = (
      <>
        <rect x={cx - s} y={cy - s} width={s * 2} height={s * 2} rx={s * 0.5} fill={c[2]} />
        <text x={cx} y={cy + s * 0.55} textAnchor="middle" fontSize={s * 1.6} fontWeight={800} fill={c[0]} fontFamily={DISPLAY}>
          {letter}
        </text>
      </>
    );
  }
  return (
    <>
      <rect width={w} height={h} fill={c[0]} />
      {mark}
      <text x={cx} y={h * 0.8} textAnchor="middle" fontSize={s * 0.42} fontWeight={800} fill={c[1]} fontFamily={DISPLAY} letterSpacing={-s * 0.01}>
        {text}
      </text>
      <text x={cx} y={h * 0.86} textAnchor="middle" fontSize={s * 0.13} fill={c[1]} fontFamily={MONO} letterSpacing={s * 0.04} opacity={0.6}>
        DEMO IDENTITY
      </text>
    </>
  );
}

function Social({ w, h, c, text, r }: Ctx) {
  const portrait = h > w * 1.1;
  if (portrait) {
    const bg = c[Math.floor(r() * 2) === 0 ? 0 : 3];
    const fg = bg === c[0] ? c[1] : c[0];
    const lines = (text || "Hello").toUpperCase().split(" ");
    const fs = Math.min(w * 0.3, (w * 0.84) / (Math.max(...lines.map((l) => l.length)) * 0.6));
    return (
      <>
        <rect width={w} height={h} fill={bg} />
        <circle cx={w * 0.78} cy={h * 0.2} r={w * 0.2} fill={c[2]} />
        <rect x={w * 0.07} y={h * 0.06} width={w * 0.14} height={w * 0.14} rx={w * 0.07} fill={fg} opacity={0.9} />
        <rect x={w * 0.24} y={h * 0.075} width={w * 0.28} height={w * 0.025} rx={w * 0.012} fill={fg} opacity={0.8} />
        <rect x={w * 0.24} y={h * 0.105} width={w * 0.18} height={w * 0.02} rx={w * 0.01} fill={fg} opacity={0.4} />
        {lines.map((l, i) => (
          <text key={i} x={w * 0.07} y={h * 0.55 + i * fs * 0.92} fontSize={fs} fontWeight={800} fill={fg} fontFamily={DISPLAY} letterSpacing={-fs * 0.04}>
            {l}
          </text>
        ))}
        <rect x={w * 0.07} y={h * 0.82} width={w * 0.44} height={h * 0.07} rx={h * 0.035} fill={c[2]} />
        <text x={w * 0.29} y={h * 0.867} textAnchor="middle" fontSize={w * 0.03} fill={c[1]} fontFamily={MONO}>
          READ MORE →
        </text>
      </>
    );
  }
  const cols = 3;
  const cell = w / cols;
  const tiles = [];
  for (let i = 0; i < cols * Math.round(h / cell); i++) {
    const x = (i % cols) * cell;
    const y = Math.floor(i / cols) * cell;
    const bg = c[Math.floor(r() * 4)];
    const fg = bg === c[1] ? c[0] : c[1];
    const shape = Math.floor(r() * 3);
    tiles.push(
      <g key={i}>
        <rect x={x} y={y} width={cell} height={cell} fill={bg} />
        {shape === 0 && <circle cx={x + cell / 2} cy={y + cell / 2} r={cell * 0.28} fill={c[(Math.floor(r() * 3) + 1) % 4]} />}
        {shape === 1 && <rect x={x + cell * 0.2} y={y + cell * 0.2} width={cell * 0.6} height={cell * 0.14} fill={fg} />}
        {shape === 2 && <path d={`M${x} ${y + cell} A${cell} ${cell} 0 0 1 ${x + cell} ${y} L${x + cell} ${y + cell} Z`} fill={c[2]} opacity={0.9} />}
        {i % 4 === 0 && (
          <text x={x + cell * 0.08} y={y + cell * 0.92} fontSize={cell * 0.2} fontWeight={800} fill={fg} fontFamily={DISPLAY}>
            {text.slice(0, 6) || "Hi"}
          </text>
        )}
      </g>,
    );
  }
  return <>{tiles}</>;
}

function Pattern({ w, h, c, r }: Ctx) {
  const size = Math.min(w, h) / (3 + Math.floor(r() * 2));
  const cols = Math.ceil(w / size);
  const rows = Math.ceil(h / size);
  const items = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const px = x * size;
      const py = y * size;
      const k = (x + y * 2 + Math.floor(r() * 2)) % 4;
      const col = c[(k % 3) + 1];
      items.push(
        <g key={`${x}-${y}`}>
          {k === 0 && <circle cx={px + size / 2} cy={py + size / 2} r={size * 0.32} fill={col} />}
          {k === 1 && <rect x={px + size * 0.2} y={py + size * 0.2} width={size * 0.6} height={size * 0.6} fill={col} />}
          {k === 2 && <path d={`M${px + size * 0.15} ${py + size * 0.85} A${size * 0.7} ${size * 0.7} 0 0 1 ${px + size * 0.85} ${py + size * 0.15} L${px + size * 0.85} ${py + size * 0.85} Z`} fill={col} />}
          {k === 3 && <rect x={px + size * 0.1} y={py + size * 0.42} width={size * 0.8} height={size * 0.16} fill={col} />}
        </g>,
      );
    }
  }
  return (
    <>
      <rect width={w} height={h} fill={c[0]} />
      {items}
    </>
  );
}

function Packaging({ w, h, c, text, sub, r }: Ctx) {
  const can = r() > 0.55;
  const bw = w * 0.36;
  const bh = h * 0.56;
  const x = w / 2 - bw / 2;
  const y = h * 0.2;
  return (
    <>
      <rect width={w} height={h} fill={c[0]} />
      <rect y={h * 0.78} width={w} height={h * 0.22} fill={c[1]} opacity={0.06} />
      <ellipse cx={w / 2} cy={y + bh + h * 0.012} rx={bw * 0.7} ry={h * 0.03} fill={c[1]} opacity={0.18} />
      {can ? (
        <>
          <rect x={x} y={y} width={bw} height={bh} fill={c[2]} />
          <ellipse cx={w / 2} cy={y} rx={bw / 2} ry={h * 0.03} fill={c[3]} />
          <ellipse cx={w / 2} cy={y + bh} rx={bw / 2} ry={h * 0.03} fill={c[2]} />
        </>
      ) : (
        <>
          <rect x={x} y={y} width={bw} height={bh} fill={c[2]} />
          <path d={`M${x} ${y} L${x + bw * 0.22} ${y - h * 0.05} L${x + bw * 1.22} ${y - h * 0.05} L${x + bw} ${y} Z`} fill={c[3]} />
          <path d={`M${x + bw} ${y} L${x + bw * 1.22} ${y - h * 0.05} L${x + bw * 1.22} ${y + bh - h * 0.05} L${x + bw} ${y + bh} Z`} fill={c[1]} opacity={0.35} />
        </>
      )}
      <circle cx={w / 2} cy={y + bh * 0.36} r={bw * 0.26} fill={c[0]} />
      <text x={w / 2} y={y + bh * 0.62} textAnchor="middle" fontSize={bw * 0.2} fontWeight={800} fill={c[0]} fontFamily={DISPLAY}>
        {text}
      </text>
      {sub && (
        <text x={w / 2} y={y + bh * 0.72} textAnchor="middle" fontSize={bw * 0.07} fill={c[0]} fontFamily={MONO} letterSpacing={bw * 0.01}>
          {sub.toUpperCase()}
        </text>
      )}
    </>
  );
}

function TypeArt({ w, h, c, text }: Ctx) {
  const word = text.toUpperCase();
  const fs = Math.min(h * 0.5, (w * 0.95) / (word.length * 0.62));
  const rows = Math.max(2, Math.round(h / (fs * 0.85)));
  return (
    <>
      <rect width={w} height={h} fill={c[0]} />
      {Array.from({ length: rows }).map((_, i) => (
        <text
          key={i}
          x={w * 0.03}
          y={(h / rows) * (i + 1) - (h / rows) * 0.12}
          fontSize={fs}
          fontWeight={800}
          fontFamily={DISPLAY}
          letterSpacing={-fs * 0.04}
          fill={i % 2 === 0 ? c[1] : "none"}
          stroke={i % 2 === 0 ? "none" : c[2]}
          strokeWidth={Math.max(2, fs * 0.012)}
        >
          {word}
        </text>
      ))}
    </>
  );
}

function Mockup({ w, h, c, text, id, r }: Ctx) {
  const cw = w * 0.38;
  const ch = cw * 0.6;
  const rot = -8 + r() * 6;
  return (
    <>
      <defs>
        <filter id={`${id}s`} x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy={h * 0.012} stdDeviation={w * 0.012} floodColor="#000" floodOpacity="0.22" />
        </filter>
      </defs>
      <rect width={w} height={h} fill={c[0]} />
      <rect width={w} height={h} fill={c[1]} opacity={0.05} />
      <g transform={`translate(${w * 0.18} ${h * 0.5}) rotate(${rot})`} filter={`url(#${id}s)`}>
        <rect width={w * 0.34} height={h * 0.46} fill="#fff" />
        <rect x={w * 0.03} y={h * 0.04} width={w * 0.1} height={h * 0.012} fill={c[2]} />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={w * 0.03} y={h * 0.1 + i * h * 0.03} width={w * (0.28 - i * 0.03)} height={h * 0.008} fill={c[1]} opacity={0.35} />
        ))}
      </g>
      <g transform={`translate(${w * 0.46} ${h * 0.2}) rotate(${-rot})`} filter={`url(#${id}s)`}>
        <rect width={cw} height={ch} fill={c[2]} />
        <text x={cw / 2} y={ch * 0.58} textAnchor="middle" fontSize={cw * 0.16} fontWeight={800} fill={c[0]} fontFamily={DISPLAY}>
          {text}
        </text>
      </g>
      <g transform={`translate(${w * 0.5} ${h * 0.55}) rotate(${rot / 2})`} filter={`url(#${id}s)`}>
        <rect width={cw} height={ch} fill={c[0]} stroke={c[1]} strokeOpacity={0.15} />
        <circle cx={cw * 0.18} cy={ch * 0.3} r={cw * 0.07} fill={c[3]} />
        <rect x={cw * 0.1} y={ch * 0.6} width={cw * 0.5} height={ch * 0.05} fill={c[1]} opacity={0.7} />
        <rect x={cw * 0.1} y={ch * 0.72} width={cw * 0.35} height={ch * 0.04} fill={c[1]} opacity={0.35} />
      </g>
    </>
  );
}

function Portrait({ w, h, c }: Ctx) {
  return (
    <>
      <rect width={w} height={h} fill={c[2]} />
      <circle cx={w * 0.72} cy={h * 0.25} r={w * 0.22} fill={c[3]} opacity={0.9} />
      <circle cx={w / 2} cy={h * 0.4} r={w * 0.17} fill={c[1]} />
      <path d={`M${w * 0.12} ${h} C${w * 0.12} ${h * 0.68} ${w * 0.88} ${h * 0.68} ${w * 0.88} ${h} Z`} fill={c[1]} />
      <text x={w * 0.06} y={h * 0.95} fontSize={w * 0.032} fill={c[0]} fontFamily={MONO} letterSpacing={w * 0.004}>
        PHOTO PLACEHOLDER
      </text>
    </>
  );
}

function Photo({ w, h, c, id, r }: Ctx) {
  const sunX = w * (0.3 + r() * 0.4);
  const hill = (base: number, amp: number) => {
    const pts = [`M0 ${h}`, `L0 ${h * base}`];
    const steps = 6;
    for (let i = 1; i <= steps; i++) pts.push(`Q${(w / steps) * (i - 0.5)} ${h * (base - amp * (r() + 0.3))} ${(w / steps) * i} ${h * (base + (r() - 0.5) * amp)}`);
    pts.push(`L${w} ${h} Z`);
    return pts.join(" ");
  };
  return (
    <>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c[0]} />
          <stop offset="1" stopColor={c[3]} />
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#${id}g)`} />
      <circle cx={sunX} cy={h * 0.38} r={Math.min(w, h) * 0.17} fill={c[2]} />
      <circle cx={sunX} cy={h * 0.38} r={Math.min(w, h) * 0.26} fill="none" stroke={c[1]} strokeOpacity={0.5} strokeWidth={2} />
      <path d={hill(0.66, 0.12)} fill={c[3]} opacity={0.8} />
      <path d={hill(0.78, 0.1)} fill={c[0]} opacity={0.9} />
      <path d={hill(0.9, 0.06)} fill="#000" opacity={0.5} />
      <rect x={w * 0.62} y={h * 0.18} width={w * 0.012} height={h * 0.5} fill={c[1]} opacity={0.7} />
      <circle cx={w * 0.626} cy={h * 0.18} r={Math.min(w, h) * 0.035} fill={c[1]} />
    </>
  );
}

function Ui({ w, h, c, text, r }: Ctx) {
  const wide = w > h * 1.1;
  const wire = c[1] === "#9A9A9A";
  const card = (x: number, y: number, cw: number, ch: number, i: number) => (
    <g key={i}>
      <rect x={x} y={y} width={cw} height={ch} rx={ch * 0.1} fill="#fff" stroke={c[1]} strokeOpacity={wire ? 0.4 : 0.1} />
      <rect x={x + cw * 0.06} y={y + ch * 0.08} width={cw * 0.88} height={ch * 0.5} rx={ch * 0.06} fill={wire ? c[2] : c[(i % 2) + 2]} opacity={wire ? 1 : 0.85} />
      <rect x={x + cw * 0.06} y={y + ch * 0.68} width={cw * 0.55} height={ch * 0.07} fill={c[1]} opacity={0.8} />
      <rect x={x + cw * 0.06} y={y + ch * 0.82} width={cw * 0.35} height={ch * 0.05} fill={c[1]} opacity={0.35} />
    </g>
  );
  if (wide) {
    return (
      <>
        <rect width={w} height={h} fill={c[0]} />
        <rect x={w * 0.05} y={h * 0.08} width={w * 0.9} height={h * 0.84} rx={h * 0.02} fill="#fff" stroke={c[1]} strokeOpacity={0.12} />
        <rect x={w * 0.05} y={h * 0.08} width={w * 0.14} height={h * 0.84} fill={c[1]} />
        <text x={w * 0.075} y={h * 0.15} fontSize={h * 0.035} fontWeight={800} fill={c[0]} fontFamily={DISPLAY}>
          {text}
        </text>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={w * 0.075} y={h * (0.24 + i * 0.07)} width={w * 0.08} height={h * 0.016} fill={c[0]} opacity={i === 0 ? 1 : 0.35} />
        ))}
        {[0, 1, 2].map((i) => card(w * (0.23 + i * 0.236), h * 0.18, w * 0.21, h * 0.34, i))}
        <rect x={w * 0.23} y={h * 0.58} width={w * 0.68} height={h * 0.28} rx={h * 0.012} fill={c[2]} opacity={0.14} />
        <path d={`M${w * 0.25} ${h * 0.82} L${w * 0.38} ${h * (0.66 + r() * 0.06)} L${w * 0.52} ${h * 0.76} L${w * 0.68} ${h * 0.64} L${w * 0.88} ${h * 0.7}`} fill="none" stroke={c[2]} strokeWidth={h * 0.008} />
      </>
    );
  }
  const pw = w * 0.62;
  const ph = h * 0.88;
  const px = (w - pw) / 2;
  const py = (h - ph) / 2;
  return (
    <>
      <rect width={w} height={h} fill={c[0]} />
      <rect x={px} y={py} width={pw} height={ph} rx={pw * 0.1} fill={c[1]} />
      <rect x={px + pw * 0.04} y={py + pw * 0.04} width={pw * 0.92} height={ph - pw * 0.08} rx={pw * 0.07} fill={wire ? "#fff" : c[0]} />
      <rect x={px + pw * 0.36} y={py + pw * 0.07} width={pw * 0.28} height={pw * 0.03} rx={pw * 0.015} fill={c[1]} />
      <text x={px + pw * 0.1} y={py + ph * 0.16} fontSize={pw * 0.11} fontWeight={800} fill={c[1]} fontFamily={DISPLAY}>
        {text}
      </text>
      <rect x={px + pw * 0.1} y={py + ph * 0.2} width={pw * 0.8} height={pw * 0.1} rx={pw * 0.05} fill={c[1]} opacity={0.08} />
      {card(px + pw * 0.1, py + ph * 0.3, pw * 0.8, ph * 0.3, 0)}
      {card(px + pw * 0.1, py + ph * 0.63, pw * 0.38, ph * 0.18, 1)}
      {card(px + pw * 0.52, py + ph * 0.63, pw * 0.38, ph * 0.18, 2)}
      <rect x={px + pw * 0.1} y={py + ph * 0.84} width={pw * 0.8} height={ph * 0.07} rx={ph * 0.035} fill={wire ? c[2] : c[2]} />
    </>
  );
}

function Video({ w, h, c, text, r }: Ctx) {
  const dark = c[0];
  const clips = Array.from({ length: 7 }).map((_, i) => ({ x: i, len: 0.5 + r() * 1.3, col: c[(i % 3) + 1] }));
  let cursor = 0;
  const total = clips.reduce((s, k) => s + k.len, 0);
  const portrait = h > w;
  return (
    <>
      <rect width={w} height={h} fill={dark} />
      <circle cx={w * 0.75} cy={h * 0.3} r={Math.min(w, h) * 0.22} fill={c[3]} opacity={0.85} />
      <rect y={h * 0.5} width={w} height={h * 0.5} fill={c[2]} opacity={0.08} />
      <circle cx={w / 2} cy={h * 0.42} r={Math.min(w, h) * 0.1} fill={c[1]} />
      <path d={`M${w / 2 - Math.min(w, h) * 0.035} ${h * 0.42 - Math.min(w, h) * 0.055} L${w / 2 + Math.min(w, h) * 0.06} ${h * 0.42} L${w / 2 - Math.min(w, h) * 0.035} ${h * 0.42 + Math.min(w, h) * 0.055} Z`} fill={dark} />
      <text x={w * 0.06} y={h * 0.14} fontSize={Math.min(w, h) * 0.08} fontWeight={800} fill={c[1]} fontFamily={DISPLAY} letterSpacing={-1}>
        {text.toUpperCase()}
      </text>
      <text x={w * 0.06} y={h * (portrait ? 0.83 : 0.74)} fontSize={Math.min(w, h) * 0.03} fill={c[1]} opacity={0.7} fontFamily={MONO}>
        00:00:12:08
      </text>
      {clips.map((k, i) => {
        const x = w * 0.06 + (cursor / total) * w * 0.88;
        const cw = (k.len / total) * w * 0.88 - 4;
        cursor += k.len;
        return <rect key={i} x={x} y={h * (portrait ? 0.87 : 0.8)} width={cw} height={h * 0.07} rx={3} fill={k.col} opacity={i % 2 ? 0.7 : 1} />;
      })}
      <rect x={w * 0.06 + w * 0.88 * 0.38} y={h * (portrait ? 0.84 : 0.77)} width={Math.max(3, w * 0.004)} height={h * 0.16} fill={c[3]} />
    </>
  );
}

function Motion({ w, h, c, text, r }: Ctx) {
  const n = 6;
  const R = Math.min(w, h) * 0.12;
  const y0 = h * 0.58;
  const trail = Array.from({ length: n }).map((_, i) => {
    const t = i / (n - 1);
    return { x: w * (0.14 + t * 0.72), y: y0 - Math.sin(t * Math.PI) * h * 0.28, o: 0.12 + t * 0.88, s: 0.55 + t * 0.45 };
  });
  return (
    <>
      <rect width={w} height={h} fill={c[0]} />
      <path d={trail.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ")} fill="none" stroke={c[1]} strokeOpacity={0.25} strokeDasharray="6 8" strokeWidth={2} />
      {trail.map((p, i) => (
        <g key={i} opacity={p.o}>
          <circle cx={p.x} cy={p.y} r={R * p.s} fill={i % 2 ? c[2] : c[3]} />
          {i === n - 1 && (
            <text x={p.x} y={p.y + R * 0.2} textAnchor="middle" fontSize={R * 0.6} fontWeight={800} fill={c[0]} fontFamily={DISPLAY}>
              {text.slice(0, 4)}
            </text>
          )}
        </g>
      ))}
      <line x1={w * 0.06} x2={w * 0.94} y1={h * 0.86} y2={h * 0.86} stroke={c[1]} strokeOpacity={0.35} />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = w * 0.06 + (w * 0.88 * (i + r() * 0.3)) / 8;
        return <rect key={i} x={x - 6} y={h * 0.86 - 6} width={12} height={12} transform={`rotate(45 ${x} ${h * 0.86})`} fill={i % 3 === 0 ? c[3] : c[1]} />;
      })}
      <text x={w * 0.06} y={h * 0.93} fontSize={Math.min(w, h) * 0.03} fill={c[1]} opacity={0.6} fontFamily={MONO}>
        KEYFRAMES · EASE OUT · 24 FPS
      </text>
    </>
  );
}

const MOTIFS: Record<ArtSpec["motif"], (ctx: Ctx) => React.JSX.Element> = {
  poster: Poster,
  logo: Logo,
  social: Social,
  pattern: Pattern,
  packaging: Packaging,
  photo: Photo,
  type: TypeArt,
  mockup: Mockup,
  portrait: Portrait,
  ui: Ui,
  video: Video,
  motion: Motion,
};

/** Renders a real image when `src` exists, otherwise a generated placeholder composition. */
export function Artwork({ image, eager = false }: { image: ProjectImage; eager?: boolean }) {
  const uid = useId().replace(/:/g, "");
  const style = { aspectRatio: RATIOS[image.aspect] };
  if (image.src) {
    return (
      <div className="art" style={style}>
        <img src={image.src} alt={image.alt} loading={eager ? "eager" : "lazy"} decoding="async" />
      </div>
    );
  }
  const spec = image.art ?? { motif: "pattern" as const };
  const [w, h] = SIZES[image.aspect];
  const c = [...(spec.colors ?? []), ...FALLBACK].slice(0, 4);
  const Motif = MOTIFS[spec.motif];
  return (
    <div className="art" style={style}>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={image.alt}>
        <Motif w={w} h={h} c={c} text={spec.text ?? ""} sub={spec.sub} r={rng((spec.seed ?? 1) * 9973)} id={uid} />
      </svg>
    </div>
  );
}
