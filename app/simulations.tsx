'use client';
// Animated, interactive teaching models: footfall and gait, the cardiac
// cycle, breathing, spinal reflex arcs, the elbow lever and the stifle. Drawn
// as illustrated SVG from simple formulas each frame; they show timing and
// direction, not measured values.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import type { Language } from './i18n';
import { local } from './exam-data';
import { simTopics, type SimId } from './sim-data';
import {
  gaitFrame,
  gaitPeriod,
  gaits,
  inStance,
  limbs,
  type GaitKind,
  type GaitRig,
} from './gait';

type E = (en: string, cs: string) => string;
type P = [number, number];
type Limb = (typeof limbs)[number];

// Palette: illustration colours that read on dark and light themes.
const BLUE = '#4f9be0',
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
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(u));
const bump = (x: number, c: number, w: number) =>
  Math.exp(-(((x - c) / w) ** 2));
const deg = (d: number) => (d * Math.PI) / 180;
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
const mul = (a: P, k: number): P => [a[0] * k, a[1] * k];
const rot = (p: P, a: number): P => [
  p[0] * Math.cos(a) - p[1] * Math.sin(a),
  p[0] * Math.sin(a) + p[1] * Math.cos(a),
];
const f = (p: P) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
const line = (pts: P[]) => pts.map(f).join(' ');

// Smooth path through points (Catmull-Rom as cubic Beziers).
function smooth(pts: P[], closed = true) {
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
const mirrored = (half: P[], c: P, axis: 'x' | 'y') =>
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
function useClock(playing: boolean, speed: number) {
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
function Defs() {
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
        <filter id="sim-f-shadow" x="-20%" y="-20%" width="140%" height="140%">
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

function Figure({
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
type Box = { x: number; y: number; w: number; h: number };
const Panel = ({ box, title }: { box: Box; title?: string }) => (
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
const Callout = ({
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
const CalloutBody = ({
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

type Series = {
  f: (x: number) => number;
  color: string;
  label?: string;
  width?: number;
  n?: number;
};
function curve(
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
function Chart({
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
type Seg = { a: P; b: P; w: number };
function Bones({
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
function Belly({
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

// ---------------------------------------------------------------- gait
const gaitNames: Record<GaitKind, [string, string]> = {
  walk: ['Walk', 'Chůze'],
  trot: ['Trot', 'Klus'],
  gallop: ['Rotary gallop', 'Rotační cval'],
  hop: ['Hop (rabbit)', 'Poskoky (králík)'],
  bound: ['Half-bound', 'Polopérování'],
};
const limbNames: Record<Limb, [string, string]> = {
  LF: ['Left fore', 'Levá hrudní'],
  RF: ['Right fore', 'Pravá hrudní'],
  LH: ['Left hind', 'Levá pánevní'],
  RH: ['Right hind', 'Pravá pánevní'],
};
const limbColor = (l: Limb) => (l.endsWith('F') ? BLUE : ORANGE);
// A schematic lateral dog in units of withers height (x cranial, y up, ground
// at 0), posed by the same foot-planting solver as the 3D viewer.
const rig: GaitRig = {
  joints: {
    shoulder: [0.42, 0.6],
    elbow: [0.37, 0.34],
    carpus: [0.4, 0.08],
    hip: [-0.42, 0.6],
    stifle: [-0.3, 0.38],
    hock: [-0.46, 0.13],
  },
  foretoes: [0.45, 0],
  hindtoes: [-0.4, 0],
  pivot: [0, 0.6],
  height: 1,
};
const trunkOutline: P[] = [
  [0.55, 0.8],
  [0.2, 0.74],
  [-0.2, 0.73],
  [-0.5, 0.75],
  [-0.63, 0.63],
  [-0.57, 0.46],
  [-0.32, 0.43],
  [0, 0.42],
  [0.3, 0.38],
  [0.52, 0.42],
  [0.64, 0.56],
  [0.72, 0.74],
  [0.86, 0.84],
  [1.06, 0.86],
  [1.11, 0.92],
  [1.0, 0.99],
  [0.9, 1.04],
  [0.8, 1.0],
  [0.68, 0.9],
];
function dogPose(gait: GaitKind, u: number) {
  const fr = gaitFrame(gait, u, rig);
  const pitch = deg(fr.pitch),
    piv = rig.pivot as P;
  const world = (p: P): P =>
    add(add(rot(sub(p, piv), pitch), piv), [0, fr.lift * rig.height]);
  const chain = (k: Limb) => {
    const fore = k[1] === 'F';
    const names = fore
      ? (['shoulder', 'elbow', 'carpus'] as const)
      : (['hip', 'stifle', 'hock'] as const);
    const pts = [
      ...names.map((n) => rig.joints[n] as P),
      (fore ? rig.foretoes : rig.hindtoes) as P,
    ];
    const side = fr.motion[k[0] as 'L' | 'R'];
    const out: P[] = [pts[0]];
    let acc = 0;
    for (let i = 0; i < 3; i++) {
      acc += side[names[i]] ?? 0;
      out.push(add(out[i], rot(sub(pts[i + 1], pts[i]), acc)));
    }
    return out.map(world);
  };
  return {
    world,
    limbs: Object.fromEntries(limbs.map((k) => [k, chain(k)])) as Record<
      Limb,
      P[]
    >,
  };
}
function GaitSim({ t, e, cs }: { t: number; e: E; cs: boolean }) {
  const [gait, setGait] = useState<GaitKind>('walk');
  const g = gaits[gait],
    u = (t / gaitPeriod[gait]) % 1;
  const down = limbs.filter((l) => inStance(gait, u, l));
  const pose = dogPose(gait, u);
  // Lateral view: 170 px per withers height, ground at y 188.
  const S = 170,
    X0 = 300,
    G = 188;
  const px = (p: P): P => [X0 + p[0] * S, G - p[1] * S];
  const groundSpeed = (2 * 0.3 * g.amp * 0.6) / (g.duty * gaitPeriod[gait]);
  const stripe = (t * groundSpeed * S) % 40;
  const leg = (k: Limb, far: boolean) => {
    const pts = pose.limbs[k].map(px),
      widths = k[1] === 'F' ? [20, 12, 9] : [30, 14, 9],
      c = far ? FUR_FAR : FUR,
      on = down.includes(k);
    return (
      <g key={k}>
        {[0, 1, 2].map((i) => (
          <line
            key={i}
            x1={pts[i][0]}
            y1={pts[i][1]}
            x2={pts[i + 1][0]}
            y2={pts[i + 1][1]}
            stroke={c}
            strokeWidth={widths[i]}
            strokeLinecap="round"
          />
        ))}
        <ellipse
          cx={pts[3][0] + 3}
          cy={pts[3][1] - 3}
          rx={9}
          ry={5}
          fill={on ? limbColor(k) : c}
          stroke={on ? '#fff' : 'none'}
        />
      </g>
    );
  };
  const body = trunkOutline.map((p) => px(pose.world(p)));
  const tail = (
    [
      [-0.6, 0.7],
      [-0.78, 0.68],
      [-0.9, 0.58],
    ] as P[]
  ).map((p) => px(pose.world(p)));
  const ear = (
    [
      [0.84, 1.0],
      [0.82, 0.9],
      [0.9, 0.98],
    ] as P[]
  ).map((p) => px(pose.world(p)));
  const eye = px(pose.world([0.99, 0.94]));
  // Footfall chart and top view.
  const fb = { x: 10, y: 214, w: 400, h: 182 },
    bx = fb.x + 100,
    bw = fb.w - 112;
  const tv = { x: 420, y: 214, w: 210, h: 182 },
    c: P = [tv.x + 105, tv.y + 104];
  const paws: Record<Limb, P> = {
    LF: add(c, [42, -32]),
    RF: add(c, [42, 32]),
    LH: add(c, [-44, -32]),
    RH: add(c, [-44, 32]),
  };
  const topBody = mirrored(
    [
      [86, 0],
      [74, -9],
      [58, -12],
      [46, -9],
      [30, -20],
      [-20, -22],
      [-50, -21],
      [-64, -12],
      [-70, 0],
    ],
    c,
    'y',
  );
  const pawPrint = (l: Limb) => {
    const p = paws[l],
      on = down.includes(l),
      col = limbColor(l);
    return (
      <g key={l} opacity={on ? 1 : 0.5}>
        <ellipse
          cx={p[0]}
          cy={p[1]}
          rx={7}
          ry={6}
          fill={on ? col : 'none'}
          stroke={col}
          strokeWidth={1.5}
        />
        {[-6, -2, 2, 6].map((dy, i) => (
          <ellipse
            key={i}
            cx={p[0] + 9 + (i % 3 ? 2 : 0)}
            cy={p[1] + dy * 1.1}
            rx={2.6}
            ry={2.2}
            fill={on ? col : 'none'}
            stroke={col}
          />
        ))}
      </g>
    );
  };
  const poly = (['LF', 'RF', 'RH', 'LH'] as const)
    .filter((l) => down.includes(l))
    .map((l) => f(paws[l]))
    .join(' ');
  return (
    <>
      <div className="sim-options" role="group" aria-label={e('Gait', 'Chod')}>
        {(Object.keys(gaitNames) as GaitKind[]).map((k) => (
          <button key={k} aria-pressed={gait === k} onClick={() => setGait(k)}>
            {gaitNames[k][cs ? 1 : 0]}
          </button>
        ))}
      </div>
      <Figure
        label={e(
          'Walking dog in lateral view, footfall diagram over two strides and a top view of the feet on the ground',
          'Pes v bočním pohledu, diagram došlapů za dva kroky a pohled shora na tlapky na zemi',
        )}
      >
        <Panel
          box={{ x: 10, y: 6, w: 620, h: 200 }}
          title={e('Lateral view · left side', 'Boční pohled · levá strana')}
        />
        <line x1={20} x2={620} y1={G} y2={G} stroke={MUTED} strokeWidth={1.5} />
        {Array.from({ length: 16 }, (_, i) => {
          const x = 620 - ((i * 40 + stripe) % 600);
          return (
            <line
              key={i}
              x1={x}
              x2={x - 10}
              y1={G + 2}
              y2={G + 10}
              stroke={MUTED}
              strokeOpacity={0.5}
            />
          );
        })}
        {down.map((l) => (
          <ellipse
            key={l}
            cx={px(pose.limbs[l][3])[0]}
            cy={G + 1}
            rx={14}
            ry={3}
            fill="#000"
            opacity={0.3}
          />
        ))}
        {leg('RH', true)}
        {leg('RF', true)}
        <path
          d={smooth(tail, false)}
          fill="none"
          stroke={FUR}
          strokeWidth={9}
          strokeLinecap="round"
        />
        <path
          d={smooth(body)}
          fill="url(#sim-g-fur)"
          stroke="#6b4a2a"
          strokeWidth={1.2}
          filter="url(#sim-f-shadow)"
        />
        <path d={smooth(ear)} fill={FUR_FAR} />
        <circle cx={eye[0]} cy={eye[1]} r={2.6} fill="#2a1d12" />
        {leg('LH', false)}
        {leg('LF', false)}
        <text className="sim-value" x={24} y={52}>
          {down.length}
          <tspan className="sim-label">
            {' '}
            {e('feet on the ground', 'končetiny na zemi')}
          </tspan>
        </text>
        <text className="sim-small" x={24} y={72}>
          {down.length === 0
            ? e(
                'Suspension: all feet in the air',
                'Fáze vznosu: všechny tlapky ve vzduchu',
              )
            : down.length >= 3
              ? e(
                  'Support triangle: statically stable',
                  'Opěrný trojúhelník: staticky stabilní',
                )
              : e(
                  'Support on two feet: stable only in motion',
                  'Opora na dvou: stabilní jen v pohybu',
                )}
        </text>
        <text className="sim-small" x={616} y={26} textAnchor="end">
          {e('duty factor', 'faktor opory')} {g.duty.toFixed(2)} ·{' '}
          {e('cranial', 'kraniálně')} →
        </text>

        <Panel
          box={fb}
          title={e('Footfall diagram · 2 strides', 'Diagram došlapů · 2 kroky')}
        />
        {[0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map((x) => (
          <line
            key={x}
            className="sim-grid"
            x1={bx + (x / 2) * bw}
            x2={bx + (x / 2) * bw}
            y1={fb.y + 30}
            y2={fb.y + 170}
          />
        ))}
        {limbs.map((l, row) => {
          const y = fb.y + 34 + row * 34;
          const bars: ReactNode[] = [];
          let start = -1;
          for (let i = 0; i <= 400; i++) {
            const on = i < 400 && inStance(gait, (i / 200) % 1, l);
            if (on && start < 0) start = i;
            if (!on && start >= 0) {
              bars.push(
                <rect
                  key={i}
                  x={bx + (start / 400) * bw}
                  y={y}
                  width={((i - start) / 400) * bw}
                  height={22}
                  rx={11}
                  fill={limbColor(l)}
                  opacity={0.9}
                />,
              );
              start = -1;
            }
          }
          return (
            <g key={l}>
              <text className="sim-label" x={fb.x + 12} y={y + 15}>
                {limbNames[l][cs ? 1 : 0]}
              </text>
              <rect
                x={bx}
                y={y}
                width={bw}
                height={22}
                rx={11}
                fill={MUTED}
                opacity={0.12}
              />
              {bars}
            </g>
          );
        })}
        {[u, u + 1].map((x, i) => (
          <line
            key={i}
            className="sim-cursor"
            x1={bx + (x / 2) * bw}
            x2={bx + (x / 2) * bw}
            y1={fb.y + 28}
            y2={fb.y + 172}
          />
        ))}

        <Panel
          box={tv}
          title={e('Top view · support', 'Pohled shora · opora')}
        />
        <path
          d={topBody}
          fill="url(#sim-g-fur)"
          opacity={0.55}
          stroke="#6b4a2a"
        />
        {down.length >= 2 && (
          <polygon
            points={poly}
            fill={MINT}
            fillOpacity={0.22}
            stroke={MINT}
            strokeWidth={1.5}
            strokeDasharray="5 4"
          />
        )}
        {limbs.map(pawPrint)}
      </Figure>
    </>
  );
}

// ---------------------------------------------------------------- heart
// Left heart pressures (mmHg, schematic), ECG and sounds for a cycle of
// length T starting at the R wave.
function cardiac(hr: number) {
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
function HeartDrawing({
  x,
  c,
  t,
}: {
  x: number;
  c: ReturnType<typeof cardiac>;
  t: number;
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
  const leaflets = (l: number, r: number, open: boolean) => {
    const m = (l + r) / 2;
    return (
      <g stroke={TENDON} strokeWidth={3.5} strokeLinecap="round">
        <line x1={l} y1={104} x2={open ? l + 8 : m - 1} y2={open ? 128 : 108} />
        <line x1={r} y1={104} x2={open ? r - 8 : m + 1} y2={open ? 128 : 108} />
      </g>
    );
  };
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
        cx={142}
        cy={66}
        rx={30 * sa}
        ry={25 * sa}
        fill="url(#sim-g-art)"
      />
      <path d={smooth(scale(RV, sv))} fill="url(#sim-g-ven)" />
      <path d={smooth(scale(LV, sv))} fill="url(#sim-g-art)" />
      {leaflets(40, 86, av)}
      {leaflets(108, 166, av)}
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
function HeartSim({ t, e, cs }: { t: number; e: E; cs: boolean }) {
  const [hr, setHr] = useState(90);
  const c = cardiac(hr);
  const span = 2,
    now = t % span,
    x = now % c.T;
  const at = (fn: (x: number) => number) => (s: number) => fn(s % c.T);
  const beats = Math.ceil(span / c.T) + 1;
  const bands = Array.from({ length: beats }, (_, k) => [
    { from: k * c.T, to: k * c.T + c.ivc, fill: VEIN },
    { from: k * c.T + c.ivc, to: k * c.T + c.ts, fill: RED },
    { from: k * c.T + c.ts, to: k * c.T + c.ts + c.ivr, fill: VEIN },
  ]).flat();
  const av = x > c.ts + c.ivr,
    sl = x > c.ivc && x < c.ts;
  const pill = (label: string, open: boolean, y: number) => (
    <g>
      <text className="sim-small" x={444} y={y + 13}>
        {label}
      </text>
      <rect
        x={562}
        y={y}
        width={58}
        height={18}
        rx={9}
        fill={open ? MINT : MUTED}
        opacity={open ? 0.9 : 0.3}
      />
      <text x={591} y={y + 13} textAnchor="middle" className="sim-pill">
        {open ? e('open', 'otevř.') : e('closed', 'zavř.')}
      </text>
    </g>
  );
  return (
    <>
      <label className="sim-slider">
        {e('Heart rate', 'Tepová frekvence')}: <strong>{hr} / min</strong>
        <input
          type="range"
          min={60}
          max={180}
          step={5}
          value={hr}
          onChange={(ev) => setHr(Number(ev.target.value))}
        />
      </label>
      <Figure
        h={456}
        label={e(
          'Wiggers diagram with ECG, left atrial, left ventricular and aortic pressure, phonocardiogram, and an animated four-chamber heart',
          'Wiggersův diagram s EKG, tlakem v levé síni, levé komoře a aortě, fonokardiogramem a animovaným srdcem',
        )}
      >
        <Chart
          box={{ x: 10, y: 6, w: 410, h: 82 }}
          title={e('ECG', 'EKG')}
          range={[-0.35, 1.1]}
          span={[0, span]}
          series={[{ f: at(c.ecg), color: MINT, width: 1.8 }]}
          cursor={now}
        />
        <Chart
          box={{ x: 10, y: 96, w: 410, h: 214 }}
          title={e('Pressure · mmHg', 'Tlak · mmHg')}
          range={[0, 130]}
          span={[0, span]}
          ticks={[0, 40, 80, 120]}
          bands={bands}
          series={[
            { f: at(c.ao), color: RED, label: 'aorta' },
            { f: at(c.lv), color: BLUE, label: e('LV', 'LK') },
            { f: at(c.la), color: ORANGE, label: e('LA', 'LS') },
          ]}
          cursor={now}
        />
        <Chart
          box={{ x: 10, y: 318, w: 410, h: 88 }}
          title={e('Heart sounds', 'Ozvy')}
          range={[-1.1, 1.1]}
          span={[0, span]}
          series={[{ f: at(c.pcg), color: '#8fa1b0', width: 1.2, n: 900 }]}
          cursor={now}
        >
          {Array.from({ length: beats }, (_, k) =>
            [0.025, c.ts + 0.015].map((s, j) => {
              const xx = k * c.T + s;
              return xx < span ? (
                <text
                  key={`${k}${j}`}
                  className="sim-tick"
                  x={22 + (xx / span) * 386}
                  y={402}
                  textAnchor="middle"
                >
                  {j ? 'S2' : 'S1'}
                </text>
              ) : null;
            }),
          )}
        </Chart>
        <g className="sim-tick">
          <rect
            x={20}
            y={420}
            width={10}
            height={10}
            rx={2}
            fill={RED}
            opacity={0.4}
          />
          <text x={34} y={429}>
            {e('ejection', 'ejekce')}
          </text>
          <rect
            x={100}
            y={420}
            width={10}
            height={10}
            rx={2}
            fill={VEIN}
            opacity={0.4}
          />
          <text x={114} y={429}>
            {e('isovolumetric phases', 'izovolumické fáze')}
          </text>
          <text x={20} y={448}>
            {e('Systole', 'Systola')} {Math.round(c.ts * 1000)} ms ·{' '}
            {e('diastole', 'diastola')} {Math.round((c.T - c.ts) * 1000)} ms
          </text>
        </g>
        <rect
          x={250}
          y={440}
          width={170}
          height={10}
          rx={5}
          fill={VEIN}
          opacity={0.45}
        />
        <rect
          x={250}
          y={440}
          width={170 * (c.ts / c.T)}
          height={10}
          rx={5}
          fill={RED}
          opacity={0.8}
        />

        <Panel
          box={{ x: 430, y: 6, w: 200, h: 304 }}
          title={e('Four-chamber view', 'Čtyřdutinový pohled')}
        />
        <g transform="translate(430 52)">
          <HeartDrawing x={x} c={c} t={t} />
        </g>
        <Panel box={{ x: 430, y: 318, w: 200, h: 122 }} />
        <text className="sim-label" x={444} y={342}>
          {c.phase(x)[cs ? 1 : 0]}
        </text>
        {pill(e('Mitral, tricuspid', 'Mitrální, trikuspid.'), av, 354)}
        {pill(e('Aortic, pulmonic', 'Aortální, pulmonální'), sl, 380)}
        <text className="sim-value" x={444} y={430}>
          {x < 0.06 ? 'S1' : x > c.ts && x < c.ts + 0.05 ? 'S2' : ''}
        </text>
      </Figure>
      <ValveAreas e={e} s1={x - 0.025} s2={x - c.ts - 0.015} />
    </>
  );
}
// Lateral thorax with the valve areas over their intercostal spaces; rings
// pulse with the sound each area is linked to (AV valves S1, semilunar S2).
function ValveAreas({ e, s1, s2 }: { e: E; s1: number; s2: number }) {
  const ribX = (k: number, y: number) => 46 + (k - 3) * 50 + 0.16 * (y - 40);
  const ics = (n: number, y: number): P => [
    (ribX(n, y) + ribX(n + 1, y)) / 2,
    y,
  ];
  const flip = (mirror: boolean, x: number) =>
    mirror ? `translate(${2 * x} 0) scale(-1 1)` : undefined;
  const side = (
    title: string,
    dx: number,
    mirror: boolean,
    dots: { p: P; label: string; col: string; s: number }[],
  ) => (
    <g
      transform={`translate(${dx} 0)${mirror ? ' translate(300 0) scale(-1 1)' : ''}`}
    >
      <rect
        className="sim-panel"
        x={0}
        y={6}
        width={300}
        height={244}
        rx={10}
      />
      <ellipse
        cx={ics(4, 150)[0] + 6}
        cy={150}
        rx={78}
        ry={52}
        transform={`rotate(-18 ${ics(4, 150)[0] + 6} 150)`}
        fill={RED}
        opacity={0.18}
      />
      <path
        d="M14,40 L290,40"
        stroke={BONE_EDGE}
        strokeWidth={10}
        strokeLinecap="round"
      />
      <path
        d="M14,40 L290,40"
        stroke={BONE}
        strokeWidth={7}
        strokeLinecap="round"
        strokeDasharray="20 4"
      />
      {[3, 4, 5, 6, 7].map((k) => {
        const d = `M${ribX(k, 40)},42 Q${ribX(k, 110) + 6},110 ${ribX(k, 172)},172`;
        return (
          <g key={k}>
            <path
              d={d}
              fill="none"
              stroke={BONE_EDGE}
              strokeWidth={8}
              strokeLinecap="round"
            />
            <path
              d={d}
              fill="none"
              stroke={BONE}
              strokeWidth={5.5}
              strokeLinecap="round"
            />
            <path
              d={`M${ribX(k, 172)},172 Q${ribX(k, 172) + 2},200 ${ribX(k, 172) - 12},214`}
              fill="none"
              stroke={CART}
              strokeWidth={5}
              strokeLinecap="round"
            />
            {
              <text
                className="sim-tick"
                x={ribX(k, 40)}
                y={28}
                textAnchor="middle"
                transform={flip(mirror, ribX(k, 40))}
              >
                {k}
              </text>
            }
          </g>
        );
      })}
      <path
        d="M24,218 L250,218"
        stroke={BONE_EDGE}
        strokeWidth={9}
        strokeLinecap="round"
      />
      <path
        d="M24,218 L250,218"
        stroke={BONE}
        strokeWidth={6}
        strokeLinecap="round"
        strokeDasharray="22 4"
      />
      <line
        x1={10}
        x2={290}
        y1={172}
        y2={172}
        stroke={MUTED}
        strokeDasharray="4 4"
      />
      {/* Olecranon and triceps edge covering the cranioventral thorax. */}
      <path
        d="M2,120 C40,128 70,170 64,236 L2,240 Z"
        fill="url(#sim-g-fur)"
        opacity={0.5}
      />
      {dots.map((d) => (
        <g key={d.label}>
          {d.s > 0 && d.s < 0.45 && (
            <circle
              cx={d.p[0]}
              cy={d.p[1]}
              r={12 + 50 * d.s}
              fill="none"
              stroke={d.col}
              strokeWidth={2}
              opacity={1 - d.s / 0.45}
            />
          )}
          <circle
            cx={d.p[0]}
            cy={d.p[1]}
            r={12}
            fill={d.col}
            stroke="#fff"
            strokeWidth={2}
            filter="url(#sim-f-shadow)"
          />
          <text
            x={d.p[0]}
            y={d.p[1] + 4}
            textAnchor="middle"
            className="sim-pill"
            transform={flip(mirror, d.p[0])}
          >
            {d.label}
          </text>
        </g>
      ))}
      <text
        className="sim-title"
        x={12}
        y={242}
        transform={mirror ? 'translate(300 0) scale(-1 1)' : undefined}
      >
        {title}
      </text>
    </g>
  );
  return (
    <svg
      className="sim-figure sim-areas"
      viewBox="0 0 640 256"
      role="img"
      aria-label={e(
        'Valve areas: left side P 3rd, A 4th, M 5th intercostal space; right side T 3rd to 5th',
        'Místa poslechu: vlevo P 3., A 4., M 5. mezižebří; vpravo T 3.-5. mezižebří',
      )}
    >
      {side(
        e(
          'Left side · ribs 3-7 · cranial ←',
          'Levá strana · žebra 3-7 · kraniálně ←',
        ),
        10,
        false,
        [
          { p: ics(3, 186), label: 'P', col: VEIN, s: s2 },
          { p: ics(4, 112), label: 'A', col: RED, s: s2 },
          { p: ics(5, 172), label: 'M', col: ORANGE, s: s1 },
        ],
      )}
      {side(
        e('Right side · cranial →', 'Pravá strana · kraniálně →'),
        330,
        true,
        [{ p: ics(4, 168), label: 'T', col: MINT, s: s1 }],
      )}
    </svg>
  );
}

// ---------------------------------------------------------------- breath
function BreathSim({ t, e }: { t: number; e: E }) {
  const [pant, setPant] = useState(false);
  const period = pant ? 0.6 : 3.5,
    tidal = pant ? 0.3 : 1,
    insp = pant ? 0.5 : 0.4;
  const vol = (s: number) => {
    const u = (((s / period) % 1) + 1) % 1;
    if (u < insp) return tidal * ease(u / insp);
    const k = 4,
      x = (u - insp) / (1 - insp);
    return (tidal * (Math.exp(-k * x) - Math.exp(-k))) / (1 - Math.exp(-k));
  };
  const flow = (s: number) => (vol(s + 0.01) - vol(s - 0.01)) / 0.02;
  const pleural = (s: number) =>
    -5 - 3 * vol(s) - 0.6 * flow(s) * (pant ? 0.3 : 1);
  const span = 7,
    now = t % span,
    v = vol(t),
    fl = flow(t);
  const at = (fn: (s: number) => number) => (s: number) => fn(s + t - now);
  const fmax = pant ? 4.5 : 2.2;
  const ribs = [118, 138, 152, 162, 168, 168, 162, 150, 136];
  const dia = 22 * v;
  const lung: P[] = [
    [70, 84],
    [150, 74],
    [228, 80],
    [262 + dia, 128],
    [258 + dia * 1.1, 200],
    [214 + dia * 0.5, 246 + 6 * v],
    [130, 250 + 8 * v],
    [72, 214],
    [58, 150],
  ];
  const diaPath = `M${266 + dia},64 Q${186 + dia * 2.6},170 ${258 + dia},290`;
  const trachea = 'M-6,100 Q60,104 120,130';
  const state =
    fl > 0.02
      ? e('Inspiration', 'Nádech')
      : fl < -0.02
        ? e('Expiration', 'Výdech')
        : e('Pause', 'Pauza');
  const dead = 32 + 74 - (0.35 / 1.1) * 74;
  return (
    <>
      <div
        className="sim-options"
        role="group"
        aria-label={e('Breathing pattern', 'Způsob dýchání')}
      >
        <button aria-pressed={!pant} onClick={() => setPant(false)}>
          {e('Quiet breathing', 'Klidné dýchání')}
        </button>
        <button aria-pressed={pant} onClick={() => setPant(true)}>
          Panting
        </button>
      </div>
      <Figure
        h={350}
        label={e(
          'Lateral thorax with ribs, lungs and diaphragm moving, with volume, airflow and pleural pressure traces',
          'Hrudník z boku s pohybem žeber, plic a bránice a křivky objemu, průtoku a pleurálního tlaku',
        )}
      >
        <Panel
          box={{ x: 10, y: 6, w: 312, h: 338 }}
          title={e('Thorax · left lateral', 'Hrudník · zleva')}
        />
        <g transform="translate(6 0)">
          <path
            d={smooth([
              [262 + dia, 80],
              [312, 76],
              [312, 270],
              [256 + dia, 284],
              [232 + dia * 1.6, 180],
            ])}
            fill="url(#sim-g-liver)"
            opacity={0.85}
          />
          <text className="sim-on-dark" x={292} y={190} textAnchor="middle">
            {e('liver', 'játra')}
          </text>
          <path
            d={smooth(lung)}
            fill="url(#sim-g-lung)"
            stroke="#a85a62"
            strokeWidth={1.2}
          />
          <g
            fill="none"
            stroke="#a85a62"
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.7}
          >
            <path
              d={`M120,130 Q170,${140 + 6 * v} ${220 + dia * 0.6},${160 + 8 * v}`}
            />
            <path
              d={`M150,136 Q180,${180 + 6 * v} ${196 + dia * 0.4},${214 + 8 * v}`}
            />
            <path d="M120,130 Q100,170 92,206" />
            <path d="M130,132 Q150,100 186,96" />
          </g>
          <path
            d={trachea}
            fill="none"
            stroke={CART}
            strokeWidth={12}
            strokeLinecap="round"
          />
          <path
            d={trachea}
            fill="none"
            stroke="#5f8fa3"
            strokeWidth={12}
            strokeDasharray="2 5"
            opacity={0.6}
          />
          {ribs.map((L, i) => {
            const d = `M0,0 Q16,${L * 0.5} 6,${L}`;
            return (
              <g
                key={i}
                transform={`translate(${46 + i * 26} 60) rotate(${-(28 - 8 * v)})`}
              >
                <path
                  d={d}
                  fill="none"
                  stroke={BONE_EDGE}
                  strokeWidth={7}
                  strokeLinecap="round"
                />
                <path
                  d={d}
                  fill="none"
                  stroke={BONE}
                  strokeWidth={4.5}
                  strokeLinecap="round"
                />
                <path
                  d={`M6,${L} q-2,14 -10,22`}
                  fill="none"
                  stroke={CART}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
              </g>
            );
          })}
          {Array.from({ length: 11 }, (_, i) => (
            <g key={i}>
              <path
                d={`M${38 + i * 26},50 L${44 + i * 26},${i < 5 ? 26 : 32} L${48 + i * 26},50`}
                fill={BONE}
                stroke={BONE_EDGE}
              />
              <rect
                x={30 + i * 26}
                y={50}
                width={22}
                height={16}
                rx={4}
                fill="url(#sim-g-bone)"
                stroke={BONE_EDGE}
              />
            </g>
          ))}
          <path
            d={diaPath}
            fill="none"
            stroke="#6e221e"
            strokeWidth={11}
            strokeLinecap="round"
          />
          <path
            d={diaPath}
            fill="none"
            stroke="url(#sim-g-muscle)"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <Callout
            at={[24, 132]}
            to={[30, 102]}
            text="trachea"
            anchor="start"
          />
          <Callout
            at={[120, 300]}
            to={[140, 242]}
            text={e('lung', 'plíce')}
            anchor="start"
          />
          <Callout
            at={[236, 320]}
            to={[256 + dia, 284]}
            text={e('diaphragm', 'bránice')}
          />
          <Callout
            at={[210, 28]}
            to={[196, 52]}
            text={e('vertebrae', 'obratle')}
          />
          <Callout
            at={[30, 282]}
            to={[60, 238]}
            text={e('rib', 'žebro')}
            anchor="start"
          />
        </g>
        <rect
          x={20}
          y={312}
          width={104}
          height={26}
          rx={13}
          fill={fl > 0.02 ? BLUE : fl < -0.02 ? ORANGE : '#8fa1b0'}
        />
        <text x={72} y={331} textAnchor="middle" className="sim-pill">
          {state}
        </text>

        <Chart
          box={{ x: 330, y: 6, w: 300, h: 108 }}
          title={e('Volume', 'Objem')}
          range={[-0.05, 1.05]}
          span={[0, span]}
          series={[{ f: at(vol), color: BLUE }]}
          cursor={now}
        >
          {pant && (
            <>
              <line
                x1={342}
                x2={618}
                y1={dead}
                y2={dead}
                stroke={RED}
                strokeDasharray="4 3"
              />
              <text
                className="sim-tick"
                x={616}
                y={dead - 4}
                textAnchor="end"
                fill={RED}
              >
                {e('≈ dead space', '≈ mrtvý prostor')}
              </text>
            </>
          )}
        </Chart>
        <Chart
          box={{ x: 330, y: 120, w: 300, h: 108 }}
          title={e('Airflow · in +, out −', 'Průtok · dovnitř +, ven −')}
          range={[-fmax, fmax]}
          span={[0, span]}
          ticks={[0]}
          series={[{ f: at(flow), color: MINT }]}
          cursor={now}
        />
        <Chart
          box={{ x: 330, y: 234, w: 300, h: 110 }}
          title={e('Pleural pressure · cmH₂O', 'Pleurální tlak · cmH₂O')}
          range={[-12, 1]}
          span={[0, span]}
          ticks={[0, -5, -10]}
          series={[{ f: at(pleural), color: ORANGE }]}
          cursor={now}
        />
      </Figure>
      <p className="sim-caption">
        {Math.round(60 / period)}{' '}
        {e(
          'breaths/min in the model; illustrative values, pleural pressure stays below atmospheric (0).',
          'dechů/min v modelu; ilustrativní hodnoty, pleurální tlak zůstává pod atmosférickým (0).',
        )}
      </p>
    </>
  );
}

// ---------------------------------------------------------------- reflex
const segments = [
  ...Array.from({ length: 8 }, (_, i) => `C${i + 1}`),
  ...Array.from({ length: 13 }, (_, i) => `T${i + 1}`),
  ...Array.from({ length: 7 }, (_, i) => `L${i + 1}`),
  'S1',
  'S2',
  'S3',
];
type Reflex = {
  name: [string, string];
  segs: [string, string];
  entry?: string; // where the afferent enters if it ascends (cutaneous trunci)
  kind: 'spindle' | 'skin';
  receptor: [string, string];
  nerve: [string, string];
  effector: [string, string];
  response: [string, string];
  poly: boolean;
};
const reflexes: Record<string, Reflex> = {
  patellar: {
    name: ['Patellar', 'Patelární'],
    segs: ['L4', 'L6'],
    kind: 'spindle',
    receptor: [
      'Tap on the patellar ligament: quadriceps spindles',
      'Poklep na lig. patellae: vřeténka m. quadriceps',
    ],
    nerve: ['Femoral nerve', 'N. femoralis'],
    effector: ['Quadriceps femoris', 'M. quadriceps femoris'],
    response: ['Stifle extends', 'Extenze kolene'],
    poly: false,
  },
  withdrawalPelvic: {
    name: ['Withdrawal, pelvic limb', 'Flexorový, pánevní končetina'],
    segs: ['L6', 'S1'],
    kind: 'skin',
    receptor: ['Toe pinch: nociceptors', 'Stisk prstu: nociceptory'],
    nerve: [
      'Sciatic nerve (with femoral for hip flexion)',
      'N. ischiadicus (flexe kyčle i n. femoralis)',
    ],
    effector: [
      'Flexors of hip, stifle, hock and digits',
      'Flexory kyčle, kolene, hlezna a prstů',
    ],
    response: ['Whole limb flexes', 'Ohnutí celé končetiny'],
    poly: true,
  },
  withdrawalThoracic: {
    name: ['Withdrawal, thoracic limb', 'Flexorový, hrudní končetina'],
    segs: ['C6', 'T2'],
    kind: 'skin',
    receptor: ['Toe pinch: nociceptors', 'Stisk prstu: nociceptory'],
    nerve: [
      'Musculocutaneous, axillary, median, ulnar and radial nerves',
      'N. musculocutaneus, axillaris, medianus, ulnaris a radialis',
    ],
    effector: [
      'Flexors of shoulder, elbow, carpus and digits',
      'Flexory ramene, lokte, karpu a prstů',
    ],
    response: ['Whole limb flexes', 'Ohnutí celé končetiny'],
    poly: true,
  },
  perineal: {
    name: ['Perineal', 'Perineální'],
    segs: ['S1', 'S3'],
    kind: 'skin',
    receptor: ['Touch of the perineal skin', 'Dotyk kůže perinea'],
    nerve: [
      'Pudendal nerve (and caudal nerves)',
      'N. pudendus (a nn. caudales)',
    ],
    effector: [
      'External anal sphincter, tail flexors',
      'M. sphincter ani externus, flexory ocasu',
    ],
    response: [
      'Anus contracts, tail flexes',
      'Stah řitního svěrače, ohnutí ocasu',
    ],
    poly: true,
  },
  cutaneous: {
    name: ['Cutaneous trunci', 'Kožní reflex trupu'],
    segs: ['C8', 'T1'],
    entry: 'L1',
    kind: 'skin',
    receptor: [
      'Pinch of the dorsal trunk skin',
      'Štípnutí kůže na hřbetu trupu',
    ],
    nerve: ['Lateral thoracic nerve', 'N. thoracicus lateralis'],
    effector: ['Cutaneus trunci muscle', 'M. cutaneus trunci'],
    response: ['Skin twitches on both sides', 'Záškub kůže na obou stranách'],
    poly: true,
  },
};
// Point at fraction k along a polyline.
function along(pts: P[], k: number): P {
  const lens = pts
    .slice(1)
    .map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let d = clamp(k) * lens.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i])
      return add(
        pts[i],
        mul(sub(pts[i + 1], pts[i]), lens[i] ? d / lens[i] : 0),
      );
    d -= lens[i];
  }
  return pts[pts.length - 1];
}
function ReflexSim({ t, e, cs }: { t: number; e: E; cs: boolean }) {
  const [id, setId] = useState('patellar');
  const r = reflexes[id],
    L = cs ? 1 : 0;
  const u = (t % 3.2) / 3.2;
  const seg = (s: string) => segments.indexOf(s),
    sx = (i: number) => 22 + i * 19.3 + 9;
  const [a, b] = r.segs.map(seg);
  const mid = (sx(a) + sx(b)) / 2;
  const cx = 330,
    cy = 222;
  const grey = mirrored(
    [
      [0, -14],
      [-6, -20],
      [-22, -46],
      [-31, -47],
      [-24, -20],
      [-40, 6],
      [-48, 34],
      [-32, 44],
      [-12, 18],
      [0, 12],
    ],
    [cx, cy],
    'x',
  );
  const G: P = [212, 152],
    R: P = [100, 336],
    muscle: P = [520, 344];
  const dHorn: P = [cx - 26, cy - 30],
    vHorn: P = [cx - 36, cy + 28],
    inter: P = [cx - 12, cy + 2];
  const aff: P[] = [R, [196, 300], [214, 252], G, [cx - 66, cy - 40], dHorn];
  const syn: P[] = r.poly ? [dHorn, inter, vHorn] : [dHorn, vHorn];
  const eff: P[] = [
    vHorn,
    [cx - 70, cy + 40],
    [224, 252],
    [206, 300],
    [272, 374],
    [450, 374],
    [muscle[0] - 10, muscle[1] - 14],
  ];
  const fa = 0.3,
    fs = r.poly ? 0.16 : 0.07,
    fe = 0.3;
  const phase = u < fa ? 0 : u < fa + fs ? 1 : u < fa + fs + fe ? 2 : 3;
  const dotAt = (k: number): P | null =>
    k < 0
      ? null
      : k < fa
        ? along(aff, k / fa)
        : k < fa + fs
          ? along(syn, (k - fa) / fs)
          : k < fa + fs + fe
            ? along(eff, (k - fa - fs) / fe)
            : null;
  const contract = phase === 3 ? bump(u, fa + fs + fe + 0.08, 0.08) : 0;
  const ml = 150 * (1 - 0.14 * contract),
    mw = 15 * (1 + 0.4 * contract);
  const stim = bump(u, 0.02, 0.025);
  const regions: [string, number, number][] = [
    [e('cervical', 'krční'), 0, 7],
    [e('thoracic', 'hrudní'), 8, 20],
    [e('lumbar', 'bederní'), 21, 27],
    [e('sacral', 'křížové'), 28, 30],
  ];
  return (
    <>
      <div
        className="sim-options"
        role="group"
        aria-label={e('Reflex', 'Reflex')}
      >
        {Object.entries(reflexes).map(([k, x]) => (
          <button key={k} aria-pressed={id === k} onClick={() => setId(k)}>
            {x.name[L]}
          </button>
        ))}
      </div>
      <Figure
        label={e(
          `Reflex arc of the ${r.name[0]} reflex, spinal segments ${r.segs.join('-')}`,
          `Reflexní oblouk: ${r.name[1]}, míšní segmenty ${r.segs.join('-')}`,
        )}
      >
        <Panel box={{ x: 10, y: 4, w: 620, h: 76 }} />
        {regions.map(([name, s0, s1]) => (
          <g key={name} className="sim-tick">
            <path
              d={`M${sx(s0) - 8},24 L${sx(s0) - 8},20 L${sx(s1) + 8},20 L${sx(s1) + 8},24`}
              fill="none"
              stroke="#8fa1b0"
            />
            <text x={(sx(s0) + sx(s1)) / 2} y={16} textAnchor="middle">
              {name}
            </text>
          </g>
        ))}
        <rect
          x={20}
          y={28}
          width={600}
          height={22}
          rx={11}
          fill="url(#sim-g-cord)"
          stroke={BONE_EDGE}
        />
        {segments.map((s, i) => {
          const on = i >= a && i <= b,
            entry = r.entry === s;
          return (
            <g key={s}>
              <line
                x1={22 + i * 19.3}
                x2={22 + i * 19.3}
                y1={30}
                y2={48}
                stroke={BONE_EDGE}
                strokeOpacity={0.4}
              />
              {(on || entry) && (
                <rect
                  x={23 + i * 19.3}
                  y={30}
                  width={17.3}
                  height={18}
                  rx={5}
                  fill={on ? MINT : BLUE}
                  filter="url(#sim-f-glow)"
                />
              )}
              {(on || entry || /^(C1|T1|L1|S1)$/.test(s)) && (
                <text
                  x={sx(i)}
                  y={66}
                  textAnchor="middle"
                  className={on || entry ? 'sim-label' : 'sim-tick'}
                >
                  {s}
                </text>
              )}
            </g>
          );
        })}
        {r.entry && (
          <path
            d={`M${sx(seg(r.entry))},52 Q${(sx(seg(r.entry)) + mid) / 2},78 ${mid + 10},52`}
            fill="none"
            stroke={BLUE}
            strokeWidth={2}
            strokeDasharray="4 3"
            markerEnd="url(#sim-m-b)"
          />
        )}
        <line
          x1={mid}
          y1={72}
          x2={cx}
          y2={cy - 64}
          stroke="#8fa1b0"
          strokeDasharray="2 4"
        />

        <Panel
          box={{ x: 10, y: 88, w: 620, h: 306 }}
          title={e(
            'Reflex arc · cord cross-section',
            'Reflexní oblouk · příčný řez míchou',
          )}
        />
        <g
          fill="none"
          stroke={NERVE}
          strokeOpacity={0.35}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline
            points={line([[cx - 66, cy - 40], G, [214, 252], [200, 300]])}
            strokeWidth={14}
          />
          <polyline
            points={line([
              [cx - 70, cy + 40],
              [224, 252],
            ])}
            strokeWidth={12}
          />
        </g>
        <ellipse
          cx={cx}
          cy={cy}
          rx={80}
          ry={62}
          fill="#ece6d8"
          stroke="#b9ae95"
          strokeWidth={1.5}
          filter="url(#sim-f-shadow)"
        />
        <path d={grey} fill="#c9a5a2" stroke="#9c7b78" />
        <circle cx={cx} cy={cy + 2} r={2.5} fill="#7a5a58" />
        <line x1={cx} y1={cy - 62} x2={cx} y2={cy - 48} stroke="#9c7b78" />
        <line
          x1={cx}
          y1={cy + 62}
          x2={cx}
          y2={cy + 46}
          stroke="#9c7b78"
          strokeWidth={3}
        />
        <ellipse
          cx={G[0]}
          cy={G[1]}
          rx={17}
          ry={12}
          transform={`rotate(-30 ${G[0]} ${G[1]})`}
          fill={NERVE}
          stroke="#b08e2e"
        />
        <polyline
          points={line(aff)}
          fill="none"
          stroke={BLUE}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <polyline
          points={line(syn)}
          fill="none"
          stroke={MINT}
          strokeWidth={2.5}
          strokeDasharray={r.poly ? undefined : '3 3'}
        />
        <polyline
          points={line(eff)}
          fill="none"
          stroke={ORANGE}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <circle cx={G[0]} cy={G[1]} r={5} fill={BLUE} />
        {r.poly && <circle cx={inter[0]} cy={inter[1]} r={4.5} fill={MINT} />}
        <path
          d={`M${vHorn[0] - 7},${vHorn[1] + 6} L${vHorn[0]},${vHorn[1] - 7} L${vHorn[0] + 7},${vHorn[1] + 6} Z`}
          fill={ORANGE}
        />
        <Callout
          at={[150, 122]}
          to={[G[0] - 10, G[1] - 6]}
          text={e('spinal ganglion', 'míšní ganglion')}
        />
        <Callout
          at={[436, 150]}
          to={[cx + 26, cy - 34]}
          text={e('dorsal horn', 'dorzální roh')}
        />
        <Callout
          at={[436, 222]}
          to={[cx + 72, cy]}
          text={e('white matter', 'bílá hmota')}
        />
        <Callout
          at={[436, 288]}
          to={[cx + 38, cy + 30]}
          text={e('ventral horn', 'ventrální roh')}
        />
        {r.kind === 'spindle' ? (
          <g>
            <Belly a={[34, 336]} b={[166, 336]} w={14} />
            <path
              d={smooth([
                [80, 336],
                [100, 330],
                [120, 336],
                [100, 342],
              ])}
              fill={TENDON}
              stroke={BLUE}
              strokeWidth={1.5}
            />
            <path
              d="M88,333 l4,6 l4,-6 l4,6 l4,-6 l4,6"
              fill="none"
              stroke={BLUE}
              strokeWidth={1.4}
            />
            <g transform={`rotate(${-30 + 30 * stim} 100 292)`}>
              <rect
                x={96}
                y={262}
                width={8}
                height={36}
                rx={3}
                fill="#8fa1b0"
              />
              <rect
                x={84}
                y={252}
                width={32}
                height={14}
                rx={4}
                fill="#b4c0ca"
              />
            </g>
          </g>
        ) : (
          <g>
            <rect
              x={36}
              y={330}
              width={130}
              height={10}
              rx={3}
              fill="#e3b99a"
            />
            <rect
              x={36}
              y={340}
              width={130}
              height={16}
              rx={3}
              fill="#d8a687"
              opacity={0.7}
            />
            <path
              d="M100,336 l-8,-6 M100,336 l0,-8 M100,336 l8,-6"
              stroke={BLUE}
              strokeWidth={1.5}
              fill="none"
            />
            <g
              stroke={RED}
              strokeWidth={3}
              markerEnd="url(#sim-m-r)"
              opacity={0.4 + 0.6 * stim}
            >
              <line x1={70} y1={312 - 6 * stim} x2={88} y2={324} />
              <line x1={130} y1={312 - 6 * stim} x2={112} y2={324} />
            </g>
          </g>
        )}
        <text className="sim-small" x={100} y={378} textAnchor="middle">
          {e('receptor', 'receptor')}
        </text>
        <line
          x1={muscle[0] - 95}
          y1={muscle[1]}
          x2={muscle[0] + 95}
          y2={muscle[1]}
          stroke={TENDON}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <Belly
          a={[muscle[0] - ml / 2, muscle[1]]}
          b={[muscle[0] + ml / 2, muscle[1]]}
          w={mw}
        />
        <path
          d={`M${muscle[0] - 10},${muscle[1] - 14} l-6,6 M${muscle[0] - 10},${muscle[1] - 14} l6,6`}
          stroke={ORANGE}
          strokeWidth={1.5}
        />
        <text
          className="sim-small"
          x={muscle[0]}
          y={muscle[1] + 38}
          textAnchor="middle"
        >
          {r.effector[L]}
        </text>
        {[0, 0.012, 0.024, 0.036].map((lag, i) => {
          const p = dotAt(u - lag);
          return p ? (
            <circle
              key={i}
              cx={p[0]}
              cy={p[1]}
              r={7 - i * 1.5}
              fill={phase === 0 ? BLUE : phase === 1 ? MINT : ORANGE}
              opacity={1 - i * 0.25}
              filter={i ? undefined : 'url(#sim-f-glow)'}
            />
          ) : null;
        })}
        <text className="sim-value" x={460} y={126}>
          {r.segs.join('-')}
        </text>
        {contract > 0.2 && (
          <text
            className="sim-value"
            x={muscle[0]}
            y={muscle[1] - 30}
            textAnchor="middle"
            fill={ORANGE}
          >
            {r.response[L]}
          </text>
        )}
      </Figure>
      <dl className="sim-facts">
        <dt>{e('Stimulus and receptor', 'Podnět a receptor')}</dt>
        <dd>{r.receptor[L]}</dd>
        <dt>{e('Spinal segments', 'Míšní segmenty')}</dt>
        <dd>
          {r.segs.join('-')}
          {r.entry &&
            e(
              ' (afferents ascend in the cord from the stimulated level)',
              ' (aference stoupají míchou od podrážděné úrovně)',
            )}
        </dd>
        <dt>{e('Efferent nerve', 'Eferentní nerv')}</dt>
        <dd>{r.nerve[L]}</dd>
        <dt>{e('Effector', 'Efektor')}</dt>
        <dd>{r.effector[L]}</dd>
        <dt>{e('Response', 'Odpověď')}</dt>
        <dd>{r.response[L]}</dd>
        <dt>{e('Synapses', 'Synapse')}</dt>
        <dd>
          {r.poly
            ? e('Polysynaptic (interneurons)', 'Polysynaptický (interneurony)')
            : e('Monosynaptic', 'Monosynaptický')}
        </dd>
      </dl>
    </>
  );
}

// ---------------------------------------------------------------- lever
// Lateral view of a left thoracic limb, cranial to the left. Humerus fixed;
// the antebrachium turns about the elbow. About 1 px = 1 mm (medium dog).
function leverAt(angle: number) {
  const E: P = [262, 170],
    S: P = [202, 70];
  const hu = Math.atan2(S[1] - E[1], S[0] - E[0]);
  const fa = hu - deg(angle);
  const dir: P = [Math.cos(fa), Math.sin(fa)],
    back: P = [dir[1], -dir[0]]; // caudal normal of the antebrachium
  const carpus = add(E, mul(dir, 150));
  const paw = add(carpus, [-26, 16]);
  // Olecranon tuber: behind (caudal to) the elbow axis and a little proximal.
  const ole = add(E, add(mul(back, 30), mul(dir, -15)));
  const T: P = [E[0] + 25, 34]; // long head, caudal border of the scapula
  const md = sub(ole, T),
    mlen = Math.hypot(...md);
  const muscleArm =
    Math.abs(md[0] * (E[1] - T[1]) - md[1] * (E[0] - T[0])) / mlen;
  const k = ((E[0] - T[0]) * md[0] + (E[1] - T[1]) * md[1]) / (mlen * mlen);
  const foot = add(T, mul(md, k)); // perpendicular foot from the elbow
  const loadArm = Math.abs(paw[0] - E[0]);
  return {
    E,
    S,
    carpus,
    paw,
    ole,
    T,
    foot,
    muscleArm,
    loadArm,
    ratio: loadArm / muscleArm,
  };
}
function LeverSim({
  t,
  e,
  playing,
  onManual,
}: {
  t: number;
  e: E;
  playing: boolean;
  onManual: () => void;
}) {
  const [manual, setManual] = useState(140);
  const angle = playing ? 115 + 30 * Math.sin((2 * Math.PI * t) / 5) : manual;
  const g = leverAt(angle);
  const scap: P[] = [
    add(g.S, [-14, 4]),
    add(g.S, [8, -40]),
    add(g.S, [48, -66]),
    add(g.S, [92, -56]),
    add(g.S, [30, 8]),
  ];
  const ground = g.paw[1] + 6;
  return (
    <>
      <label className="sim-slider">
        {e('Elbow angle', 'Úhel lokte')}: <strong>{Math.round(angle)}°</strong>
        <input
          type="range"
          min={85}
          max={145}
          value={Math.round(angle)}
          onChange={(ev) => {
            onManual();
            setManual(Number(ev.target.value));
          }}
        />
      </label>
      <Figure
        h={380}
        label={e(
          'Elbow lever: triceps on the olecranon against the ground reaction force on the paw, with both moment arms',
          'Páka lokte: triceps na olecranonu proti reakční síle podložky na tlapce, s oběma rameny sil',
        )}
      >
        <Panel
          box={{ x: 10, y: 6, w: 430, h: 368 }}
          title={e(
            'Left thoracic limb · lateral',
            'Levá hrudní končetina · zboku',
          )}
        />
        <line
          x1={20}
          x2={430}
          y1={ground}
          y2={ground}
          stroke="#8fa1b0"
          strokeWidth={1.5}
        />
        <Bones
          segs={[
            { a: g.S, b: g.E, w: 16 },
            { a: g.ole, b: g.carpus, w: 12 },
            { a: g.carpus, b: g.paw, w: 9 },
          ]}
          shapes={[
            <path key="s" d={smooth(scap)} />,
            <circle key="hh" cx={g.S[0]} cy={g.S[1]} r={15} />,
            <circle key="hc" cx={g.E[0]} cy={g.E[1]} r={12} />,
            <circle key="o" cx={g.ole[0]} cy={g.ole[1]} r={9} />,
            <circle key="c" cx={g.carpus[0]} cy={g.carpus[1]} r={9} />,
          ]}
        />
        <ellipse
          cx={g.paw[0] - 4}
          cy={g.paw[1] + 1}
          rx={15}
          ry={6}
          fill="#5a4636"
        />
        <Belly
          a={g.T}
          b={g.ole}
          w={9 + Math.min(14, g.ratio * 2.2)}
          bias={0.7}
        />
        <line
          x1={g.T[0]}
          y1={g.T[1]}
          x2={g.ole[0]}
          y2={g.ole[1]}
          stroke={RED}
          strokeDasharray="3 3"
          strokeOpacity={0.8}
        />
        <line
          x1={g.E[0]}
          y1={g.E[1]}
          x2={g.foot[0]}
          y2={g.foot[1]}
          stroke={RED}
          strokeWidth={2.5}
        />
        <text
          className="sim-label"
          x={g.foot[0] + 8}
          y={g.foot[1] + 18}
          fill={RED}
        >
          d₁
        </text>
        <line
          x1={g.E[0]}
          y1={g.E[1]}
          x2={g.E[0]}
          y2={ground + 22}
          stroke={MINT}
          strokeDasharray="4 4"
        />
        <line
          x1={g.E[0]}
          y1={ground + 18}
          x2={g.paw[0]}
          y2={ground + 18}
          stroke={ORANGE}
          strokeWidth={2}
          markerStart="url(#sim-m-o)"
          markerEnd="url(#sim-m-o)"
        />
        <text
          className="sim-label"
          x={(g.E[0] + g.paw[0]) / 2}
          y={ground + 34}
          textAnchor="middle"
          fill={ORANGE}
        >
          d₂
        </text>
        <line
          x1={g.paw[0] - 4}
          y1={Math.min(370, ground + 64)}
          x2={g.paw[0] - 4}
          y2={ground + 4}
          stroke={ORANGE}
          strokeWidth={4}
          markerEnd="url(#sim-m-o)"
        />
        <circle cx={g.E[0]} cy={g.E[1]} r={5} fill={MINT} stroke="#fff" />
        <Callout
          at={[110, 40]}
          to={add(g.S, [30, -40])}
          text={e('scapula', 'lopatka')}
        />
        <Callout
          at={[332, 70]}
          to={add(g.T, mul(sub(g.ole, g.T), 0.4))}
          text="m. triceps brachii"
        />
        <Callout at={[332, 200]} to={g.ole} text="olecranon" />
        <Callout
          at={[150, 130]}
          to={add(g.S, mul(sub(g.E, g.S), 0.5))}
          text="humerus"
        />
        <Callout
          at={[150, 250]}
          to={add(g.E, mul(sub(g.carpus, g.E), 0.5))}
          text={e('radius, ulna', 'radius, ulna')}
        />
        <text className="sim-tick" x={24} y={366}>
          {e('cranial ←', 'kraniálně ←')}
        </text>

        <Panel
          box={{ x: 450, y: 6, w: 180, h: 162 }}
          title={e('Balance of moments', 'Rovnováha momentů')}
        />
        <text className="sim-small" x={462} y={48}>
          F × d₁ = {e('load', 'zátěž')} × d₂
        </text>
        <text className="sim-label" x={462} y={76} fill={RED}>
          d₁ {Math.round(g.muscleArm)} mm
        </text>
        <text className="sim-label" x={548} y={76} fill={ORANGE}>
          d₂ {Math.round(g.loadArm)} mm
        </text>
        <text className="sim-value" x={462} y={116}>
          F ≈ {g.ratio.toFixed(1)} ×
        </text>
        <text className="sim-small" x={462} y={136}>
          {e('the load on the paw', 'zátěž tlapky')}
        </text>
        <rect
          x={462}
          y={148}
          width={154}
          height={8}
          rx={4}
          fill="#8fa1b0"
          opacity={0.25}
        />
        <rect
          x={462}
          y={148}
          width={154 * clamp(g.ratio / 6)}
          height={8}
          rx={4}
          fill={RED}
        />
        <Chart
          box={{ x: 450, y: 176, w: 180, h: 198 }}
          title={e('Force vs elbow angle', 'Síla podle úhlu lokte')}
          range={[0, 6]}
          span={[85, 145]}
          ticks={[0, 2, 4, 6]}
          series={[{ f: (x) => leverAt(x).ratio, color: RED }]}
          cursor={angle}
        />
      </Figure>
      <p className="sim-caption">
        {e(
          'Angle range 85°-145°: the paw stays cranial to the elbow, so the load flexes the elbow and the extensors hold it.',
          'Rozsah 85°-145°: tlapka zůstává kraniálně od lokte, zátěž loket ohýbá a extenzory jej drží.',
        )}
      </p>
    </>
  );
}

// ---------------------------------------------------------------- stifle
function StifleSim({ t, e }: { t: number; e: E }) {
  const [slope, setSlope] = useState(24);
  const [intact, setIntact] = useState(true);
  const load = Math.max(0, Math.sin((2 * Math.PI * t) / 1.6)); // stance loading
  const a = deg(slope),
    shear = Math.sin(a) * load;
  const shift = -(intact ? 3 : 34) * shear; // cranial is left
  const C: P = [196, 150]; // femoral condyle centre
  const contact: P = [C[0], C[1] + 42];
  const dirP: P = [Math.cos(a), Math.sin(a)],
    nrm: P = [-Math.sin(a), Math.cos(a)];
  const px = (d: number): P => add(add(contact, [shift, 0]), mul(dirP, d));
  const p1 = px(-58),
    p2 = px(62),
    cx = contact[0] + shift;
  const tibia: P[] = [
    p1,
    px(0),
    p2,
    [p2[0] + 4, p2[1] + 30],
    [cx + 26, 300],
    [cx + 20, 366],
    [cx - 16, 366],
    [cx - 22, 300],
    [p1[0] - 6, p1[1] + 40],
    [p1[0] - 12, p1[1] + 14],
  ];
  const femur: P[] = [
    [C[0] - 40, C[1] - 4],
    [C[0] - 22, 40],
    [C[0] - 10, 30],
    [C[0] + 34, 30],
    [C[0] + 36, 46],
    [C[0] + 44, C[1] - 8],
  ];
  const patella: P = [C[0] - 58, C[1] - 32];
  const tuber: P = [p1[0] - 12, p1[1] + 30];
  const lig: [P, P] = [[C[0] + 14, C[1] + 6], add(px(-18), [0, 2])];
  const F = 100 * load;
  const sh: P = [
    cx - F * Math.sin(a) * Math.cos(a),
    contact[1] - F * Math.sin(a) * Math.sin(a),
  ];
  return (
    <>
      <label className="sim-slider">
        {e('Plateau slope', 'Sklon plató')}: <strong>{slope}°</strong>
        <input
          type="range"
          min={0}
          max={40}
          value={slope}
          onChange={(ev) => setSlope(Number(ev.target.value))}
        />
      </label>
      <div
        className="sim-options"
        role="group"
        aria-label={e('Ligament', 'Vaz')}
      >
        <button aria-pressed={intact} onClick={() => setIntact(true)}>
          {e('Ligament intact', 'Vaz funkční')}
        </button>
        <button aria-pressed={!intact} onClick={() => setIntact(false)}>
          {e('Ligament not acting', 'Vaz nepůsobí')}
        </button>
      </div>
      <Figure
        h={380}
        label={e(
          'Stifle model: compressive force on a sloped tibial plateau split into normal and shear parts, with the cranial cruciate ligament',
          'Model kolene: tlaková síla na skloněném tibiálním plató rozložená na kolmou a smykovou složku, s kraniálním zkříženým vazem',
        )}
      >
        <Panel
          box={{ x: 10, y: 6, w: 430, h: 368 }}
          title={e('Left stifle · lateral', 'Levé koleno · zboku')}
        />
        <line
          x1={cx + 30}
          y1={p2[1] + 34}
          x2={cx + 34}
          y2={366}
          stroke={BONE_EDGE}
          strokeWidth={9}
          strokeLinecap="round"
        />
        <line
          x1={cx + 30}
          y1={p2[1] + 34}
          x2={cx + 34}
          y2={366}
          stroke={BONE}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <Bones shapes={[<path key="t" d={smooth(tibia)} />]} />
        <path
          d={`M${f(p1)} L${f(px(-20))} L${f(add(p1, mul(nrm, -9)))} Z`}
          fill={CART}
          stroke="#5f8fa3"
        />
        <path
          d={`M${f(p2)} L${f(px(26))} L${f(add(p2, mul(nrm, -9)))} Z`}
          fill={CART}
          stroke="#5f8fa3"
        />
        <Bones
          shapes={[
            <path key="f" d={smooth(femur)} />,
            <circle key="c" cx={C[0]} cy={C[1]} r={42} />,
          ]}
        />
        <line
          x1={patella[0]}
          y1={patella[1]}
          x2={C[0] - 40}
          y2={20}
          stroke={TENDON}
          strokeWidth={9}
          strokeLinecap="round"
        />
        <line
          x1={patella[0]}
          y1={patella[1]}
          x2={tuber[0]}
          y2={tuber[1]}
          stroke={TENDON}
          strokeWidth={7}
          strokeLinecap="round"
        />
        <ellipse
          cx={patella[0]}
          cy={patella[1]}
          rx={10}
          ry={17}
          transform={`rotate(20 ${patella[0]} ${patella[1]})`}
          fill="url(#sim-g-bone)"
          stroke={BONE_EDGE}
          strokeWidth={2}
        />
        <line
          x1={C[0] - 12}
          y1={C[1] + 14}
          x2={px(40)[0]}
          y2={px(40)[1] + 2}
          stroke={TENDON}
          strokeOpacity={0.5}
          strokeWidth={5}
          strokeLinecap="round"
        />
        {intact ? (
          <g>
            <line
              x1={lig[0][0]}
              y1={lig[0][1]}
              x2={lig[1][0]}
              y2={lig[1][1]}
              stroke={RED}
              strokeWidth={7 + 2 * shear}
              strokeLinecap="round"
              opacity={0.55 + 0.45 * shear}
              filter={shear > 0.2 ? 'url(#sim-f-glow)' : undefined}
            />
            <line
              x1={lig[0][0]}
              y1={lig[0][1] - 2}
              x2={lig[1][0]}
              y2={lig[1][1] - 2}
              stroke="#fff"
              strokeOpacity={0.4}
              strokeWidth={1}
            />
          </g>
        ) : (
          <g stroke={RED} strokeWidth={6} strokeLinecap="round" opacity={0.7}>
            <line
              x1={lig[0][0]}
              y1={lig[0][1]}
              x2={lig[0][0] - 10}
              y2={lig[0][1] + 12}
            />
            <line
              x1={lig[1][0]}
              y1={lig[1][1]}
              x2={lig[1][0] + 8}
              y2={lig[1][1] - 10}
            />
          </g>
        )}
        {load > 0.05 && (
          <g>
            <line
              x1={cx}
              y1={contact[1] - F}
              x2={cx}
              y2={contact[1]}
              stroke={ORANGE}
              strokeWidth={4}
              markerEnd="url(#sim-m-o)"
            />
            <line
              x1={cx}
              y1={contact[1]}
              x2={sh[0]}
              y2={sh[1]}
              stroke={BLUE}
              strokeWidth={4}
              markerEnd="url(#sim-m-b)"
            />
            <line
              x1={sh[0]}
              y1={sh[1]}
              x2={cx}
              y2={contact[1] - F}
              stroke="#8fa1b0"
              strokeDasharray="3 3"
            />
          </g>
        )}
        <line
          x1={p1[0] - 30}
          y1={p1[1]}
          x2={p2[0] + 20}
          y2={p1[1]}
          stroke="#8fa1b0"
          strokeDasharray="4 4"
        />
        <path
          d={`M${p1[0] + 60},${p1[1]} A60,60 0 0 1 ${p1[0] + 60 * Math.cos(a)},${p1[1] + 60 * Math.sin(a)}`}
          fill="none"
          stroke={MINT}
          strokeWidth={2}
        />
        <text className="sim-label" x={p1[0] + 66} y={p1[1] + 18} fill={MINT}>
          α
        </text>
        <Callout at={[332, 60]} to={[C[0] + 24, 60]} text="femur" />
        <Callout at={[40, 80]} to={patella} text="patella" />
        <Callout
          at={[24, 240]}
          to={add(tuber, [-6, 14])}
          anchor="start"
          text={e('patellar ligament', 'lig. patellae')}
        />
        <Callout at={[332, 330]} to={[cx + 14, 330]} text="tibia" />
        <Callout
          at={[332, 250]}
          to={add(p2, [-6, 4])}
          text={e('meniscus', 'meniskus')}
        />
        <Callout
          at={[332, 140]}
          to={add(lig[0], mul(sub(lig[1], lig[0]), 0.4))}
          text={e('cranial cruciate lig.', 'kraniální zkřížený vaz')}
        />
        <text className="sim-tick" x={24} y={366}>
          {e('cranial ←', 'kraniálně ←')}
        </text>

        <Panel
          box={{ x: 450, y: 6, w: 180, h: 162 }}
          title={e('Forces in the model', 'Síly v modelu')}
        />
        <text className="sim-label" x={462} y={50} fill={ORANGE}>
          {e('Load', 'Zatížení')} {Math.round(load * 100)} %
        </text>
        <text className="sim-label" x={462} y={74} fill={BLUE}>
          {e('Shear', 'Smyk')} = sin α × {e('load', 'zátěž')}
        </text>
        <text className="sim-value" x={462} y={104}>
          {Math.sin(a).toFixed(2)} ×
        </text>
        <text className="sim-small" x={462} y={130} fill={RED}>
          {intact
            ? e('Ligament holds the tibia', 'Vaz drží tibii')
            : e('No ligament restraint', 'Bez omezení vazem')}
        </text>
        <text className="sim-small" x={462} y={152}>
          {e('Cranial tibial shift', 'Kraniální posun tibie')}:{' '}
          {intact
            ? e('minimal', 'minimální')
            : `${Math.round(-shift)} ${e('units', 'jedn.')}`}
        </text>
        <Chart
          box={{ x: 450, y: 176, w: 180, h: 198 }}
          title={e('Shear vs slope', 'Smyk podle sklonu')}
          range={[0, 0.7]}
          span={[0, 40]}
          ticks={[0, 0.2, 0.4, 0.6]}
          series={[{ f: (s) => Math.sin(deg(s)), color: BLUE }]}
          cursor={slope}
        />
      </Figure>
    </>
  );
}

// ---------------------------------------------------------------- page
export default function Simulations({
  language,
  initial = 'gait',
}: {
  language: Language;
  initial?: SimId;
}) {
  const cs = language === 'cs';
  const e: E = (en, c) => (cs ? c : en);
  const [active, setActive] = useState<SimId>(initial);
  // Start paused for users who ask for reduced motion.
  const [playing, setPlaying] = useState(
    () =>
      typeof window === 'undefined' ||
      !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );
  const [speed, setSpeed] = useState(1);
  const t = useClock(playing, speed);
  const topic = simTopics.find((x) => x.id === active)!;
  const props = { t, e, cs };
  return (
    <section
      className="practical-page sim-page"
      aria-label={e('Simulations', 'Simulace')}
    >
      <Defs />
      <span className="eyebrow mint">
        {e(
          'ANIMATED MODELS · EXPLANATIONS · RECALL',
          'ANIMOVANÉ MODELY · VÝKLAD · OPAKOVÁNÍ',
        )}
      </span>
      <h1>{e('Simulations', 'Simulace')}</h1>
      <p className="muted">
        {e(
          'Schematic models of physiology and biomechanics for veterinary and physiotherapy students. They show timing and direction, not measured values, reference ranges or treatment guidance.',
          'Schematické modely fyziologie a biomechaniky pro studenty veterinární medicíny a fyzioterapie. Ukazují časování a směr, nikoli naměřené hodnoty, referenční rozmezí ani léčebné postupy.',
        )}
      </p>
      <nav className="further-menu" aria-label={e('Simulations', 'Simulace')}>
        {simTopics.map((x, i) => (
          <button
            key={x.id}
            aria-current={active === x.id ? 'page' : undefined}
            onClick={() => setActive(x.id)}
          >
            <span>{String(i + 1).padStart(2, '0')}</span>
            {local(x.title, language)}
          </button>
        ))}
      </nav>
      <article key={active}>
        <h2>{local(topic.title, language)}</h2>
        <p className="further-lead">{local(topic.intro, language)}</p>
        <div className="sim-stage">
          <div className="sim-transport">
            <button
              className="sim-play"
              onClick={() => setPlaying((p) => !p)}
              aria-label={
                playing ? e('Pause', 'Pozastavit') : e('Play', 'Přehrát')
              }
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
              {playing ? e('Pause', 'Pozastavit') : e('Play', 'Přehrát')}
            </button>
            <div
              className="sim-speed"
              role="group"
              aria-label={e('Speed', 'Rychlost')}
            >
              {[0.25, 0.5, 1, 1.5].map((s) => (
                <button
                  key={s}
                  aria-pressed={speed === s}
                  onClick={() => setSpeed(s)}
                >
                  {s}×
                </button>
              ))}
            </div>
          </div>
          {active === 'gait' && <GaitSim {...props} />}
          {active === 'heart' && <HeartSim {...props} />}
          {active === 'breath' && <BreathSim {...props} />}
          {active === 'reflex' && <ReflexSim {...props} />}
          {active === 'lever' && (
            <LeverSim
              {...props}
              playing={playing}
              onManual={() => setPlaying(false)}
            />
          )}
          {active === 'stifle' && <StifleSim {...props} />}
        </div>
        {topic.sections.map((section, i) => (
          <section className="theory-unit" key={i}>
            <h3>{local(section.title, language)}</h3>
            <p>{local(section.text, language)}</p>
          </section>
        ))}
        <section className="exam-recall">
          <h3>{e('Answer before revealing', 'Odpovězte před odhalením')}</h3>
          {topic.quiz.map((q, i) => (
            <details key={i}>
              <summary>{local(q.question, language)}</summary>
              <p>{local(q.answer, language)}</p>
            </details>
          ))}
        </section>
        <aside className="theory-example">
          <h3>{e('Further reading', 'Další studium')}</h3>
          <ul>
            {topic.reading.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </aside>
        <p className="scope-note">
          {e(
            'Original schematic models; not independently peer reviewed. Clinical skills are learned under veterinary supervision.',
            'Vlastní schematické modely; neprošly nezávislou odbornou recenzí. Klinické dovednosti se učí pod vedením veterinárního lékaře.',
          )}
        </p>
      </article>
    </section>
  );
}
