'use client';
// Animated, interactive teaching models: footfall diagrams, the cardiac cycle,
// breathing, spinal reflex arcs, joint levers and the stifle. Drawn as SVG
// from simple formulas each frame; they show timing and direction, not
// measured values.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import type { Language } from './i18n';
import { local } from './exam-data';
import { simTopics, type SimId } from './sim-data';
import { gaitPeriod, inStance, limbs, type GaitKind } from './gait';

type E = (en: string, cs: string) => string;
const BLUE = '#4f9be0',
  ORANGE = '#e8894a',
  RED = '#e0605a',
  MINT = 'var(--mint, #6bdfcb)',
  LINE = 'var(--muted, #8fa1b0)';
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(u));
const bump = (x: number, c: number, w: number) =>
  Math.exp(-(((x - c) / w) ** 2));
const deg = (d: number) => (d * Math.PI) / 180;
type P = [number, number];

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

// Polyline through f(x) for x in [x0, x1], mapped into a box.
function curve(
  f: (x: number) => number,
  [x0, x1]: P,
  [lo, hi]: P,
  box: { x: number; y: number; w: number; h: number },
  n = 240,
) {
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    const y = box.y + box.h - ((f(x) - lo) / (hi - lo)) * box.h;
    pts.push(`${(box.x + (box.w * i) / n).toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function Figure({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg
      className="sim-figure"
      viewBox="0 0 640 360"
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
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
const limbNames: Record<(typeof limbs)[number], [string, string]> = {
  LF: ['Left fore', 'Levá hrudní'],
  RF: ['Right fore', 'Pravá hrudní'],
  LH: ['Left hind', 'Levá pánevní'],
  RH: ['Right hind', 'Pravá pánevní'],
};
function GaitSim({ t, e, cs }: { t: number; e: E; cs: boolean }) {
  const [gait, setGait] = useState<GaitKind>('walk');
  const u = (t / gaitPeriod[gait]) % 1;
  const down = limbs.filter((l) => inStance(gait, u, l));
  const paws: Record<(typeof limbs)[number], P> = {
    LF: [520, 250],
    RF: [520, 320],
    LH: [380, 250],
    RH: [380, 320],
  };
  const poly = (['LF', 'RF', 'RH', 'LH'] as const)
    .filter((l) => down.includes(l))
    .map((l) => paws[l].join(','))
    .join(' ');
  const box = { x: 130, w: 480, y: 30 };
  return (
    <>
      <div className="sim-options" role="group" aria-label={e('Gait', 'Chod')}>
        {(Object.keys(gaitNames) as GaitKind[]).map((g) => (
          <button key={g} aria-pressed={gait === g} onClick={() => setGait(g)}>
            {gaitNames[g][cs ? 1 : 0]}
          </button>
        ))}
      </div>
      <Figure
        label={e(
          'Footfall diagram over two strides and a top view of the feet on the ground',
          'Diagram došlapů za dva kroky a pohled shora na tlapky na zemi',
        )}
      >
        {limbs.map((l, row) => {
          const y = box.y + row * 34;
          const bars: ReactNode[] = [];
          let start = -1;
          for (let i = 0; i <= 400; i++) {
            const on = i < 400 && inStance(gait, (i / 200) % 1, l);
            if (on && start < 0) start = i;
            if (!on && start >= 0) {
              bars.push(
                <rect
                  key={i}
                  x={box.x + (start / 400) * box.w}
                  y={y}
                  width={((i - start) / 400) * box.w}
                  height={22}
                  rx={3}
                  fill={l.endsWith('F') ? BLUE : ORANGE}
                />,
              );
              start = -1;
            }
          }
          return (
            <g key={l}>
              <text x={10} y={y + 16} className="sim-label">
                {limbNames[l][cs ? 1 : 0]}
              </text>
              <rect
                x={box.x}
                y={y}
                width={box.w}
                height={22}
                fill="none"
                stroke={LINE}
                strokeOpacity={0.35}
              />
              {bars}
            </g>
          );
        })}
        {[u, u + 1].map((x, i) => (
          <line
            key={i}
            x1={box.x + (x / 2) * box.w}
            x2={box.x + (x / 2) * box.w}
            y1={22}
            y2={172}
            stroke={MINT}
            strokeWidth={2}
          />
        ))}
        <text x={box.x} y={190} className="sim-small">
          {e(
            'Bars: foot on the ground (stance). Two strides shown.',
            'Pruhy: tlapka na zemi (opěrná fáze). Zobrazeny dva kroky.',
          )}
        </text>
        <rect
          x={360}
          y={262}
          width={180}
          height={46}
          rx={23}
          fill={LINE}
          fillOpacity={0.15}
        />
        <text x={548} y={290} className="sim-small">
          {e('cranial →', 'kraniálně →')}
        </text>
        {down.length >= 2 && (
          <polygon
            points={poly}
            fill={MINT}
            fillOpacity={0.2}
            stroke={MINT}
            strokeDasharray="5 4"
          />
        )}
        {limbs.map((l) => (
          <circle
            key={l}
            cx={paws[l][0]}
            cy={paws[l][1]}
            r={13}
            fill={down.includes(l) ? (l.endsWith('F') ? BLUE : ORANGE) : 'none'}
            stroke={l.endsWith('F') ? BLUE : ORANGE}
            strokeWidth={2}
          />
        ))}
        <text x={20} y={260} className="sim-value">
          {e('Feet on the ground', 'Končetin na zemi')}: {down.length}
        </text>
        <text x={20} y={290} className="sim-small">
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
                  'Two-foot support: stable only in motion',
                  'Opora na dvou: stabilní jen v pohybu',
                )}
        </text>
        <text x={20} y={318} className="sim-small">
          {e('Stride phase', 'Fáze kroku')}: {Math.round(u * 100)} %
        </text>
      </Figure>
    </>
  );
}

// ---------------------------------------------------------------- heart
// Left heart pressures (mmHg, schematic), ECG (mV-like) and sound timing for
// a cycle of length T starting at the R wave.
function cardiac(hr: number) {
  const T = 60 / hr,
    ivc = 0.04,
    ts = 0.18 + 0.12 * T, // end of ejection
    ivr = 0.06;
  const lvEject = (u: number) =>
    80 + (42 * Math.sin(0.8 * Math.PI * u)) / Math.sin(0.4 * Math.PI) - 2;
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
      1 * bump(r, 0, 0.007) -
      0.25 * bump(r, 0.018, 0.006) +
      0.3 * bump(x, ts - 0.05, 0.03)
    );
  };
  const phase = (x: number): [string, string] =>
    x < ivc
      ? ['Isovolumetric contraction', 'Izovolumická kontrakce']
      : x < ts
        ? ['Ejection', 'Ejekce']
        : x < ts + ivr
          ? ['Isovolumetric relaxation', 'Izovolumická relaxace']
          : x > T - 0.1
            ? ['Atrial contraction', 'Stah síní']
            : ['Ventricular filling', 'Plnění komory'];
  return { T, ivc, ts, ivr, lv, ao, la, ecg, phase };
}
function HeartSim({ t, e, cs }: { t: number; e: E; cs: boolean }) {
  const [hr, setHr] = useState(90);
  const c = cardiac(hr);
  const span = 2; // seconds across the chart
  const now = t % span,
    x = now % c.T;
  const box = { x: 70, w: 400 };
  const at = (f: (x: number) => number) => (s: number) => f(s % c.T);
  const cursor = box.x + (now / span) * box.w;
  const mitralOpen = x > c.ts + c.ivr,
    aorticOpen = x > c.ivc && x < c.ts;
  const sound = x < 0.05 ? 'S1' : x > c.ts && x < c.ts + 0.04 ? 'S2' : '';
  const ph = c.phase(x);
  return (
    <>
      <label className="sim-slider">
        {e('Heart rate', 'Tepová frekvence')}: {hr} / min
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
        label={e(
          'Wiggers diagram: ECG, left atrial, left ventricular and aortic pressure, heart sounds, and valve state',
          'Wiggersův diagram: EKG, tlak v levé síni, levé komoře a aortě, ozvy a stav chlopní',
        )}
      >
        <text x={10} y={40} className="sim-label">
          EKG
        </text>
        <polyline
          points={curve(at(c.ecg), [0, span], [-0.3, 1.1], {
            ...box,
            y: 15,
            h: 55,
          })}
          fill="none"
          stroke={MINT}
          strokeWidth={1.8}
        />
        <text x={10} y={170} className="sim-label">
          mmHg
        </text>
        {[0, 40, 80, 120].map((v) => (
          <text key={v} x={44} y={250 - v * 1.25 + 4} className="sim-small">
            {v}
          </text>
        ))}
        <polyline
          points={curve(at(c.ao), [0, span], [0, 128], {
            ...box,
            y: 90,
            h: 160,
          })}
          fill="none"
          stroke={RED}
          strokeWidth={2}
        />
        <polyline
          points={curve(at(c.lv), [0, span], [0, 128], {
            ...box,
            y: 90,
            h: 160,
          })}
          fill="none"
          stroke={BLUE}
          strokeWidth={2}
        />
        <polyline
          points={curve(at(c.la), [0, span], [0, 128], {
            ...box,
            y: 90,
            h: 160,
          })}
          fill="none"
          stroke={ORANGE}
          strokeWidth={2}
        />
        <text x={box.x + 6} y={84} fill={RED} className="sim-small">
          {e('aorta', 'aorta')}
        </text>
        <text x={box.x + 60} y={84} fill={BLUE} className="sim-small">
          {e('left ventricle', 'levá komora')}
        </text>
        <text x={box.x + 170} y={84} fill={ORANGE} className="sim-small">
          {e('left atrium', 'levá síň')}
        </text>
        <text x={10} y={290} className="sim-label">
          {e('Sounds', 'Ozvy')}
        </text>
        {Array.from({ length: Math.ceil(span / c.T) + 1 }, (_, k) =>
          [k * c.T + 0.015, k * c.T + c.ts + 0.01].map((s, j) =>
            s < span ? (
              <g key={`${k}${j}`}>
                <rect
                  x={box.x + (s / span) * box.w - 4}
                  y={268}
                  width={8}
                  height={j ? 22 : 30}
                  fill={LINE}
                />
                <text
                  x={box.x + (s / span) * box.w - 8}
                  y={312}
                  className="sim-small"
                >
                  {j ? 'S2' : 'S1'}
                </text>
              </g>
            ) : null,
          ),
        )}
        <line
          x1={cursor}
          x2={cursor}
          y1={10}
          y2={300}
          stroke={MINT}
          strokeWidth={2}
        />
        {/* Schematic left heart with its two valves. */}
        <g transform="translate(500 40)">
          <rect
            x={20}
            y={0}
            width={90}
            height={60}
            rx={18}
            fill={ORANGE}
            fillOpacity={x > c.T - 0.1 ? 0.55 : 0.25}
            stroke={ORANGE}
          />
          <text x={36} y={34} className="sim-small">
            {e('L atrium', 'L síň')}
          </text>
          <rect
            x={10}
            y={84}
            width={110}
            height={
              130 -
              28 *
                ease(
                  aorticOpen
                    ? (x - c.ivc) / (c.ts - c.ivc)
                    : x < c.ivc
                      ? 0
                      : mitralOpen
                        ? 1 - (x - c.ts - c.ivr) / (c.T - c.ts - c.ivr)
                        : 1,
                )
            }
            rx={24}
            fill={BLUE}
            fillOpacity={0.3}
            stroke={BLUE}
          />
          <text x={22} y={150} className="sim-small">
            {e('L ventricle', 'L komora')}
          </text>
          <line
            x1={35}
            y1={72}
            x2={mitralOpen ? 45 : 65}
            y2={mitralOpen ? 96 : 72}
            stroke={MINT}
            strokeWidth={4}
          />
          <line
            x1={95}
            y1={72}
            x2={mitralOpen ? 85 : 65}
            y2={mitralOpen ? 96 : 72}
            stroke={MINT}
            strokeWidth={4}
          />
          <text x={-6} y={76} className="sim-small">
            M
          </text>
          <line
            x1={112}
            y1={92}
            x2={aorticOpen ? 124 : 128}
            y2={aorticOpen ? 70 : 100}
            stroke={RED}
            strokeWidth={4}
          />
          <text x={116} y={120} className="sim-small">
            Ao
          </text>
        </g>
        <text x={496} y={290} className="sim-value">
          {sound || ' '}
        </text>
        <text x={496} y={312} className="sim-small">
          {ph[cs ? 1 : 0]}
        </text>
        <text x={496} y={334} className="sim-small">
          {e('Mitral', 'Mitrální')}:{' '}
          {mitralOpen ? e('open', 'otevřená') : e('closed', 'zavřená')}
        </text>
        <text x={496} y={352} className="sim-small">
          {e('Aortic', 'Aortální')}:{' '}
          {aorticOpen ? e('open', 'otevřená') : e('closed', 'zavřená')}
        </text>
        <text x={box.x} y={340} className="sim-small">
          {e('Systole', 'Systola')} {Math.round(c.ts * 1000)} ms ·{' '}
          {e('diastole', 'diastola')} {Math.round((c.T - c.ts) * 1000)} ms
        </text>
      </Figure>
      <ValveAreas e={e} />
    </>
  );
}
// Lateral thorax of the dog with the valve areas over their intercostal spaces.
function ValveAreas({ e }: { e: E }) {
  const rib = (i: number, x: number) => (
    <path
      key={i}
      d={`M${x},40 Q${x - 18},110 ${x - 6},170`}
      fill="none"
      stroke={LINE}
      strokeOpacity={0.6}
      strokeWidth={3}
    />
  );
  const side = (
    title: string,
    dx: number,
    dots: { x: number; y: number; label: string; color: string }[],
    mirror = false,
  ) => (
    <g
      transform={`translate(${dx} 0)${mirror ? ' translate(300 0) scale(-1 1)' : ''}`}
    >
      {[0, 1, 2, 3, 4].map((i) => rib(i, 40 + i * 50))}
      <line
        x1={0}
        y1={150}
        x2={280}
        y2={150}
        stroke={LINE}
        strokeDasharray="4 4"
        strokeOpacity={0.5}
      />
      {dots.map((d) => (
        <g key={d.label}>
          <circle cx={d.x} cy={d.y} r={11} fill={d.color} fillOpacity={0.85} />
          <text
            x={d.x}
            y={d.y + 4}
            textAnchor="middle"
            className="sim-dot"
            transform={
              mirror ? `translate(${2 * d.x} 0) scale(-1 1)` : undefined
            }
          >
            {d.label}
          </text>
        </g>
      ))}
      <text
        x={10}
        y={200}
        className="sim-label"
        transform={mirror ? 'translate(300 0) scale(-1 1)' : undefined}
      >
        {title}
      </text>
    </g>
  );
  // Rib k sits at 40 + (k - 3) * 50; a space lies between two ribs.
  const ics = (n: number) => 40 + (n - 3) * 50 + 15;
  return (
    <svg
      className="sim-figure sim-areas"
      viewBox="0 0 640 220"
      role="img"
      aria-label={e(
        'Valve areas: left side P 3rd, A 4th, M 5th intercostal space; right side T 3rd to 5th',
        'Místa poslechu: vlevo P 3., A 4., M 5. mezižebří; vpravo T 3.-5. mezižebří',
      )}
    >
      {side(
        e(
          'Left side: ribs 3-7, cranial ←',
          'Levá strana: žebra 3-7, kraniálně ←',
        ),
        10,
        [
          { x: ics(3), y: 140, label: 'P', color: BLUE },
          { x: ics(4), y: 85, label: 'A', color: RED },
          { x: ics(5), y: 145, label: 'M', color: ORANGE },
        ],
      )}
      {side(
        e('Right side: cranial →', 'Pravá strana: kraniálně →'),
        330,
        [{ x: ics(4), y: 140, label: 'T', color: MINT }],
        true,
      )}
      <text x={20} y={16} className="sim-small">
        {e(
          'Dashed line: costochondral junctions. Schematic positions.',
          'Čárkovaně: kostochondrální spojení. Schematické polohy.',
        )}
      </text>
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
    box = { x: 330, w: 290 };
  const cursor = box.x + (now / span) * box.w;
  const at = (f: (s: number) => number) => (s: number) => f(s + t - now);
  const fmax = pant ? 4.5 : 2.2;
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
          {e('Panting', 'Panting')}
        </button>
      </div>
      <Figure
        label={e(
          'Thorax with moving ribs and diaphragm, with volume, airflow and pleural pressure traces',
          'Hrudník s pohybem žeber a bránice a křivky objemu, průtoku a pleurálního tlaku',
        )}
      >
        {/* Lateral thorax: spine above, ribs swinging cranially, diaphragm
            dome moving caudally on inspiration. Cranial is left. */}
        <line
          x1={30}
          y1={60}
          x2={290}
          y2={60}
          stroke={LINE}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <ellipse
          cx={150}
          cy={170}
          rx={95 + 10 * v}
          ry={70 + 10 * v}
          fill={BLUE}
          fillOpacity={0.18}
          stroke={BLUE}
        />
        <text x={110} y={175} className="sim-small">
          {e('lungs', 'plíce')}
        </text>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = 40 + i * 28,
            a = deg(18 - 8 * v);
          return (
            <line
              key={i}
              x1={x}
              y1={62}
              x2={x + Math.sin(a) * 170}
              y2={62 + Math.cos(a) * 170}
              stroke={LINE}
              strokeWidth={3}
              strokeOpacity={0.7}
            />
          );
        })}
        <path
          d={`M${260 + 18 * v},70 Q${180 + 55 * v},170 ${250 + 18 * v},280`}
          fill="none"
          stroke={ORANGE}
          strokeWidth={5}
        />
        <text x={255 + 18 * v} y={300} className="sim-small" fill={ORANGE}>
          {e('diaphragm', 'bránice')}
        </text>
        <text x={30} y={330} className="sim-value">
          {flow(t) > 0.02
            ? e('Inspiration', 'Nádech')
            : flow(t) < -0.02
              ? e('Expiration', 'Výdech')
              : e('Pause', 'Pauza')}
        </text>
        <text x={30} y={352} className="sim-small">
          {e('Cranial ←', 'Kraniálně ←')} · {Math.round(60 / period)}{' '}
          {e('breaths/min (model)', 'dechů/min (model)')}
        </text>
        {[
          {
            y: 20,
            label: e('Volume', 'Objem'),
            f: vol,
            r: [-0.05, 1.05] as P,
            color: BLUE,
          },
          {
            y: 130,
            label: e('Airflow', 'Průtok'),
            f: flow,
            r: [-fmax, fmax] as P,
            color: MINT,
          },
          {
            y: 240,
            label: e('Pleural pressure', 'Pleurální tlak'),
            f: pleural,
            r: [-12, 0] as P,
            color: ORANGE,
          },
        ].map((tr) => (
          <g key={tr.label}>
            <text x={box.x} y={tr.y + 8} className="sim-label">
              {tr.label}
            </text>
            <polyline
              points={curve(at(tr.f), [0, span], tr.r, {
                ...box,
                y: tr.y + 14,
                h: 80,
              })}
              fill="none"
              stroke={tr.color}
              strokeWidth={2}
            />
          </g>
        ))}
        <line
          x1={box.x}
          x2={box.x + box.w}
          y1={254}
          y2={254}
          stroke={LINE}
          strokeDasharray="4 4"
        />
        <text x={box.x + box.w - 120} y={268} className="sim-small">
          {e('atmospheric (0)', 'atmosférický (0)')}
        </text>
        {pant && (
          <>
            <line
              x1={box.x}
              x2={box.x + box.w}
              y1={34 + 80 - 0.3 * 76}
              y2={34 + 80 - 0.3 * 76}
              stroke={RED}
              strokeDasharray="3 3"
            />
            <text
              x={box.x + box.w - 120}
              y={34 + 80 - 0.3 * 76 - 4}
              className="sim-small"
              fill={RED}
            >
              {e('≈ dead space', '≈ mrtvý prostor')}
            </text>
          </>
        )}
        <line
          x1={cursor}
          x2={cursor}
          y1={20}
          y2={340}
          stroke={MINT}
          strokeWidth={2}
        />
      </Figure>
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
// Point at fraction f along a polyline.
function along(pts: P[], f: number): P {
  const lens = pts
    .slice(1)
    .map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let d = clamp(f) * lens.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i]) {
      const k = lens[i] ? d / lens[i] : 0;
      return [
        pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k,
        pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k,
      ];
    }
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
    sx = (i: number) => 20 + i * 19.4 + 9;
  const [a, b] = r.segs.map(seg);
  const mid = (sx(a) + sx(b)) / 2;
  // Afferent: receptor -> dorsal root ganglion -> dorsal horn (cross-section);
  // synapse; efferent: ventral horn -> ventral root -> muscle.
  const aff: P[] = [
    [90, 300],
    [90, 200],
    [250, 160],
    [300, 180],
  ];
  const eff: P[] = [
    [320, 222],
    [360, 260],
    [540, 300],
  ];
  const syn = r.poly ? 0.2 : 0.08;
  const fa = 0.32,
    fe = 0.32;
  const dot: P | null =
    u < fa
      ? along(aff, u / fa)
      : u < fa + syn
        ? along(
            [[300, 180], ...(r.poly ? ([[285, 200]] as P[]) : []), [320, 222]],
            (u - fa) / syn,
          )
        : u < fa + syn + fe
          ? along(eff, (u - fa - syn) / fe)
          : null;
  const active = u > fa + syn + fe && u < fa + syn + fe + 0.2;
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
        {segments.map((s, i) => {
          const on = i >= a && i <= b,
            entry = r.entry === s;
          return (
            <g key={s}>
              <rect
                x={20 + i * 19.4}
                y={12}
                width={18}
                height={24}
                rx={3}
                fill={on ? MINT : entry ? BLUE : LINE}
                fillOpacity={on || entry ? 0.85 : 0.18}
              />
              {(on || entry || /^(C1|T1|L1|S1)$/.test(s)) && (
                <text
                  x={sx(i)}
                  y={52}
                  textAnchor="middle"
                  className="sim-small"
                >
                  {s}
                </text>
              )}
            </g>
          );
        })}
        {r.entry && (
          <path
            d={`M${sx(seg(r.entry))},40 Q${(sx(seg(r.entry)) + mid) / 2},70 ${mid},40`}
            fill="none"
            stroke={BLUE}
            strokeDasharray="4 3"
            strokeWidth={2}
          />
        )}
        <line
          x1={mid}
          y1={58}
          x2={300}
          y2={110}
          stroke={LINE}
          strokeDasharray="2 4"
        />
        {/* Cord cross-section: white matter, butterfly grey matter. */}
        <ellipse
          cx={310}
          cy={200}
          rx={62}
          ry={50}
          fill={LINE}
          fillOpacity={0.12}
          stroke={LINE}
        />
        <path
          d="M280,165 Q300,195 310,200 Q320,195 340,165 M310,200 Q285,215 275,240 M310,200 Q335,215 345,240"
          fill="none"
          stroke={LINE}
          strokeWidth={14}
          strokeOpacity={0.35}
          strokeLinecap="round"
        />
        <text x={340} y={150} className="sim-small">
          {e('dorsal', 'dorzálně')}
        </text>
        <text x={235} y={262} className="sim-small">
          {e('ventral', 'ventrálně')}
        </text>
        <polyline
          points={aff.map((p) => p.join(',')).join(' ')}
          fill="none"
          stroke={BLUE}
          strokeWidth={3}
        />
        <circle cx={200} cy={170} r={9} fill={BLUE} fillOpacity={0.5} />
        <text x={150} y={150} className="sim-small">
          {e('spinal ganglion', 'míšní ganglion')}
        </text>
        <polyline
          points={eff.map((p) => p.join(',')).join(' ')}
          fill="none"
          stroke={ORANGE}
          strokeWidth={3}
        />
        {r.poly && <circle cx={287} cy={202} r={5} fill={MINT} />}
        <rect
          x={40}
          y={300}
          width={110}
          height={34}
          rx={8}
          fill={BLUE}
          fillOpacity={0.25}
          stroke={BLUE}
        />
        <text x={50} y={322} className="sim-small">
          {e('Receptor', 'Receptor')}
        </text>
        <rect
          x={500}
          y={active ? 284 : 290}
          width={active ? 130 : 110}
          height={active ? 46 : 34}
          rx={10}
          fill={ORANGE}
          fillOpacity={active ? 0.7 : 0.25}
          stroke={ORANGE}
        />
        <text x={510} y={312} className="sim-small">
          {e('Muscle', 'Sval')}
        </text>
        {dot && (
          <circle
            cx={dot[0]}
            cy={dot[1]}
            r={8}
            fill={u < fa ? BLUE : u < fa + syn ? MINT : ORANGE}
          />
        )}
        <text x={400} y={100} className="sim-value">
          {r.segs.join('-')}
        </text>
        <text x={400} y={124} className="sim-small">
          {r.response[L]}
        </text>
        {active && (
          <text x={470} y={355} className="sim-value">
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
// the antebrachium turns about the elbow. Lengths in px stand for a medium
// dog (about 1 px = 1 mm).
function leverAt(angle: number) {
  const E: P = [330, 150],
    S: P = [270, 50];
  const hu = Math.atan2(S[1] - E[1], S[0] - E[0]);
  const f = hu - deg(angle); // turn from the humerus by the joint angle
  const dir: P = [Math.cos(f), Math.sin(f)];
  const paw: P = [E[0] + 170 * dir[0], E[1] + 170 * dir[1]];
  // Olecranon tuber: behind (caudal to) the elbow axis and a little proximal.
  const ole: P = [
    E[0] + 30 * dir[1] - 15 * dir[0],
    E[1] - 30 * dir[0] - 15 * dir[1],
  ];
  const T: P = [E[0] + 25, 40]; // long head, caudal border of the scapula
  const mx = ole[0] - T[0],
    my = ole[1] - T[1];
  const muscleArm =
    Math.abs(mx * (E[1] - T[1]) - my * (E[0] - T[0])) / Math.hypot(mx, my);
  const loadArm = Math.abs(paw[0] - E[0]);
  return { E, S, paw, ole, T, muscleArm, loadArm, ratio: loadArm / muscleArm };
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
  const ys = Array.from({ length: 31 }, (_, i) => leverAt(85 + 2 * i).ratio);
  const top = Math.max(...ys);
  const chart = { x: 440, y: 190, w: 180, h: 120 };
  return (
    <>
      <label className="sim-slider">
        {e('Elbow angle', 'Úhel lokte')}: {Math.round(angle)}°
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
        label={e(
          'Elbow lever: triceps on the olecranon against the ground reaction force on the paw',
          'Páka lokte: triceps na olecranonu proti reakční síle podložky na tlapce',
        )}
      >
        <line
          x1={g.S[0]}
          y1={g.S[1]}
          x2={g.E[0]}
          y2={g.E[1]}
          stroke={LINE}
          strokeWidth={14}
          strokeLinecap="round"
        />
        <line
          x1={g.ole[0]}
          y1={g.ole[1]}
          x2={g.paw[0]}
          y2={g.paw[1]}
          stroke={LINE}
          strokeWidth={11}
          strokeLinecap="round"
        />
        <line
          x1={g.T[0]}
          y1={g.T[1]}
          x2={g.ole[0]}
          y2={g.ole[1]}
          stroke={RED}
          strokeWidth={3 + Math.min(10, g.ratio * 0.8)}
          strokeLinecap="round"
          strokeOpacity={0.85}
        />
        <circle cx={g.E[0]} cy={g.E[1]} r={7} fill={MINT} />
        <line
          x1={g.E[0]}
          y1={g.E[1]}
          x2={g.E[0]}
          y2={350}
          stroke={MINT}
          strokeDasharray="4 4"
        />
        <line
          x1={g.E[0]}
          y1={g.paw[1]}
          x2={g.paw[0]}
          y2={g.paw[1]}
          stroke={ORANGE}
          strokeWidth={3}
        />
        <line
          x1={g.paw[0]}
          y1={g.paw[1] + 60}
          x2={g.paw[0]}
          y2={g.paw[1] + 8}
          stroke={ORANGE}
          strokeWidth={4}
          markerEnd="url(#sim-arrow)"
        />
        <defs>
          <marker
            id="sim-arrow"
            viewBox="0 0 10 10"
            refX={8}
            refY={5}
            markerWidth={5}
            markerHeight={5}
            orient="auto"
          >
            <path d="M0,0 L10,5 L0,10 Z" fill={ORANGE} />
          </marker>
        </defs>
        <text
          x={g.T[0] - 10}
          y={g.T[1]}
          textAnchor="end"
          className="sim-small"
          fill={RED}
        >
          m. triceps brachii
        </text>
        <text
          x={g.paw[0] + 10}
          y={Math.min(340, g.paw[1] + 50)}
          className="sim-small"
          fill={ORANGE}
        >
          {e('ground reaction', 'reakce podložky')}
        </text>
        <text x={20} y={30} className="sim-small">
          {e('Cranial ←', 'Kraniálně ←')}
        </text>
        <text x={440} y={40} className="sim-label">
          {e('Muscle arm', 'Rameno svalu')}: {Math.round(g.muscleArm)} mm
        </text>
        <text x={440} y={64} className="sim-label">
          {e('Load arm', 'Rameno zátěže')}: {Math.round(g.loadArm)} mm
        </text>
        <text x={440} y={100} className="sim-value">
          {e('Triceps force', 'Síla tricepsu')} ≈ {g.ratio.toFixed(1)} ×
        </text>
        <text x={440} y={122} className="sim-small">
          {e('the load on the paw', 'zátěž tlapky')}
        </text>
        <rect
          x={chart.x}
          y={chart.y}
          width={chart.w}
          height={chart.h}
          fill="none"
          stroke={LINE}
          strokeOpacity={0.4}
        />
        <polyline
          points={ys
            .map(
              (y, i) =>
                `${chart.x + (i / 30) * chart.w},${chart.y + chart.h - (y / top) * chart.h}`,
            )
            .join(' ')}
          fill="none"
          stroke={RED}
          strokeWidth={2}
        />
        <circle
          cx={chart.x + ((angle - 85) / 60) * chart.w}
          cy={chart.y + chart.h - (g.ratio / top) * chart.h}
          r={5}
          fill={MINT}
        />
        <text x={chart.x} y={chart.y + chart.h + 18} className="sim-small">
          85°
        </text>
        <text
          x={chart.x + chart.w - 30}
          y={chart.y + chart.h + 18}
          className="sim-small"
        >
          145°
        </text>
        <text x={chart.x} y={chart.y - 8} className="sim-small">
          {e('Force needed vs elbow angle', 'Potřebná síla podle úhlu')}
        </text>
      </Figure>
    </>
  );
}

// ---------------------------------------------------------------- stifle
function StifleSim({ t, e }: { t: number; e: E }) {
  const [slope, setSlope] = useState(24);
  const [intact, setIntact] = useState(true);
  const load = Math.max(0, Math.sin((2 * Math.PI * t) / 1.6)); // stance loading
  const shear = Math.sin(deg(slope)) * load;
  const shift = -(intact ? 3 : 34) * shear; // cranial is left
  const C: P = [300, 140]; // femoral condyle centre
  const a = deg(slope);
  // Plateau: a line through the contact point under the condyle, tilted so it
  // drops caudally (to the right).
  const contact: P = [C[0], C[1] + 42];
  const px = (d: number): P => [
    contact[0] + shift + d * Math.cos(a),
    contact[1] + d * Math.sin(a),
  ];
  const [p1, p2] = [px(-70), px(70)];
  const tib = `${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${contact[0] + shift + 30},340 ${contact[0] + shift - 30},340`;
  const lig: [P, P] = [
    [C[0] + 16, C[1] + 2],
    [contact[0] + shift - 22, contact[1] - 22 * Math.sin(a) + 2],
  ];
  return (
    <>
      <label className="sim-slider">
        {e('Plateau slope', 'Sklon plató')}: {slope}°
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
        label={e(
          'Stifle model: compressive force on a sloped tibial plateau with its shear component and the cranial cruciate ligament',
          'Model kolene: tlaková síla na skloněném tibiálním plató, její smyková složka a kraniální zkřížený vaz',
        )}
      >
        <polygon points={tib} fill={LINE} fillOpacity={0.3} stroke={LINE} />
        <text x={contact[0] + shift - 20} y={300} className="sim-small">
          tibia
        </text>
        <line
          x1={C[0]}
          y1={C[1]}
          x2={C[0] + 20}
          y2={10}
          stroke={LINE}
          strokeWidth={40}
          strokeOpacity={0.3}
        />
        <circle
          cx={C[0]}
          cy={C[1]}
          r={42}
          fill={LINE}
          fillOpacity={0.35}
          stroke={LINE}
        />
        <text x={C[0] + 30} y={40} className="sim-small">
          femur
        </text>
        {intact ? (
          <line
            x1={lig[0][0]}
            y1={lig[0][1]}
            x2={lig[1][0]}
            y2={lig[1][1]}
            stroke={RED}
            strokeWidth={5 + 3 * shear}
            strokeLinecap="round"
          />
        ) : (
          <line
            x1={lig[0][0]}
            y1={lig[0][1]}
            x2={lig[0][0] - 10}
            y2={lig[0][1] + 18}
            stroke={RED}
            strokeWidth={4}
            strokeDasharray="3 3"
          />
        )}
        <defs>
          {[
            ['o', ORANGE],
            ['b', BLUE],
          ].map(([k, c]) => (
            <marker
              key={k}
              id={`sim-head-${k}`}
              viewBox="0 0 10 10"
              refX={8}
              refY={5}
              markerWidth={5}
              markerHeight={5}
              orient="auto"
            >
              <path d="M0,0 L10,5 L0,10 Z" fill={c} />
            </marker>
          ))}
        </defs>
        {/* Compressive force along the tibial axis, and its shear part along
            the plateau (pushing the tibia cranially). */}
        <line
          x1={contact[0]}
          y1={contact[1] - 120}
          x2={contact[0]}
          y2={contact[1] - 120 + 90 * load}
          stroke={ORANGE}
          strokeWidth={4}
          markerEnd="url(#sim-head-o)"
        />
        <line
          x1={contact[0] + shift}
          y1={contact[1] + 60}
          x2={contact[0] + shift - 120 * shear * Math.cos(a)}
          y2={contact[1] + 60 - 120 * shear * Math.sin(a)}
          stroke={BLUE}
          strokeWidth={4}
          markerEnd="url(#sim-head-b)"
        />
        <text x={20} y={30} className="sim-small">
          {e('Cranial ←', 'Kraniálně ←')}
        </text>
        <text x={430} y={60} className="sim-label" fill={ORANGE}>
          {e('Load', 'Zatížení')}: {Math.round(load * 100)} %
        </text>
        <text x={430} y={88} className="sim-label" fill={BLUE}>
          {e('Shear', 'Smyk')} = sin {slope}° × {e('load', 'zátěž')}
        </text>
        <text x={430} y={112} className="sim-value">
          {Math.sin(a).toFixed(2)} ×
        </text>
        <text x={430} y={150} className="sim-small">
          {e('Cranial tibial shift', 'Kraniální posun tibie')}:
        </text>
        <text x={430} y={174} className="sim-value">
          {intact
            ? e('minimal', 'minimální')
            : `${Math.round(-shift)} ${e('model units', 'jednotek modelu')}`}
        </text>
        <text x={430} y={210} className="sim-small" fill={RED}>
          {intact
            ? e(
                'CrCL: tension resists the shift',
                'Kraniální zkřížený vaz: napětí brání posunu',
              )
            : e('No ligament restraint', 'Bez omezení vazem')}
        </text>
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
              onClick={() => setPlaying((p) => !p)}
              aria-label={
                playing ? e('Pause', 'Pozastavit') : e('Play', 'Přehrát')
              }
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
              {playing ? e('Pause', 'Pozastavit') : e('Play', 'Přehrát')}
            </button>
            <label>
              {e('Speed', 'Rychlost')}
              <select
                value={speed}
                onChange={(ev) => setSpeed(Number(ev.target.value))}
              >
                {[0.25, 0.5, 1, 1.5].map((s) => (
                  <option key={s} value={s}>
                    {s}×
                  </option>
                ))}
              </select>
            </label>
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
