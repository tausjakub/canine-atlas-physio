// Shared SVG kit for the simulations and condition articles: palette,
// vector helpers, the animation clock, gradients and the drawing parts.
import { useEffect, useRef, useState, type ReactNode } from 'react';

export type E = (en: string, cs: string) => string;
export type P = [number, number];

// Palette: illustration colours that read on dark and light themes.
export const BLUE = '#4f9be0',
  ORANGE = '#e8894a',
  RED = '#d9473f',
  VEIN = '#4a63c9',
  MINT = '#3fc1a5',
  BONE = '#e9ddc2',
  BONE_EDGE = '#8a7a5c',
  TENDON = '#efe7d2',
  NERVE = '#f0c75e',
  CART = '#8ec5dc',
  FUR = '#bf9366',
  FUR_FAR = '#86643f',
  MUTED = 'var(--muted, #8fa1b0)';
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (u: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(u));
export const bump = (x: number, c: number, w: number) =>
  Math.exp(-(((x - c) / w) ** 2));
export const deg = (d: number) => (d * Math.PI) / 180;
export const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
export const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
export const mul = (a: P, k: number): P => [a[0] * k, a[1] * k];
export const rot = (p: P, a: number): P => [
  p[0] * Math.cos(a) - p[1] * Math.sin(a),
  p[0] * Math.sin(a) + p[1] * Math.cos(a),
];
export const f = (p: P) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
export const line = (pts: P[]) => pts.map(f).join(' ');

// Smooth path through points (Catmull-Rom as cubic Beziers).
export function smooth(pts: P[], closed = true) {
  const n = pts.length,
    get = (i: number) =>
      pts[closed ? (i + n) % n : Math.min(n - 1, Math.max(0, i))];
  let d = `M${f(pts[0])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [get(i - 1), get(i), get(i + 1), get(i + 2)];
    const c1 = add(p1, mul(sub(p2, p0), 1 / 6)),
      c2 = sub(p2, mul(sub(p3, p1), 1 / 6));
    d += ` C${f(c1)} ${f(c2)} ${f(p2)}`;
  }
  return closed ? d + 'Z' : d;
}
// Mirror half an outline (x or y flipped) into a closed shape about `c`.
export const mirrored = (half: P[], c: P, axis: 'x' | 'y') =>
  smooth(
    [
      ...half,
      ...half
        .slice(1, -1)
        .reverse()
        .map(([x, y]) => (axis === 'x' ? [-x, y] : [x, -y]) as P),
    ].map((p) => add(c, p)),
  );

// Seconds of animation time; advances while playing, scaled by speed.
export function useClock(playing: boolean, speed: number) {
  const [t, setT] = useState(0);
  const ref = useRef({ speed, t: 0 });
  useEffect(() => {
    ref.current.speed = speed;
  }, [speed]);
  useEffect(() => {
    if (!playing) return;
    let last = performance.now(),
      id = 0;
    const tick = (now: number) => {
      ref.current.t += (Math.min(100, now - last) / 1000) * ref.current.speed;
      last = now;
      setT(ref.current.t);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing]);
  return t;
}

// Gradients, patterns, markers and filters shared by every figure.
export function Defs() {
  const lin = (id: string, a: string, b: string, vertical = true) => (
    <linearGradient
      id={id}
      x1="0"
      y1="0"
      x2={vertical ? '0' : '1'}
      y2={vertical ? '1' : '0'}
    >
      <stop offset="0" stopColor={a} />
      <stop offset="1" stopColor={b} />
    </linearGradient>
  );
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      style={{ position: 'absolute' }}
    >
      <defs>
        {lin('sim-g-muscle', '#d6655a', '#8e2f2a')}
        {lin('sim-g-bone', '#f6eedb', '#d3c29d')}
        {lin('sim-g-fur', '#d2a676', '#9a7146')}
        {lin('sim-g-liver', '#a14a36', '#6e2a1f')}
        {lin('sim-g-art', '#e86a5f', '#a8282a')}
        {lin('sim-g-ven', '#7189e2', '#34489c')}
        {lin('sim-g-myo', '#c75a50', '#7f2a26')}
        {lin('sim-g-cord', '#f7efd2', '#dccb92', false)}
        <radialGradient id="sim-g-lung" cx="0.4" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#f6c4c6" />
          <stop offset="1" stopColor="#cf7f87" />
        </radialGradient>
        <pattern
          id="sim-p-fibres"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(20)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="6"
            stroke="#5e1d1a"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
        </pattern>
        <filter
          id="sim-f-shadow"
          filterUnits="userSpaceOnUse"
          x="-2000"
          y="-2000"
          width="5000"
          height="5000"
        >
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.35" />
        </filter>
        <filter id="sim-f-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {(
          [
            ['o', ORANGE],
            ['b', BLUE],
            ['r', RED],
          ] as const
        ).map(([k, c]) => (
          <marker
            key={k}
            id={`sim-m-${k}`}
            viewBox="0 0 10 10"
            refX={7}
            refY={5}
            markerWidth={4.5}
            markerHeight={4.5}
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 Z" fill={c} />
          </marker>
        ))}
      </defs>
    </svg>
  );
}

export function Figure({
  label,
  h = 400,
  children,
}: {
  label: string;
  h?: number;
  children: ReactNode;
}) {
  return (
    <svg
      className="sim-figure"
      viewBox={`0 0 640 ${h}`}
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}
export type Box = { x: number; y: number; w: number; h: number };
export const Panel = ({ box, title }: { box: Box; title?: string }) => (
  <>
    <rect
      className="sim-panel"
      x={box.x}
      y={box.y}
      width={box.w}
      height={box.h}
      rx={10}
    />
    {title && (
      <text className="sim-title" x={box.x + 12} y={box.y + 18}>
        {title}
      </text>
    )}
  </>
);
// Text label with a thin leader line to the structure it names.
export const Callout = ({
  at,
  to,
  text,
  anchor,
}: {
  at: P;
  to: P;
  text: string;
  anchor?: 'start' | 'end';
}) => (
  <CalloutBody
    at={at}
    to={to}
    text={text}
    anchor={anchor ?? (to[0] < at[0] ? 'start' : 'end')}
  />
);
export const CalloutBody = ({
  at,
  to,
  text,
  anchor,
}: {
  at: P;
  to: P;
  text: string;
  anchor: 'start' | 'end';
}) => (
  <g className="sim-callout">
    <line x1={at[0]} y1={at[1]} x2={to[0]} y2={to[1]} />
    <circle cx={to[0]} cy={to[1]} r={2.2} />
    <text
      x={at[0] + (anchor === 'end' ? -4 : 4)}
      y={at[1] + 4}
      textAnchor={anchor}
    >
      {text}
    </text>
  </g>
);

export type Series = {
  f: (x: number) => number;
  color: string;
  label?: string;
  width?: number;
  n?: number;
};
export function curve(
  fn: (x: number) => number,
  [x0, x1]: P,
  [lo, hi]: P,
  box: Box,
  n = 240,
) {
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    const y = box.y + box.h - ((clamp(fn(x), lo, hi) - lo) / (hi - lo)) * box.h;
    pts.push(`${(box.x + (box.w * i) / n).toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}
// Plot panel: grid, ticks, legend, shaded bands, cursor with value dots.
export function Chart({
  box,
  title,
  range: [lo, hi],
  span: [x0, x1],
  ticks,
  series,
  cursor,
  bands = [],
  children,
}: {
  box: Box;
  title: string;
  range: P;
  span: P;
  ticks?: number[];
  series: Series[];
  cursor?: number;
  bands?: { from: number; to: number; fill: string }[];
  children?: ReactNode;
}) {
  const inner = {
    x: box.x + (ticks ? 36 : 12),
    y: box.y + 26,
    w: box.w - (ticks ? 46 : 24),
    h: box.h - 34,
  };
  const X = (s: number) => inner.x + ((s - x0) / (x1 - x0)) * inner.w,
    Y = (v: number) =>
      inner.y + inner.h - ((clamp(v, lo, hi) - lo) / (hi - lo)) * inner.h;
  const labelled = series.filter((s) => s.label).reverse();
  const legend = labelled.map((s, i) => {
    const right =
      box.x +
      box.w -
      6 -
      labelled
        .slice(0, i + 1)
        .reduce((w, x) => w + x.label!.length * 6.2 + 20, 0);
    return (
      <g key={s.label}>
        <rect
          x={right}
          y={box.y + 11}
          width={10}
          height={4}
          rx={2}
          fill={s.color}
        />
        <text className="sim-tick" x={right + 13} y={box.y + 17}>
          {s.label}
        </text>
      </g>
    );
  });
  return (
    <g>
      <Panel box={box} title={title} />
      {legend}
      {bands.map((b, i) => (
        <rect
          key={i}
          x={X(Math.max(x0, b.from))}
          y={inner.y}
          width={Math.max(0, X(Math.min(x1, b.to)) - X(Math.max(x0, b.from)))}
          height={inner.h}
          fill={b.fill}
          opacity={0.16}
        />
      ))}
      {(ticks ?? [lo, hi]).map((v) => (
        <g key={v}>
          <line
            className="sim-grid"
            x1={inner.x}
            x2={inner.x + inner.w}
            y1={Y(v)}
            y2={Y(v)}
          />
          {ticks && (
            <text
              className="sim-tick"
              x={inner.x - 6}
              y={Y(v) + 3}
              textAnchor="end"
            >
              {v}
            </text>
          )}
        </g>
      ))}
      {series.map((s, i) => (
        <polyline
          key={i}
          points={curve(s.f, [x0, x1], [lo, hi], inner, s.n)}
          fill="none"
          stroke={s.color}
          strokeWidth={s.width ?? 2}
          strokeLinejoin="round"
        />
      ))}
      {children}
      {cursor != null && (
        <>
          <line
            className="sim-cursor"
            x1={X(cursor)}
            x2={X(cursor)}
            y1={inner.y - 4}
            y2={inner.y + inner.h + 2}
          />
          {series.map((s, i) => (
            <circle
              key={i}
              cx={X(cursor)}
              cy={Y(s.f(cursor))}
              r={3.8}
              fill={s.color}
              className="sim-dotring"
            />
          ))}
        </>
      )}
    </g>
  );
}
// Bones: all outlines first, then all fills, so overlapping parts merge.
export type Seg = { a: P; b: P; w: number };
export function Bones({
  segs = [],
  shapes = [],
}: {
  segs?: Seg[];
  shapes?: ReactNode[];
}) {
  const lines = (stroke: string, extra: number) =>
    segs.map((s, i) => (
      <line
        key={i}
        x1={s.a[0]}
        y1={s.a[1]}
        x2={s.b[0]}
        y2={s.b[1]}
        stroke={stroke}
        strokeWidth={s.w + extra}
        strokeLinecap="round"
      />
    ));
  return (
    <g filter="url(#sim-f-shadow)">
      <g
        stroke={BONE_EDGE}
        strokeWidth={4}
        fill={BONE_EDGE}
        strokeLinejoin="round"
      >
        {shapes}
      </g>
      {lines(BONE_EDGE, 4)}
      <g fill="url(#sim-g-bone)" stroke="none">
        {shapes}
      </g>
      {lines(BONE, 0)}
    </g>
  );
}
// Muscle belly between two points, bulging by about `w` on each side.
export function Belly({
  a,
  b,
  w,
  bias = 0.5,
}: {
  a: P;
  b: P;
  w: number;
  bias?: number;
}) {
  const d = sub(b, a),
    len = Math.hypot(...d) || 1,
    n: P = [-d[1] / len, d[0] / len];
  const at = (k: number, s: number) => add(add(a, mul(d, k)), mul(n, s));
  const up = 0.5 + bias,
    down = 1.5 - bias;
  const path = smooth([
    a,
    at(0.25, w * 0.75 * up),
    at(0.5, w * up),
    at(0.78, w * 0.6 * up),
    b,
    at(0.78, -w * 0.6 * down),
    at(0.5, -w * down),
    at(0.25, -w * 0.75 * down),
  ]);
  return (
    <g filter="url(#sim-f-shadow)">
      <path
        d={path}
        fill="url(#sim-g-muscle)"
        stroke="#6e221e"
        strokeWidth={1.2}
      />
      <path d={path} fill="url(#sim-p-fibres)" />
    </g>
  );
}

// ---------------------------------------------------------------- heart
// Left heart pressures (mmHg, schematic), ECG and sounds for a cycle of
// length T starting at the R wave.
export function cardiac(hr: number) {
  const T = 60 / hr,
    ivc = 0.04,
    ts = 0.18 + 0.12 * T, // end of ejection
    ivr = 0.06;
  const lvEject = (u: number) =>
    78 + (42 * Math.sin(0.8 * Math.PI * u)) / Math.sin(0.4 * Math.PI);
  const endEject = lvEject(1);
  const lv = (x: number) => {
    if (x < ivc) return 8 + 72 * (x / ivc) ** 1.6;
    if (x < ts) return lvEject((x - ivc) / (ts - ivc)) + 2;
    if (x < ts + ivr)
      return 5 + (endEject + 2 - 5) * (1 - ease((x - ts) / ivr));
    return (
      5 +
      2 * clamp((x - ts - ivr) / (T - ts - ivr)) +
      4 * bump(x, T - 0.06, 0.035)
    );
  };
  const ao = (x: number) => {
    if (x < ivc) return 80;
    if (x < ts) return Math.max(80, lv(x) - 2);
    const d = (x - ts) / (T - ts);
    return (
      80 +
      (endEject - 80) * (1 - d) ** 1.3 -
      6 * bump(x, ts + 0.012, 0.008) +
      3 * bump(x, ts + 0.03, 0.012)
    );
  };
  const la = (x: number) =>
    6 +
    4 * bump(x, T - 0.07, 0.03) +
    2 * bump(x, ivc, 0.015) +
    5 *
      clamp((x - ivc) / (ts + ivr - ivc)) *
      (x < ts + ivr ? 1 : Math.exp(-(x - ts - ivr) / 0.05));
  const ecg = (x: number) => {
    const r = x > T / 2 ? x - T : x; // QRS sits on the cycle boundary
    return (
      0.15 * bump(x, T - 0.13, 0.02) -
      0.12 * bump(r, -0.018, 0.006) +
      bump(r, 0, 0.007) -
      0.25 * bump(r, 0.018, 0.006) +
      0.3 * bump(x, ts - 0.05, 0.03)
    );
  };
  const pcg = (x: number) =>
    bump(x, 0.025, 0.016) * Math.sin(2 * Math.PI * 45 * x) +
    0.75 * bump(x, ts + 0.015, 0.011) * Math.sin(2 * Math.PI * 62 * x);
  // Ventricular volume 0-1: full at end diastole.
  const vol = (x: number) =>
    x < ivc
      ? 1
      : x < ts
        ? 1 - 0.62 * ease((x - ivc) / (ts - ivc))
        : x < ts + ivr
          ? 0.38
          : 0.38 +
            0.52 * ease((x - ts - ivr) / (T - ts - ivr - 0.1)) +
            0.1 * clamp((x - (T - 0.1)) / 0.08);
  const phase = (x: number): [string, string] =>
    x < ivc
      ? ['Isovolumetric contraction', 'Izovolumická kontrakce']
      : x < ts
        ? ['Ejection', 'Ejekce']
        : x < ts + ivr
          ? ['Isovolumetric relaxation', 'Izovolumická relaxace']
          : x > T - 0.1
            ? ['Atrial contraction', 'Stah síní']
            : ['Ventricular filling', 'Plnění komor'];
  return { T, ivc, ts, ivr, lv, ao, la, ecg, pcg, vol, phase };
}
// Four-chamber heart; the viewer's left is the animal's right heart.
export function HeartDrawing({
  x,
  c,
  t,
  mmvd = 0,
}: {
  x: number;
  c: ReturnType<typeof cardiac>;
  t: number;
  /** Mitral disease 0-1: thick leaflets, leak in systole, big left atrium. */
  mmvd?: number;
}) {
  const v = c.vol(x),
    kick = bump(x, c.T - 0.06, 0.035),
    av = x > c.ts + c.ivr, // AV valves open
    sl = x > c.ivc && x < c.ts; // semilunar valves open
  const sv = 0.72 + 0.28 * v,
    sa = 1.04 - 0.16 * kick - (av ? 0.08 * (1 - v) : -0.04);
  const scale = (pts: P[], k: number) => {
    const m = mul(
      pts.reduce((a, b) => add(a, b), [0, 0] as P),
      1 / pts.length,
    );
    return pts.map((p) => add(m, mul(sub(p, m), k)));
  };
  const RV: P[] = [
    [34, 112],
    [84, 108],
    [92, 150],
    [98, 196],
    [62, 168],
    [36, 138],
  ];
  const LV: P[] = [
    [106, 108],
    [166, 108],
    [172, 148],
    [140, 210],
    [112, 172],
    [102, 136],
  ];
  const outer: P[] = [
    [24, 70],
    [60, 30],
    [140, 26],
    [188, 60],
    [192, 120],
    [176, 176],
    [138, 232],
    [100, 214],
    [44, 170],
    [20, 120],
  ];
  const flow = -((t * 120) % 24);
  const leaflets = (l: number, r: number, open: boolean, d = 0) => {
    const m = (l + r) / 2,
      gap = 1 + 9 * d, // diseased leaflets fail to meet
      tip = 108 - 10 * d; // and bulge back into the atrium
    return (
      <g stroke={TENDON} strokeWidth={3.5 + 3 * d} strokeLinecap="round">
        <line
          x1={l}
          y1={104}
          x2={open ? l + 8 : m - gap}
          y2={open ? 128 : tip}
        />
        <line
          x1={r}
          y1={104}
          x2={open ? r - 8 : m + gap}
          y2={open ? 128 : tip}
        />
      </g>
    );
  };
  const leak = mmvd > 0.05 && x > 0.01 && x < c.ts,
    laK = 1 + 0.4 * mmvd;
  const vessels = ['M120,60 C116,0 182,-4 186,40', 'M92,66 C92,10 56,4 40,20'];
  return (
    <g>
      <path
        d={vessels[0]}
        fill="none"
        stroke="url(#sim-g-art)"
        strokeWidth={18}
        strokeLinecap="round"
      />
      <path
        d={vessels[1]}
        fill="none"
        stroke="url(#sim-g-ven)"
        strokeWidth={15}
        strokeLinecap="round"
      />
      {sl &&
        vessels.map((d) => (
          <path
            key={d}
            d={d}
            fill="none"
            stroke="#fff"
            strokeOpacity={0.6}
            strokeWidth={3}
            strokeDasharray="6 18"
            strokeDashoffset={flow}
          />
        ))}
      <path
        d={smooth(outer)}
        fill="url(#sim-g-myo)"
        stroke="#5e1d1a"
        strokeWidth={1.5}
        filter="url(#sim-f-shadow)"
      />
      <path d={smooth(outer)} fill="url(#sim-p-fibres)" opacity={0.5} />
      <ellipse
        cx={62}
        cy={72}
        rx={30 * sa}
        ry={28 * sa}
        fill="url(#sim-g-ven)"
      />
      <ellipse
        cx={142 + 6 * mmvd}
        cy={66 - 8 * mmvd}
        rx={30 * sa * laK}
        ry={25 * sa * laK}
        fill="url(#sim-g-art)"
      />
      <path d={smooth(scale(RV, sv))} fill="url(#sim-g-ven)" />
      <path d={smooth(scale(LV, sv))} fill="url(#sim-g-art)" />
      {leaflets(40, 86, av)}
      {leaflets(108, 166, av, mmvd)}
      {leak && (
        <path
          d={`M137,112 Q${130 - 10 * mmvd},86 ${142 + 4 * mmvd},${70 - 24 * mmvd}`}
          fill="none"
          stroke="#ffb347"
          strokeWidth={2 + 5 * mmvd}
          strokeLinecap="round"
          strokeDasharray="4 6"
          strokeDashoffset={-flow}
          opacity={0.4 + 0.6 * mmvd}
          filter="url(#sim-f-glow)"
        />
      )}
      {av && (
        <g
          stroke="#fff"
          strokeOpacity={0.7}
          strokeWidth={2.5}
          strokeDasharray="5 10"
          strokeDashoffset={flow}
        >
          <line x1={62} y1={80} x2={64} y2={150} />
          <line x1={138} y1={76} x2={136} y2={156} />
        </g>
      )}
      <g className="sim-on-dark" textAnchor="middle">
        <text x={62} y={76}>
          RA
        </text>
        <text x={142} y={70}>
          LA
        </text>
        <text x={64} y={152}>
          RV
        </text>
        <text x={138} y={158}>
          LV
        </text>
      </g>
    </g>
  );
}
