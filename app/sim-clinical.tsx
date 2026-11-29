'use client';
// Ageing, body-weight and clinical-anatomy simulations. Same schematic SVG
// kit as the physiology models; the drawing parts are exported so condition
// articles can show them as still figures.
import { useState } from 'react';
import {
  BLUE,
  BONE,
  BONE_EDGE,
  CART,
  FUR_FAR,
  MINT,
  MUTED,
  NERVE,
  ORANGE,
  RED,
  TENDON,
  VEIN,
  bump,
  cardiac,
  clamp,
  deg,
  ease,
  mirrored,
  smooth,
  Belly,
  Bones,
  Callout,
  Chart,
  Figure,
  HeartDrawing,
  Panel,
  type E,
  type P,
} from './sim-kit';

export type SimProps = {
  t: number;
  e: E;
  cs: boolean;
  playing: boolean;
  onManual: () => void;
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const step = (a: number, b: number, x: number) => ease((x - a) / (b - a));

function Options<T extends string | number>({
  label,
  value,
  items,
  onChange,
}: {
  label: string;
  value: T;
  items: [T, string][];
  onChange: (v: T) => void;
}) {
  return (
    <div className="sim-options" role="group" aria-label={label}>
      {items.map(([k, text]) => (
        <button
          key={String(k)}
          aria-pressed={value === k}
          onClick={() => onChange(k)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
function Slider({
  label,
  shown,
  value,
  min,
  max,
  step: by,
  onChange,
}: {
  label: string;
  shown: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="sim-slider">
      {label}: <strong>{shown}</strong>
      <input
        type="range"
        min={min}
        max={max}
        step={by}
        value={value}
        onChange={(ev) => onChange(Number(ev.target.value))}
      />
    </label>
  );
}
const Gauge = ({
  x,
  y,
  w,
  label,
  value,
  color,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  value: number;
  color: string;
}) => (
  <g>
    <text className="sim-small" x={x} y={y}>
      {label}
    </text>
    <rect
      x={x}
      y={y + 6}
      width={w}
      height={8}
      rx={4}
      fill={MUTED}
      opacity={0.25}
    />
    <rect
      x={x}
      y={y + 6}
      width={w * clamp(value)}
      height={8}
      rx={4}
      fill={color}
    />
  </g>
);
const Tube = ({ pts, w, c }: { pts: P[]; w: number; c: string }) => (
  <path
    d={smooth(pts, false)}
    fill="none"
    stroke={c}
    strokeWidth={w}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

// ------------------------------------------------------------- dog outlines
// Standing dog facing right in a 300 x 170 box (paws at y 168). `bcs` 1-9
// shapes the belly, ribs and fat; `muscle` 0.55-1 the topline and thigh;
// `grey` 0-1 the muzzle.
export function DogSide({
  bcs = 5,
  muscle = 1,
  grey = 0,
  marks = [],
}: {
  bcs?: number;
  muscle?: number;
  grey?: number;
  marks?: P[];
}) {
  const fat = (bcs - 5) / 4,
    sag = fat > 0 ? fat * 28 : fat * 12,
    top = fat > 0 ? -fat * 6 : 0,
    loss = 1 - muscle;
  const trunk: P[] = [
    [44, 66],
    [62, 54 + top],
    [100, 52 + top + loss * 12],
    [150, 50 + top + loss * 4],
    [196, 44 + top],
    [224, 60],
    [232, 86],
    [214, 112 + fat * 4],
    [176, 120 + Math.max(0, fat) * 6],
    [140, 110 + sag],
    [104, 96 + sag * 1.1],
    [74, 96 + sag * 0.5],
    [48, 88],
  ];
  const head: P[] = [
    [214, 50],
    [224, 26],
    [244, 14],
    [262, 16],
    [290, 26],
    [294, 36],
    [278, 42],
    [252, 46],
    [232, 64],
  ];
  const mt = 0.7 + 0.3 * muscle;
  return (
    <g>
      <Tube
        pts={[
          [46, 64],
          [26, 56],
          [10, 38],
        ]}
        w={7}
        c={FUR_FAR}
      />
      <Tube
        pts={[
          [192, 96],
          [192, 136],
          [194, 164],
        ]}
        w={12}
        c={FUR_FAR}
      />
      <Tube
        pts={[
          [58, 84],
          [74, 118],
          [54, 142],
          [58, 164],
        ]}
        w={12}
        c={FUR_FAR}
      />
      <path
        d={smooth(trunk)}
        fill="url(#sim-g-fur)"
        stroke="#6b4a2b"
        strokeWidth={1.4}
        filter="url(#sim-f-shadow)"
      />
      {/* ribs and pelvis show through when thin */}
      <g
        stroke="#6b4a2b"
        strokeWidth={1.6}
        fill="none"
        opacity={clamp((5 - bcs) / 3) * 0.7}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M${150 + i * 11},${58 + i} Q${144 + i * 11},86 ${150 + i * 10},${108 - i}`}
          />
        ))}
        <circle cx={64} cy={60} r={5} />
      </g>
      {/* fat pads over the tail base and neck */}
      <g fill="#f1d8a8" opacity={clamp(fat) * 0.5}>
        <ellipse cx={58} cy={58} rx={16} ry={8} />
        <ellipse cx={204} cy={52} rx={18} ry={8} />
      </g>
      {/* spinous processes show when epaxial muscle wastes */}
      <g fill={BONE} opacity={clamp((loss - 0.1) * 3)}>
        {[76, 92, 108, 124].map((x) => (
          <circle key={x} cx={x} cy={53 + loss * 12} r={2.4} />
        ))}
      </g>
      <ellipse
        cx={72}
        cy={92}
        rx={26 * mt}
        ry={30 * mt}
        fill="url(#sim-g-fur)"
        stroke="#6b4a2b"
        strokeWidth={1}
      />
      <Tube
        pts={[
          [70, 84],
          [88, 118],
          [66, 142],
          [70, 164],
        ]}
        w={13 * mt + 2}
        c="#b98c5d"
      />
      <Tube
        pts={[
          [206, 94],
          [210, 136],
          [212, 164],
        ]}
        w={14}
        c="#b98c5d"
      />
      <path
        d={smooth(head)}
        fill="url(#sim-g-fur)"
        stroke="#6b4a2b"
        strokeWidth={1.4}
      />
      <path
        d={smooth([
          [262, 18],
          [290, 26],
          [294, 36],
          [278, 42],
          [258, 40],
        ])}
        fill="#e4e4e4"
        opacity={grey * 0.85}
      />
      <path
        d={smooth([
          [238, 18],
          [228, 30],
          [232, 50],
          [246, 30],
        ])}
        fill={FUR_FAR}
      />
      <circle cx={258} cy={26} r={2.6} fill="#1d1712" />
      <circle cx={292} cy={30} r={3.6} fill="#1d1712" />
      {marks.map((mark) => (
        <g key={mark.join()} filter="url(#sim-f-glow)">
          <circle
            cx={mark[0]}
            cy={mark[1]}
            r={13}
            fill={ORANGE}
            opacity={0.35}
          />
          <circle
            cx={mark[0]}
            cy={mark[1]}
            r={13}
            fill="none"
            stroke={ORANGE}
            strokeWidth={2.5}
          />
        </g>
      ))}
    </g>
  );
}
// Dog seen from above, head right, centred on `c`.
export function DogTop({ bcs, c }: { bcs: number; c: P }) {
  const fat = (bcs - 5) / 4;
  const waist = 20 + (fat > 0 ? fat * 18 : fat * 8),
    rib = 28 + Math.max(fat, 0) * 10 + Math.min(fat, 0) * 3,
    hip = 24 + Math.max(fat, 0) * 8;
  const half: P[] = [
    [120, 0],
    [112, 7],
    [96, 11],
    [84, 9],
    [72, 14],
    [52, 24],
    [22, rib],
    [-10, rib * 0.95],
    [-36, waist],
    [-60, hip],
    [-80, hip * 0.8],
    [-92, 8],
    [-98, 0],
  ];
  return (
    <g>
      <line
        x1={c[0] - 98}
        y1={c[1]}
        x2={c[0] - 142}
        y2={c[1] - 4}
        stroke={FUR_FAR}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <path
        d={mirrored(half, c, 'y')}
        fill="url(#sim-g-fur)"
        stroke="#6b4a2b"
        strokeWidth={1.4}
        filter="url(#sim-f-shadow)"
      />
      <g fill={FUR_FAR}>
        <ellipse cx={c[0] + 90} cy={c[1] - 12} rx={9} ry={4} />
        <ellipse cx={c[0] + 90} cy={c[1] + 12} rx={9} ry={4} />
      </g>
      <line
        x1={c[0] - 88}
        y1={c[1]}
        x2={c[0] + 70}
        y2={c[1]}
        stroke="#6b4a2b"
        strokeOpacity={0.5}
        strokeDasharray="3 4"
      />
      <g
        stroke="#6b4a2b"
        fill="none"
        opacity={clamp((5 - bcs) / 3) * 0.7}
        strokeWidth={1.4}
      >
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <path
              d={`M${c[0] - 8 + i * 9},${c[1] - rib + 3} q4,10 0,${rib - 6}`}
            />
            <path
              d={`M${c[0] - 8 + i * 9},${c[1] + rib - 3} q4,-10 0,${-rib + 6}`}
            />
          </g>
        ))}
      </g>
    </g>
  );
}

// ----------------------------------------------------------------- ageing
const sizes = {
  small: { life: 14, puppy: 0.6, shift: -1, tau: 0.25, color: BLUE },
  medium: { life: 12.5, puppy: 0.75, shift: 0, tau: 0.3, color: MINT },
  giant: { life: 9, puppy: 1, shift: 2, tau: 0.45, color: ORANGE },
};
type Size = keyof typeof sizes;
export const humanAge = (a: number) =>
  Math.max(0, 16 * Math.log(Math.max(a, 0.05)) + 31);
const muscleAt = (a: number, life: number) =>
  a < 0.55 * life
    ? 1
    : Math.max(0.55, 1 - 0.4 * ((a - 0.55 * life) / (0.45 * life)) ** 1.6);
// Approximate closure ranges (months) for a medium-sized dog.
const physes: [string, string, number, number][] = [
  ['Femoral head', 'Hlavice femuru', 7, 11],
  ['Distal radius', 'Distální radius', 8, 11],
  ['Distal ulna', 'Distální ulna', 8, 12],
  ['Distal femur', 'Distální femur', 8, 11],
  ['Proximal tibia', 'Proximální tibie', 9, 12],
  ['Proximal humerus', 'Proximální humerus', 10, 13],
];
export function AgeingSim({ t, e, cs, playing, onManual }: SimProps) {
  const [size, setSize] = useState<Size>('medium');
  const [manual, setManual] = useState(3);
  const z = sizes[size];
  const age = playing ? 0.25 + ((t * 0.9) % 15.75) : manual;
  const life = z.life,
    muscle = muscleAt(age, life),
    grey = clamp((age - 0.5 * life) / (0.35 * life)),
    grow = 0.55 + 0.45 * (1 - Math.exp(-age / z.tau));
  const stages: [string, string, number][] = [
    [e('Puppy', 'Štěně'), 'puppy', z.puppy],
    [e('Young adult', 'Mladý dospělý'), 'young', 3.5],
    [e('Mature adult', 'Zralý dospělý'), 'mature', 0.75 * life],
    [e('Senior', 'Senior'), 'senior', 99],
  ];
  const stage = stages.findIndex((s) => age < s[2]);
  const months = age * 12,
    MX = (m: number) => 160 + (clamp(m, 0, 18) / 18) * 450;
  const s = grow;
  const sizeName: Record<Size, string> = {
    small: e('Small breed', 'Malé plemeno'),
    medium: e('Medium breed', 'Střední plemeno'),
    giant: e('Giant breed', 'Obří plemeno'),
  };
  return (
    <>
      <Options
        label={e('Breed size', 'Velikost plemene')}
        value={size}
        items={(Object.keys(sizes) as Size[]).map((k) => [k, sizeName[k]])}
        onChange={setSize}
      />
      <Slider
        label={e('Age', 'Věk')}
        shown={`${age.toFixed(1)} ${e('years', 'let')}`}
        value={Number(age.toFixed(2))}
        min={0.25}
        max={16}
        step={0.25}
        onChange={(v) => {
          setManual(v);
          onManual();
        }}
      />
      <Figure
        h={556}
        label={e(
          'Dog at the chosen age with muscle loss and grey muzzle, life stage, human-equivalent age curve, muscle mass by breed size and growth-plate closure timeline',
          'Pes ve zvoleném věku s úbytkem svalů a šedivým čenichem, životní fáze, křivka lidského věku, svalová hmota podle velikosti plemene a uzávěr růstových plotének',
        )}
      >
        <Panel
          box={{ x: 10, y: 6, w: 400, h: 226 }}
          title={`${e('Lateral view', 'Boční pohled')} · ${sizeName[size]}`}
        />
        <line
          x1={24}
          x2={396}
          y1={214}
          y2={214}
          stroke={MUTED}
          strokeOpacity={0.5}
        />
        <g
          transform={`translate(${210 - 150 * s} ${214 - 168 * s}) scale(${s})`}
        >
          <DogSide muscle={muscle} grey={grey} />
        </g>
        {muscle < 0.9 && (
          <Callout
            at={[330, 70]}
            to={[210 - 150 * s + 100 * s, 214 - 168 * s + 62 * s]}
            text={e('lumbar muscle loss', 'úbytek bederních svalů')}
            anchor="start"
          />
        )}
        <Panel
          box={{ x: 420, y: 6, w: 210, h: 226 }}
          title={e('Life stage', 'Životní fáze')}
        />
        <text className="sim-value" x={436} y={56}>
          ≈ {Math.round(humanAge(age))}
        </text>
        <text className="sim-small" x={490} y={56}>
          {e('human years', 'lidských let')}
        </text>
        {stages.map(([label], i) => (
          <g key={i}>
            <rect
              x={436}
              y={72 + i * 30}
              width={178}
              height={24}
              rx={12}
              fill={i === stage ? z.color : MUTED}
              opacity={i === stage ? 0.9 : 0.18}
            />
            <text
              className={i === stage ? 'sim-pill' : 'sim-small'}
              x={525}
              y={88 + i * 30}
              textAnchor="middle"
            >
              {label}
            </text>
          </g>
        ))}
        <text className="sim-small" x={436} y={208}>
          {e('Typical lifespan', 'Obvyklá délka života')} ≈ {life}{' '}
          {e('y', 'let')}
        </text>
        <text className="sim-tick" x={436} y={224}>
          {e('schematic, AAHA 2019 stages', 'schéma, fáze dle AAHA 2019')}
        </text>
        <Chart
          box={{ x: 10, y: 240, w: 305, h: 170 }}
          title={e('Human-equivalent age', 'Odpovídající lidský věk')}
          range={[0, 90]}
          span={[0, 16]}
          ticks={[0, 30, 60, 90]}
          series={[{ f: humanAge, color: MINT, label: '16 ln(x) + 31' }]}
          cursor={age}
        />
        <Chart
          box={{ x: 325, y: 240, w: 305, h: 170 }}
          title={e('Muscle mass index', 'Index svalové hmoty')}
          range={[0.5, 1.05]}
          span={[0, 16]}
          ticks={[0.6, 0.8, 1]}
          series={(Object.keys(sizes) as Size[]).map((k) => ({
            f: (x: number) => muscleAt(x, sizes[k].life),
            color: sizes[k].color,
            width: k === size ? 3 : 1.3,
            label: k === size ? e('selected', 'zvolené') : undefined,
          }))}
          cursor={age}
        />
        <Panel
          box={{ x: 10, y: 418, w: 620, h: 130 }}
          title={e(
            'Growth plates · approximate closure (months)',
            'Růstové ploténky · přibližný uzávěr (měsíce)',
          )}
        />
        {physes.map(([en, c, a, b], i) => {
          const from = a + z.shift,
            to = b + z.shift,
            y = 448 + i * 12;
          const shut = months >= to,
            closing = months >= from && !shut;
          return (
            <g key={en}>
              <text className="sim-tick" x={22} y={y + 7}>
                {cs ? c : en}
              </text>
              <rect
                x={MX(0)}
                y={y}
                width={MX(from) - MX(0)}
                height={8}
                rx={4}
                fill={CART}
                opacity={0.35}
              />
              <rect
                x={MX(from)}
                y={y}
                width={MX(to) - MX(from)}
                height={8}
                rx={4}
                fill={shut ? BONE : closing ? ORANGE : CART}
                stroke={BONE_EDGE}
                strokeWidth={0.6}
              />
            </g>
          );
        })}
        {[0, 6, 12, 18].map((m) => (
          <text
            key={m}
            className="sim-tick"
            x={MX(m)}
            y={538}
            textAnchor="middle"
          >
            {m}
          </text>
        ))}
        <line
          className="sim-cursor"
          x1={MX(months)}
          x2={MX(months)}
          y1={444}
          y2={522}
        />
      </Figure>
      <p className="sim-caption">
        {e(
          'Schematic curves. The human-age formula was derived in Labradors, is not breed-size-specific and is least reliable in puppies; closure ages vary with breed and source.',
          'Schematické křivky. Přepočet lidského věku vznikl u labradorů, nezohledňuje velikost plemene a u štěňat je nejméně přesný; věk uzávěru fyz se liší podle plemene i zdroje.',
        )}
      </p>
    </>
  );
}

// ----------------------------------------------------------------- weight
const bcsBand = (b: number, e: E) =>
  b <= 3
    ? e('underweight', 'podváha')
    : b <= 5
      ? e('ideal', 'ideál')
      : b <= 7
        ? e('overweight', 'nadváha')
        : e('obese', 'obezita');
export const weightPct = (b: number) => 100 + 10 * (b - 5);
export function WeightSim({ t, e, playing, onManual }: SimProps) {
  const [manual, setManual] = useState(5);
  const bcs = playing
    ? Math.round(5 + 4 * Math.sin(t * 0.35)) // sweeps 1-9
    : manual;
  const fat = (bcs - 5) / 4,
    layer = 4 + 16 * Math.max(0, fat) + 1.5 * Math.min(0, fat);
  const press = 0.5 - 0.5 * Math.cos(t * 3);
  const ribsFeel =
    bcs <= 2
      ? e('ribs easily seen', 'žebra snadno viditelná')
      : bcs <= 3
        ? e('ribs easily felt, little fat', 'žebra snadno hmatná, málo tuku')
        : bcs <= 5
          ? e(
              'ribs felt under a thin fat layer',
              'žebra hmatná pod tenkou vrstvou tuku',
            )
          : bcs <= 7
            ? e('ribs felt only with pressure', 'žebra hmatná jen s tlakem')
            : e('ribs very hard to feel', 'žebra téměř nehmatná');
  return (
    <>
      <Slider
        label={e('Body condition score', 'Kondiční skóre')}
        shown={`${bcs}/9 · ${bcsBand(bcs, e)}`}
        value={bcs}
        min={1}
        max={9}
        step={1}
        onChange={(v) => {
          setManual(v);
          onManual();
        }}
      />
      <Figure
        h={470}
        label={e(
          'Dog from the side and from above at the chosen body condition score, fat over a rib, body weight and forelimb load charts',
          'Pes z boku a shora při zvoleném kondičním skóre, tuk nad žebrem, grafy hmotnosti a zátěže hrudních končetin',
        )}
      >
        <Panel
          box={{ x: 10, y: 6, w: 330, h: 200 }}
          title={e('From the side: abdominal tuck', 'Z boku: vtažení břicha')}
        />
        <g transform="translate(26 26) scale(1)">
          <DogSide bcs={bcs} />
        </g>
        <Panel
          box={{ x: 350, y: 6, w: 280, h: 200 }}
          title={e('From above: waist', 'Shora: pas')}
        />
        <DogTop bcs={bcs} c={[500, 110]} />
        <Callout
          at={[440, 186]}
          to={[464, 110 + 20 + (fat > 0 ? fat * 18 : fat * 8)]}
          text={e('waist', 'pas')}
          anchor="end"
        />
        <Panel
          box={{ x: 10, y: 214, w: 220, h: 248 }}
          title={e('Palpating the ribs', 'Pohmat žeber')}
        />
        {/* skin, fat and rib in section with a pressing fingertip */}
        <rect x={24} y={300} width={192} height={layer} fill="#f1d8a8" />
        <rect
          x={24}
          y={300 + layer}
          width={192}
          height={18}
          fill="url(#sim-g-muscle)"
        />
        <ellipse
          cx={120}
          cy={300 + layer + 34}
          rx={40}
          ry={14}
          fill="url(#sim-g-bone)"
          stroke={BONE_EDGE}
          strokeWidth={2}
        />
        <rect x={24} y={294} width={192} height={6} fill="#c79a7a" />
        <path
          d={`M104,${238 + press * (6 + layer * 0.6)} q16,-6 32,0 l0,${48} q-16,10 -32,0 Z`}
          fill="#e6b99a"
          stroke="#9b6b4f"
          strokeWidth={1.2}
        />
        <Callout
          at={[200, 360]}
          to={[150, 300 + layer / 2]}
          text={e('fat', 'tuk')}
        />
        <Callout
          at={[200, 392]}
          to={[150, 300 + layer + 34]}
          text={e('rib', 'žebro')}
        />
        <text className="sim-small" x={24} y={436}>
          {ribsFeel}
        </text>
        <text className="sim-tick" x={24} y={452}>
          {e('fat layer', 'vrstva tuku')} ≈ {(layer / 4).toFixed(1)} mm ·{' '}
          {e('schematic', 'schéma')}
        </text>
        <Chart
          box={{ x: 240, y: 214, w: 390, h: 120 }}
          title={e('Body weight · % of ideal', 'Hmotnost · % ideální')}
          range={[50, 150]}
          span={[1, 9]}
          ticks={[60, 100, 140]}
          bands={[
            { from: 1, to: 3.5, fill: BLUE },
            { from: 5.5, to: 9, fill: ORANGE },
          ]}
          series={[
            {
              f: weightPct,
              color: MINT,
              label: e('~10-15 % per point', '~10-15 % na bod'),
            },
          ]}
          cursor={bcs}
        />
        <Chart
          box={{ x: 240, y: 342, w: 390, h: 120 }}
          title={e('Forelimb load · kg', 'Zátěž hrudních končetin · kg')}
          range={[8, 28]}
          span={[1, 9]}
          ticks={[10, 18, 26]}
          series={[
            {
              f: (b) => (0.6 * 30 * weightPct(b)) / 100,
              color: ORANGE,
              label: e('standing, 30 kg ideal', 've stoji, ideál 30 kg'),
            },
          ]}
          cursor={bcs}
        />
      </Figure>
      <p className="sim-caption">
        {e(
          'WSAVA nine-point scale: 4-5 ideal. Body condition is learned by palpating many dogs under supervision; the figure only shows the landmarks.',
          'Devítibodová škála WSAVA: 4-5 je ideál. Hodnocení kondice se učí pohmatem mnoha psů pod vedením; obrázek ukazuje jen orientační body.',
        )}
      </p>
    </>
  );
}

// -------------------------------------------------------------------- hip
const HIP = { cx: 140, cy: 150, rim: deg(-112) };
export function hipGeom(lax: number) {
  const H: P = [HIP.cx - lax * 16, HIP.cy],
    H2: P = [400 - H[0], HIP.cy],
    R: P = [HIP.cx + 27 * Math.cos(HIP.rim), HIP.cy + 27 * Math.sin(HIP.rim)];
  const a1 = Math.atan2(H2[1] - H[1], H2[0] - H[0]),
    a2 = Math.atan2(R[1] - H[1], R[0] - H[0]);
  return { H, H2, R, angle: (Math.abs(a1 - a2) * 180) / Math.PI };
}
// Left half of a ventrodorsal pelvis in a 400-wide box (midline x 200).
function HipHalf({ lax, oa }: { lax: number; oa: number }) {
  const { H } = hipGeom(lax);
  const cupR = oa >= 3 ? 31 : 27,
    from = deg(oa >= 3 ? -96 : -112),
    to = deg(100);
  const arc = (r: number) =>
    `M${HIP.cx + r * Math.cos(from)},${HIP.cy + r * Math.sin(from)} A${r},${r} 0 1 1 ${HIP.cx + r * Math.cos(to)},${HIP.cy + r * Math.sin(to)}`;
  const neck: P = [H[0] - 22, H[1] + 26],
    troch: P = [H[0] - 34, H[1] + 22];
  return (
    <g>
      <Bones
        shapes={[
          <path
            key="ilium"
            d={smooth([
              [150, 128],
              [128, 98],
              [118, 58],
              [130, 28],
              [158, 22],
              [178, 42],
              [180, 84],
              [170, 124],
            ])}
          />,
          <path
            key="ischium"
            d={smooth([
              [150, 170],
              [150, 204],
              [164, 240],
              [198, 246],
              [198, 178],
              [176, 170],
            ])}
          />,
        ]}
      />
      <ellipse
        className="sim-panel"
        cx={176}
        cy={208}
        rx={11}
        ry={17}
        stroke={BONE_EDGE}
        strokeWidth={1.5}
      />
      <path
        d={arc(cupR)}
        fill="none"
        stroke={BONE_EDGE}
        strokeWidth={11}
        strokeLinecap="round"
      />
      <path
        d={arc(cupR)}
        fill="none"
        stroke={BONE}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <Bones
        segs={[
          { a: H, b: neck, w: 16 },
          { a: troch, b: [H[0] - 40, 300], w: 22 },
          { a: neck, b: troch, w: 18 },
        ]}
        shapes={[
          oa >= 3 ? (
            <ellipse key="h" cx={H[0]} cy={H[1] + 2} rx={23} ry={18} />
          ) : (
            <circle key="h" cx={H[0]} cy={H[1]} r={22} />
          ),
          ...(oa >= 2
            ? [
                <circle key="o1" cx={H[0] - 12} cy={H[1] + 24} r={5} />,
                <circle key="o2" cx={H[0] - 4} cy={H[1] + 26} r={4} />,
              ]
            : []),
        ]}
      />
      <path
        d={arc(cupR - 5)}
        fill="none"
        stroke={CART}
        strokeWidth={3.2 - oa * 0.9}
        opacity={0.9}
      />
      {oa >= 2 && (
        <circle
          cx={HIP.cx + cupR * Math.cos(from)}
          cy={HIP.cy + cupR * Math.sin(from) - 4}
          r={5}
          fill={BONE}
          stroke={BONE_EDGE}
        />
      )}
    </g>
  );
}
export function HipDrawing({
  lax,
  oa,
  lines = true,
}: {
  lax: number;
  oa: number;
  lines?: boolean;
}) {
  const g = hipGeom(lax);
  const ok = g.angle >= 105;
  return (
    <g>
      <Bones
        shapes={[
          <path
            key="sacrum"
            d={smooth([
              [178, 26],
              [222, 26],
              [216, 96],
              [200, 108],
              [184, 96],
            ])}
          />,
        ]}
      />
      {[44, 64, 84].map((y) => (
        <g key={y} fill={BONE_EDGE} opacity={0.5}>
          <circle cx={190} cy={y} r={3} />
          <circle cx={210} cy={y} r={3} />
        </g>
      ))}
      <HipHalf lax={lax} oa={oa} />
      <g transform="translate(400 0) scale(-1 1)">
        <HipHalf lax={lax} oa={oa} />
      </g>
      {lines && (
        <g stroke={ok ? MINT : ORANGE} strokeWidth={2} fill="none">
          <line x1={g.H[0]} y1={g.H[1]} x2={g.H2[0]} y2={g.H2[1]} />
          <line
            x1={g.H[0]}
            y1={g.H[1]}
            x2={g.H[0] + (g.R[0] - g.H[0]) * 1.8}
            y2={g.H[1] + (g.R[1] - g.H[1]) * 1.8}
          />
          <circle cx={g.H[0]} cy={g.H[1]} r={3} fill={ok ? MINT : ORANGE} />
          <circle cx={g.H2[0]} cy={g.H2[1]} r={3} fill={ok ? MINT : ORANGE} />
        </g>
      )}
    </g>
  );
}
export function HipSim({ t, e, playing }: SimProps) {
  const [lax, setLax] = useState(0.2);
  const [oa, setOa] = useState(0);
  const live = lax * (playing ? 0.8 + 0.2 * Math.sin(t * 3) : 1);
  const g = hipGeom(live);
  const ok = g.angle >= 105;
  const area = 1 - 0.72 * live;
  let cut = 1;
  for (let x = 0; x <= 1; x += 0.01)
    if (hipGeom(x).angle < 105) {
      cut = x;
      break;
    }
  const oaNames = [
    e('No OA', 'Bez OA'),
    e('Early', 'Časná'),
    e('Osteophytes', 'Osteofyty'),
    e('Advanced', 'Pokročilá'),
  ];
  return (
    <>
      <Slider
        label={e('Joint laxity', 'Kloubní volnost')}
        shown={`${Math.round(lax * 100)} %`}
        value={lax}
        min={0}
        max={1}
        step={0.05}
        onChange={setLax}
      />
      <Options
        label={e('Osteoarthritis', 'Osteoartróza')}
        value={oa}
        items={oaNames.map((n, i) => [i, n] as [number, string])}
        onChange={setOa}
      />
      <Figure
        h={442}
        label={e(
          'Ventrodorsal view of the pelvis and hips with the Norberg angle, joint contact and a chart of the angle against laxity',
          'Ventrodorzální pohled na pánev a kyčle s Norbergovým úhlem, kloubním kontaktem a grafem úhlu podle volnosti',
        )}
      >
        <Panel
          box={{ x: 10, y: 6, w: 380, h: 300 }}
          title={e('Ventrodorsal view', 'Ventrodorzální pohled')}
        />
        <g transform="translate(30 26) scale(0.9)">
          <HipDrawing lax={live} oa={oa} />
          <text
            className="sim-label"
            x={200}
            y={140}
            textAnchor="middle"
            fill={ok ? MINT : ORANGE}
          >
            {Math.round(g.angle)}°
          </text>
          <Callout
            at={[70, 60]}
            to={[132, 70]}
            text={e('ilium', 'kost kyčelní')}
            anchor="end"
          />
          <Callout
            at={[70, 108]}
            to={[g.H[0] - 6, g.H[1] - 16]}
            text={e('femoral head', 'hlavice femuru')}
            anchor="end"
          />
          <Callout
            at={[70, 250]}
            to={[176, 222]}
            text={e('obturator foramen', 'foramen obturatum')}
            anchor="end"
          />
          <Callout
            at={[392, 30]}
            to={[400 - HIP.cx + 14, 126]}
            text={e('acetabulum', 'acetabulum')}
            anchor="end"
          />
        </g>
        <Panel
          box={{ x: 400, y: 6, w: 230, h: 300 }}
          title={e('Norberg angle', 'Norbergův úhel')}
        />
        <text className="sim-value" x={416} y={64} fill={ok ? MINT : ORANGE}>
          {Math.round(g.angle)}°
        </text>
        <text className="sim-small" x={416} y={84}>
          {ok
            ? e(
                '≥ 105°: one FCI criterion of normal',
                '≥ 105°: jedno kritérium normy FCI',
              )
            : e('< 105°: pattern of laxity', '< 105°: obraz volnosti kloubu')}
        </text>
        <Gauge
          x={416}
          y={116}
          w={198}
          label={e('Contact area', 'Plocha kontaktu')}
          value={area}
          color={MINT}
        />
        <Gauge
          x={416}
          y={152}
          w={198}
          label={e('Pressure on the rim', 'Tlak na okraj jamky')}
          value={0.28 / area}
          color={ORANGE}
        />
        <Gauge
          x={416}
          y={188}
          w={198}
          label={e('Cartilage', 'Chrupavka')}
          value={1 - oa * 0.28}
          color={CART}
        />
        <text className="sim-tick" x={416} y={240}>
          {e('Play: the head shifts with', 'Přehrát: hlavice se posouvá')}
        </text>
        <text className="sim-tick" x={416} y={254}>
          {e('each step of weight bearing', 'při každém zatížení končetiny')}
        </text>
        <text className="sim-tick" x={416} y={288}>
          {e('Schematic, not a scoring tool', 'Schéma, ne nástroj hodnocení')}
        </text>
        <Chart
          box={{ x: 10, y: 314, w: 620, h: 120 }}
          title={e('Norberg angle vs laxity', 'Norbergův úhel podle volnosti')}
          range={[70, 120]}
          span={[0, 1]}
          ticks={[75, 90, 105, 120]}
          bands={[{ from: cut, to: 1, fill: ORANGE }]}
          series={[
            {
              f: (x) => hipGeom(x).angle,
              color: MINT,
              label: e('angle', 'úhel'),
            },
            { f: () => 105, color: MUTED, width: 1, label: '105°' },
          ]}
          cursor={live}
        />
      </Figure>
    </>
  );
}

// ------------------------------------------------------------------- disc
const frankel: [string, string][] = [
  ['5 · spinal pain only', '5 · jen bolest páteře'],
  ['4 · ambulatory paresis, ataxia', '4 · paréza se zachovanou chůzí, ataxie'],
  ['3 · non-ambulatory paresis', '3 · paréza bez chůze'],
  ['2 · paraplegia, pain sensed', '2 · plegie, bolest vnímá'],
  ['1 · no superficial pain', '1 · bez povrchové bolesti'],
  ['0 · no deep pain perception', '0 · bez hluboké bolesti'],
];
const discP = (type: 1 | 2, s: number) =>
  (type === 1 ? step(1, 1.35, s) : step(0, 4.5, s)) * (1 - step(5.4, 5.95, s));
export function DiscSection({
  type,
  p,
  sev,
}: {
  type: 1 | 2;
  p: number;
  sev: number;
}) {
  const comp = p * sev * (type === 1 ? 1 : 0.85);
  const bulge = type === 2 ? 30 * p * sev : 0;
  const cy = 124 - 12 * comp,
    ry = 22 * (1 - 0.5 * comp),
    rx = 26 + 6 * comp;
  return (
    <g>
      <Bones
        shapes={[
          <path
            key="arch"
            d="M110,182 L104,124 Q106,80 150,68 L166,26 Q175,14 184,26 L200,68 Q244,80 246,124 L240,182 Q175,170 110,182 Z"
          />,
        ]}
      />
      <circle cx={175} cy={128} r={42} fill="#2a3642" />
      <circle
        cx={175}
        cy={128}
        r={40}
        fill="none"
        stroke={NERVE}
        strokeOpacity={0.35}
        strokeWidth={6}
      />
      {/* disc: concentric anulus layers, nucleus eccentric dorsally */}
      {[0, 1, 2, 3].map((i) => (
        <ellipse
          key={i}
          cx={175}
          cy={224 + i * 1.5}
          rx={80 - i * 12}
          ry={48 - i * 8}
          fill={i % 2 ? '#e8e0cc' : TENDON}
          stroke={CART}
          strokeWidth={1}
        />
      ))}
      <ellipse
        cx={175}
        cy={212}
        rx={type === 2 ? 24 : 30}
        ry={type === 2 ? 14 : 18}
        fill={type === 2 ? '#bfc9c9' : 'url(#sim-g-cord)'}
        stroke={CART}
        strokeWidth={1.5}
      />
      {type === 2 && bulge > 0 && (
        <path
          d={smooth([
            [118, 196],
            [146, 190 - 0.6 * bulge],
            [175, 186 - bulge],
            [204, 190 - 0.6 * bulge],
            [232, 196],
            [175, 204],
          ])}
          fill={TENDON}
          stroke={CART}
          strokeWidth={1.2}
        />
      )}
      {type === 1 && p > 0.02 && (
        <>
          <path
            d={`M175,${206} L171,192 L178,184 L173,176`}
            stroke={RED}
            strokeWidth={2}
            fill="none"
          />
          <ellipse
            cx={175}
            cy={lerp(212, 156, p)}
            rx={16 + 10 * p * sev}
            ry={10 + 4 * p}
            fill="#efe8d6"
            stroke="#a99d7e"
            strokeWidth={1.4}
          />
          <g fill="#a99d7e" opacity={0.7}>
            <circle cx={170} cy={lerp(212, 156, p) - 2} r={1.6} />
            <circle cx={181} cy={lerp(212, 156, p) + 2} r={1.6} />
            <circle cx={176} cy={lerp(212, 156, p) - 5} r={1.3} />
          </g>
        </>
      )}
      <ellipse
        cx={175}
        cy={cy}
        rx={rx}
        ry={ry}
        fill="url(#sim-g-cord)"
        stroke="#b9a66a"
        strokeWidth={1.2}
      />
      <ellipse
        cx={175}
        cy={cy}
        rx={rx}
        ry={ry}
        fill={ORANGE}
        opacity={comp * 0.55}
      />
      <path
        d={`M${175 - 12 * (rx / 26)},${cy - 10 * (ry / 22)} Q175,${cy} ${175 + 12 * (rx / 26)},${cy - 10 * (ry / 22)} L${175 + 8 * (rx / 26)},${cy + 9 * (ry / 22)} Q175,${cy + 2} ${175 - 8 * (rx / 26)},${cy + 9 * (ry / 22)} Z`}
        fill="#c8b58a"
        opacity={0.8}
      />
    </g>
  );
}
export function SpineStrip({
  labels,
  hit,
  x0 = 362,
  y0 = 40,
  w = 36,
  ligament = true,
}: {
  labels: string[];
  hit: number;
  x0?: number;
  y0?: number;
  w?: number;
  ligament?: boolean;
}) {
  const gap = 6;
  return (
    <g>
      <rect
        x={x0 - 6}
        y={y0}
        width={labels.length * (w + gap) + 6}
        height={10}
        rx={5}
        fill="url(#sim-g-cord)"
      />
      {labels.map((l, i) => {
        const x = x0 + i * (w + gap);
        return (
          <g key={l}>
            <Bones
              shapes={[
                <rect key="b" x={x} y={y0 + 30} width={w} height={30} rx={5} />,
                <path
                  key="a"
                  d={`M${x + 4},${y0 + 30} L${x + 8},${y0 + 12} L${x + w - 6},${y0 + 12} L${x + w - 2},${y0 + 30} Z`}
                />,
              ]}
            />
            <text
              className="sim-tick"
              x={x + w / 2}
              y={y0 + 76}
              textAnchor="middle"
            >
              {l}
            </text>
            {i < labels.length - 1 && (
              <rect
                x={x + w + 1}
                y={y0 + 32}
                width={gap - 2}
                height={26}
                rx={2}
                fill={i === hit ? ORANGE : CART}
                filter={i === hit ? 'url(#sim-f-glow)' : undefined}
              />
            )}
          </g>
        );
      })}
      {ligament && (
        <line
          x1={x0 + w - 4}
          x2={x0 + w + gap + 4}
          y1={y0 + 64}
          y2={y0 + 64}
          stroke={TENDON}
          strokeWidth={3}
        />
      )}
    </g>
  );
}
export function DiscSim({ t, e, cs }: SimProps) {
  const [type, setType] = useState<1 | 2>(1);
  const [sev, setSev] = useState(0.7);
  const s = t % 6;
  const p = discP(type, s);
  return (
    <>
      <Options
        label={e('Hansen type', 'Typ podle Hansena')}
        value={type}
        items={[
          [1, e('Type I · extrusion', 'Typ I · extruze')],
          [2, e('Type II · protrusion', 'Typ II · protruze')],
        ]}
        onChange={setType}
      />
      <Options
        label={e('Amount of disc material', 'Množství materiálu')}
        value={sev}
        items={[
          [0.45, e('Small', 'Malé')],
          [0.7, e('Moderate', 'Střední')],
          [0.95, e('Large', 'Velké')],
        ]}
        onChange={setSev}
      />
      <Figure
        h={432}
        label={e(
          'Cross-section of a vertebra and disc with disc material compressing the spinal cord, a lateral view of the thoracolumbar spine and a scale of neurological grades',
          'Příčný řez obratlem a ploténkou s materiálem utlačujícím míchu, boční pohled na hrudně-bederní páteř a stupnice neurologického postižení',
        )}
      >
        <Panel
          box={{ x: 10, y: 6, w: 330, h: 300 }}
          title={e('Cross-section at the disc', 'Příčný řez v úrovni ploténky')}
        />
        <g transform="translate(0 14)">
          <DiscSection type={type} p={p} sev={sev} />
        </g>
        <Callout
          at={[40, 64]}
          to={[172, 46]}
          text={e('spinous process', 'trnový výběžek')}
          anchor="start"
        />
        <Callout
          at={[324, 104]}
          to={[196, 134]}
          text={e('spinal cord', 'mícha')}
          anchor="end"
        />
        <Callout
          at={[326, 298]}
          to={[196, 228]}
          text={e('nucleus pulposus', 'nucleus pulposus')}
          anchor="end"
        />
        <Callout
          at={[24, 298]}
          to={[110, 262]}
          text={e('anulus fibrosus', 'anulus fibrosus')}
          anchor="start"
        />
        <Panel
          box={{ x: 350, y: 6, w: 280, h: 130 }}
          title={e('Lateral view · T10-L2', 'Boční pohled · T10-L2')}
        />
        <SpineStrip labels={['T10', 'T11', 'T12', 'T13', 'L1', 'L2']} hit={3} />
        <text className="sim-tick" x={366} y={128}>
          {e(
            '▬ intercapital ligament (T2-T10)',
            '▬ lig. intercapitale (T2-T10)',
          )}
        </text>
        <Panel
          box={{ x: 350, y: 144, w: 280, h: 162 }}
          title={e(
            'Grading scale · modified Frankel',
            'Stupnice · modif. Frankel',
          )}
        />
        {frankel.map(([en, c], i) => (
          <g key={i}>
            <rect
              x={360}
              y={170 + i * 21}
              width={260}
              height={18}
              rx={9}
              fill={MUTED}
              opacity={0.14}
            />
            <text className="sim-small" x={370} y={183 + i * 21}>
              {cs ? c : en}
            </text>
          </g>
        ))}
        <Chart
          box={{ x: 10, y: 314, w: 620, h: 110 }}
          title={
            type === 1
              ? e(
                  'Cord compression · type I builds in minutes',
                  'Útlak míchy · typ I nastane během minut',
                )
              : e(
                  'Cord compression · type II builds over weeks to months',
                  'Útlak míchy · typ II narůstá týdny až měsíce',
                )
          }
          range={[0, 1]}
          span={[0, 6]}
          series={[
            {
              f: (x) => discP(type, x) * sev * (type === 1 ? 1 : 0.85),
              color: ORANGE,
            },
          ]}
          cursor={s}
        />
      </Figure>
      <p className="sim-caption">
        {e(
          'Schematic. The amount of compression seen on imaging does not predict the grade in an individual dog; grading is part of a veterinary neurological examination.',
          'Schéma. Míra útlaku na snímku nepředpovídá stupeň postižení u konkrétního psa; stupeň určuje veterinární neurologické vyšetření.',
        )}
      </p>
    </>
  );
}

// ---------------------------------------------------------------- patella
// Patella displacement 0-1 over flexion cycles `c` for grade 0-4.
const flexAt = (c: number) => 0.5 - 0.5 * Math.cos(2 * Math.PI * c);
export const luxAt = (grade: number, c: number) => {
  if (grade <= 1) return 0;
  if (grade >= 3) return 1;
  const u = flexAt(c),
    flexing = Math.sin(2 * Math.PI * c) > 0;
  return flexing ? step(0.55, 0.68, u) : step(0.1, 0.22, u);
};
export function StifleCranial({
  grade,
  lux,
  u,
}: {
  grade: number;
  lux: number;
  u: number;
}) {
  const depth = [1, 0.9, 0.8, 0.6, 0.3][grade],
    ts = grade * 4,
    tub: P = [168 - ts, 224];
  const px = 160 - 38 * lux,
    py = 112 + 34 * u;
  const ghost = grade === 1 ? [122, py] : grade === 3 ? [160, py] : null;
  return (
    <g>
      <Bones
        segs={[
          { a: [160, 10], b: [160, 110], w: 30 },
          { a: [190, 214], b: [186, 306], w: 6 },
          { a: [160, 214], b: [158, 306], w: 22 },
        ]}
        shapes={[
          <path
            key="cond"
            d={smooth([
              [132, 98],
              [188, 98],
              [206, 154],
              [196, 190],
              [124, 190],
              [114, 154],
            ])}
          />,
          <path
            key="tib"
            d={smooth([
              [122, 198],
              [200, 198],
              [194, 216],
              [tub[0] + 8, tub[1] + 6],
              [tub[0] - 4, tub[1] + 8],
              [130, 220],
            ])}
          />,
        ]}
      />
      <rect
        x={148}
        y={116}
        width={24}
        height={62}
        rx={10}
        fill={BONE_EDGE}
        opacity={0.3 * depth}
      />
      <g stroke={BONE_EDGE} strokeWidth={2 + 3 * depth} strokeLinecap="round">
        <line x1={146} y1={118} x2={144} y2={176} />
        <line x1={174} y1={118} x2={176} y2={176} />
      </g>
      <line
        x1={160}
        y1={6}
        x2={tub[0]}
        y2={tub[1]}
        stroke={MUTED}
        strokeDasharray="4 4"
        strokeWidth={1.2}
      />
      <Belly a={[160 - grade * 3, 8]} b={[px, py - 18]} w={20} />
      <line
        x1={px}
        y1={py + 16}
        x2={tub[0]}
        y2={tub[1]}
        stroke={TENDON}
        strokeWidth={6}
        strokeLinecap="round"
      />
      {ghost && (
        <ellipse
          cx={ghost[0]}
          cy={ghost[1]}
          rx={13}
          ry={18}
          fill="none"
          stroke={MINT}
          strokeDasharray="4 3"
          strokeWidth={1.6}
        />
      )}
      <ellipse
        cx={px}
        cy={py}
        rx={13}
        ry={18}
        fill="url(#sim-g-bone)"
        stroke={lux > 0.5 ? ORANGE : BONE_EDGE}
        strokeWidth={2.4}
        filter="url(#sim-f-shadow)"
      />
    </g>
  );
}
export function PatellaSim({ t, e }: SimProps) {
  const [grade, setGrade] = useState(2);
  const c = t * 0.4,
    u = flexAt(c),
    lux = luxAt(grade, c);
  const depth = [1, 0.9, 0.8, 0.6, 0.3][grade];
  const gy = 78 + 32 * depth;
  const pcx = 480 - 92 * lux,
    pcy = lerp(gy - 15, 96, lux);
  const grades: [number, string][] = [
    [0, e('Normal', 'Norma')],
    [1, e('Grade 1', '1. stupeň')],
    [2, e('Grade 2', '2. stupeň')],
    [3, e('Grade 3', '3. stupeň')],
    [4, e('Grade 4', '4. stupeň')],
  ];
  const text = [
    e(
      'The patella glides in the trochlear groove through the whole range of motion.',
      'Čéška klouže ve žlábku trochley v celém rozsahu pohybu.',
    ),
    e(
      'Can be pushed out by hand (dashed) but returns on its own; stays in the groove during movement.',
      'Lze ji vysunout rukou (čárkovaně), ale sama se vrátí; při pohybu zůstává ve žlábku.',
    ),
    e(
      'Slips out medially during flexion and stays out until the stifle is extended again.',
      'Při ohnutí vyklouzne mediálně a zůstane mimo, dokud se koleno znovu nenatáhne.',
    ),
    e(
      'Out of the groove most of the time; can be pushed back by hand (dashed) but slips out again.',
      'Většinu času mimo žlábek; rukou ji lze vrátit (čárkovaně), ale znovu vyklouzne.',
    ),
    e(
      'Permanently out and cannot be replaced; the groove is shallow and the tibial tuberosity displaced.',
      'Trvale mimo a vrátit nejde; žlábek je mělký a drsnatina tibie posunutá.',
    ),
  ][grade];
  return (
    <>
      <Options
        label={e('Grade', 'Stupeň')}
        value={grade}
        items={grades}
        onChange={setGrade}
      />
      <Figure
        h={452}
        label={e(
          'Cranial view of the left stifle with the patella, quadriceps and patellar ligament, an axial view of the trochlear groove and a chart of patellar displacement',
          'Kraniální pohled na levé koleno s čéškou, čtyřhlavým svalem a vazem čéšky, axiální pohled na trochleu a graf posunu čéšky',
        )}
      >
        <Panel
          box={{ x: 10, y: 6, w: 300, h: 320 }}
          title={e('Left stifle · cranial view', 'Levé koleno · kraniálně')}
        />
        <g transform="translate(16 34) scale(0.9)">
          <StifleCranial grade={grade} lux={lux} u={u} />
        </g>
        <text className="sim-tick" x={22} y={318}>
          ← {e('medial', 'mediálně')}
        </text>
        <text className="sim-tick" x={298} y={318} textAnchor="end">
          {e('lateral', 'laterálně')} →
        </text>
        <Callout
          at={[296, 64]}
          to={[165, 88]}
          text={e('quadriceps', 'čtyřhlavý sval')}
          anchor="end"
        />
        <Callout
          at={[296, 196]}
          to={[171, 214]}
          text={e('patellar ligament', 'vaz čéšky')}
          anchor="end"
        />
        <Callout
          at={[296, 262]}
          to={[169 - grade * 3.6, 243]}
          text={e('tibial tuberosity', 'drsnatina tibie')}
          anchor="end"
        />
        <Panel
          box={{ x: 320, y: 6, w: 310, h: 170 }}
          title={e(
            'Trochlear groove · axial view',
            'Žlábek trochley · axiálně',
          )}
        />
        <path
          d={smooth([
            [340, 150],
            [340, 108],
            [372, 84],
            [420, 78],
            [480, gy],
            [540, 78],
            [588, 84],
            [620, 108],
            [620, 150],
          ])}
          fill="url(#sim-g-bone)"
          stroke={BONE_EDGE}
          strokeWidth={2.5}
        />
        <path
          d={smooth(
            [
              [372, 86],
              [420, 80],
              [480, gy + 2],
              [540, 80],
              [588, 86],
            ],
            false,
          )}
          fill="none"
          stroke={CART}
          strokeWidth={3}
        />
        <circle
          cx={pcx}
          cy={pcy}
          r={15}
          fill="url(#sim-g-bone)"
          stroke={lux > 0.5 ? ORANGE : BONE_EDGE}
          strokeWidth={2.4}
          filter="url(#sim-f-shadow)"
        />
        <text className="sim-tick" x={336} y={170}>
          {e('medial ridge', 'mediální hřeben')}
        </text>
        <text className="sim-tick" x={624} y={170} textAnchor="end">
          {e('lateral ridge', 'laterální hřeben')}
        </text>
        <Panel box={{ x: 320, y: 184, w: 310, h: 142 }} />
        <rect
          x={336}
          y={198}
          width={150}
          height={22}
          rx={11}
          fill={lux > 0.5 ? ORANGE : MINT}
          opacity={0.9}
        />
        <text className="sim-pill" x={411} y={213} textAnchor="middle">
          {lux > 0.5
            ? e('luxated medially', 'luxovaná mediálně')
            : e('in the groove', 've žlábku')}
        </text>
        <Gauge
          x={336}
          y={246}
          w={278}
          label={e('Stifle flexion', 'Flexe kolena')}
          value={u}
          color={BLUE}
        />
        <Gauge
          x={336}
          y={282}
          w={278}
          label={e('Groove depth', 'Hloubka žlábku')}
          value={depth}
          color={CART}
        />
        <Chart
          box={{ x: 10, y: 334, w: 620, h: 110 }}
          title={e(
            'Patella displacement over flexion cycles',
            'Posun čéšky během cyklů ohnutí',
          )}
          range={[-0.1, 1.1]}
          span={[c - 2, c]}
          series={[
            {
              f: flexAt,
              color: BLUE,
              width: 1.4,
              label: e('flexion', 'flexe'),
            },
            {
              f: (x) => luxAt(grade, x),
              color: ORANGE,
              label: e('medial shift', 'mediální posun'),
            },
          ]}
          cursor={c}
        />
      </Figure>
      <p className="sim-caption">{text}</p>
    </>
  );
}

// -------------------------------------------------------------------- GDV
// Stomach centreline relative to the cardia (ventral view, x to the dog's
// left = viewer's right). Rotated in 3D about an oblique axis through the
// cardia so the pylorus travels ventrally and ends left and cranial.
const stomach: [number, number, number][] = [
  [0, 0, 14],
  [40, -6, 26],
  [58, 40, 32],
  [32, 90, 30],
  [-36, 96, 24],
  [-76, 62, 15],
  [-86, 46, 10],
];
const AX = (() => {
  const l = Math.hypot(0.5, 1);
  return [0.5 / l, 1 / l, 0];
})();
function turn([x, y]: [number, number], th: number, k: number) {
  const dot = x * AX[0] + y * AX[1];
  const par = [AX[0] * dot, AX[1] * dot],
    perp = [x * k - par[0] * k, y * k - par[1] * k];
  const cross = AX[0] * perp[1] - AX[1] * perp[0]; // z of axis x perp
  return {
    x: par[0] * k + perp[0] * Math.cos(th),
    y: par[1] * k + perp[1] * Math.cos(th),
    z: cross * Math.sin(th),
  };
}
export const gdvAt = (s: number) => {
  const back = 1 - step(9, 10, s);
  return {
    d: step(0, 3, s) * back,
    th: 240 * step(3, 6.5, s) * back,
  };
};
export function StomachView({ d, th }: { d: number; th: number }) {
  const C: P = [232, 116];
  const k = 1 + 0.3 * d,
    rad = deg(th);
  const pts = stomach.map(([x, y, r]) => {
    const q = turn([x, y], rad, k);
    return { p: [C[0] + q.x, C[1] + q.y] as P, z: q.z, r: r * (1 + 0.6 * d) };
  });
  const sample: { p: P; r: number; z: number }[] = [];
  for (let i = 0; i < pts.length - 1; i++)
    for (let j = 0; j < 6; j++) {
      const u = j / 6,
        a = pts[i],
        b = pts[i + 1];
      sample.push({
        p: [lerp(a.p[0], b.p[0], u), lerp(a.p[1], b.p[1], u)],
        r: lerp(a.r, b.r, u) * 0.75,
        z: lerp(a.z, b.z, u),
      });
    }
  const last = pts[pts.length - 1];
  sample.push({ p: last.p, r: last.r * 0.75, z: last.z });
  // Outline of the tube: offset each sample along its normal by k * r.
  const band = (k: number) => {
    const side = (sign: number) =>
      sample.map((q, i) => {
        const a = sample[Math.max(0, i - 1)].p,
          b = sample[Math.min(sample.length - 1, i + 1)].p;
        const tx = b[0] - a[0],
          ty = b[1] - a[1],
          l = Math.hypot(tx, ty) || 1;
        return [
          q.p[0] - (ty / l) * q.r * k * sign,
          q.p[1] + (tx / l) * q.r * k * sign,
        ] as P;
      });
    return smooth([...side(1), ...side(-1).reverse()]);
  };
  const sp = turn([76, 46], rad, k);
  const spleen: P = [C[0] + sp.x, C[1] + sp.y];
  const pyl = pts[pts.length - 2].p;
  const behind = sp.z < 0;
  const vena = 10 * (1 - 0.6 * d);
  const spleenEl = (
    <ellipse
      cx={spleen[0]}
      cy={spleen[1]}
      rx={10}
      ry={34}
      transform={`rotate(${-20 + th * 0.6} ${spleen[0]} ${spleen[1]})`}
      fill="#8c2f3c"
      stroke="#4f1720"
      strokeWidth={1.2}
      opacity={behind ? 0.6 : 1}
    />
  );
  return (
    <g>
      <path
        d="M70,40 Q60,140 92,210 M330,40 Q340,140 308,210 M92,210 Q150,170 200,146 Q250,170 308,210"
        fill="none"
        stroke={BONE_EDGE}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path
        d="M78,90 Q200,40 322,90 L302,128 Q200,100 98,128 Z"
        fill="url(#sim-g-liver)"
        opacity={0.9}
      />
      <path
        d="M76,88 Q200,36 324,88"
        fill="none"
        stroke="url(#sim-g-muscle)"
        strokeWidth={4}
      />
      <line
        x1={176}
        y1={20}
        x2={176}
        y2={318}
        stroke={VEIN}
        strokeWidth={vena}
        strokeLinecap="round"
        opacity={0.85}
      />
      <path
        d={`M228,14 L${C[0]},${C[1]}`}
        stroke="#c97a76"
        strokeWidth={9}
        strokeLinecap="round"
      />
      {behind && spleenEl}
      <path
        d={smooth(
          [pyl, [pyl[0] - 10, pyl[1] + 40], [104, 210], [98, 300]],
          false,
        )}
        fill="none"
        stroke="#d8968c"
        strokeWidth={10}
        strokeLinecap="round"
      />
      <g>
        <path
          d={band(1)}
          fill="#d98c84"
          stroke="#7d3a35"
          strokeWidth={1.8}
          filter="url(#sim-f-shadow)"
        />
        <path d={band(0.45)} fill="#fff" opacity={0.1 + 0.3 * d} />
      </g>
      {!behind && spleenEl}
      <circle cx={pyl[0]} cy={pyl[1]} r={5} fill={MINT} />
      <circle cx={C[0]} cy={C[1]} r={5} fill={NERVE} />
    </g>
  );
}
export function GdvSim({ t, e, playing, onManual }: SimProps) {
  const [manual, setManual] = useState(0);
  const s = playing ? t % 10 : manual;
  const { d, th } = gdvAt(s);
  const ret = 1 - 0.65 * d;
  const C: P = [232, 116];
  const k = 1 + 0.3 * d;
  const q = turn([-76, 62], deg(th), k);
  const pyl: P = [C[0] + q.x, C[1] + q.y];
  return (
    <>
      <Slider
        label={e('Stage', 'Fáze')}
        shown={`${Math.round(th)}°`}
        value={manual}
        min={0}
        max={8}
        step={0.1}
        onChange={(v) => {
          setManual(v);
          onManual();
        }}
      />
      <Figure
        h={454}
        label={e(
          'Ventral view of the abdomen with the stomach dilating and rotating, the spleen dragged along and the caudal vena cava narrowing, with gauges and a time chart',
          'Ventrální pohled do břicha: žaludek se rozpíná a otáčí, slezina se táhne s ním a kaudální dutá žíla se zužuje; ukazatele a časový graf',
        )}
      >
        <Panel
          box={{ x: 10, y: 6, w: 380, h: 330 }}
          title={e(
            'Abdomen · ventral view, cranial up',
            'Břicho · ventrálně, kraniálně nahoře',
          )}
        />
        <text className="sim-label" x={24} y={46}>
          R
        </text>
        <text className="sim-label" x={376} y={46} textAnchor="end">
          L
        </text>
        <g transform="translate(0 10)">
          <StomachView d={d} th={th} />
        </g>
        <Callout
          at={[60, 300]}
          to={[176, 300]}
          text={e('caudal vena cava', 'kaudální dutá žíla')}
          anchor="start"
        />
        <Callout
          at={[352, 124]}
          to={[C[0] + 4, C[1] + 10]}
          text={e('cardia', 'kardie')}
          anchor="start"
        />
        <Callout
          at={[60, 236]}
          to={[pyl[0] - 4, pyl[1] + 10]}
          text={e('pylorus', 'pylorus')}
          anchor="end"
        />
        <Callout
          at={[60, 84]}
          to={[110, 106]}
          text={e('liver', 'játra')}
          anchor="end"
        />
        <Panel
          box={{ x: 400, y: 6, w: 230, h: 330 }}
          title={e('What it does', 'Co způsobuje')}
        />
        <text className="sim-value" x={416} y={62}>
          {Math.round(th)}°
        </text>
        <text className="sim-small" x={476} y={62}>
          {e('rotation', 'otočení')}
        </text>
        <Gauge
          x={416}
          y={92}
          w={198}
          label={e('Gas distension', 'Rozepnutí plynem')}
          value={d}
          color={ORANGE}
        />
        <Gauge
          x={416}
          y={128}
          w={198}
          label={e('Venous return to the heart', 'Návrat krve k srdci')}
          value={ret}
          color={VEIN}
        />
        <Gauge
          x={416}
          y={164}
          w={198}
          label={e('Room for the diaphragm', 'Prostor pro bránici')}
          value={1 - 0.5 * d}
          color={MINT}
        />
        <Gauge
          x={416}
          y={200}
          w={198}
          label={e('Gastric wall blood flow', 'Prokrvení stěny žaludku')}
          value={1 - 0.6 * d - 0.25 * (th / 240)}
          color={RED}
        />
        <rect
          x={416}
          y={252}
          width={198}
          height={66}
          rx={10}
          fill={ORANGE}
          opacity={0.18}
        />
        <text className="sim-label" x={426} y={274}>
          {e('Emergency', 'Akutní stav')}
        </text>
        <text className="sim-small" x={426} y={292}>
          {e('A dog suspected of GDV', 'Pes s podezřením na GDV')}
        </text>
        <text className="sim-small" x={426} y={308}>
          {e('needs a vet immediately.', 'patří ihned k veterináři.')}
        </text>
        <Chart
          box={{ x: 10, y: 344, w: 620, h: 102 }}
          title={e(
            'Sequence: dilatation, then volvulus',
            'Průběh: dilatace, potom volvulus',
          )}
          range={[0, 1.05]}
          span={[0, 10]}
          series={[
            {
              f: (x) => gdvAt(x).d,
              color: ORANGE,
              label: e('distension', 'rozepnutí'),
            },
            {
              f: (x) => gdvAt(x).th / 240,
              color: MINT,
              label: e('rotation', 'otočení'),
            },
          ]}
          cursor={s}
        />
      </Figure>
      <p className="sim-caption">
        {e(
          'Schematic: real organs overlap in depth; the pylorus (green dot) moves from the right ventrally to the left, the spleen follows the greater curvature. Viewed with the dog on its back from the tail, the turn is clockwise.',
          'Schéma: skutečné orgány se překrývají do hloubky; pylorus (zelený bod) se přesouvá zprava ventrálně doleva a slezina sleduje velké zakřivení. Při pohledu od ocasu na psa na zádech je otočení po směru hodinových ručiček.',
        )}
      </p>
    </>
  );
}

// ------------------------------------------------------------------- MMVD
export function MmvdSim({ t, e }: SimProps) {
  const [sev, setSev] = useState(0.6);
  const c = cardiac(110);
  const span = 2,
    now = t % span,
    x = now % c.T;
  const at = (fn: (x: number) => number) => (s: number) => fn(s % c.T);
  const la = (x: number) =>
    c.la(x) + 6 * sev + 26 * sev * bump(x, c.ts - 0.02, 0.06);
  const murmur = (x: number) =>
    sev *
    0.55 *
    clamp((x - 0.035) / 0.01) *
    clamp((c.ts - x) / 0.01) *
    Math.sin(2 * Math.PI * 173 * x) *
    (0.6 + 0.4 * Math.sin(2 * Math.PI * 31 * x + 1));
  const pcg = (x: number) => c.pcg(x) + murmur(x);
  return (
    <>
      <Slider
        label={e('Severity', 'Závažnost')}
        shown={`${Math.round(sev * 100)} %`}
        value={sev}
        min={0}
        max={1}
        step={0.05}
        onChange={setSev}
      />
      <Figure
        h={440}
        label={e(
          'Left atrial and ventricular pressure with a growing v wave, a phonocardiogram with a systolic murmur, and a four-chamber heart with mitral backflow',
          'Tlak v levé síni a komoře s narůstající vlnou v, fonokardiogram se systolickým šelestem a čtyřdutinové srdce se zpětným tokem přes mitrální chlopeň',
        )}
      >
        <Chart
          box={{ x: 10, y: 6, w: 410, h: 196 }}
          title={e('Pressure · mmHg', 'Tlak · mmHg')}
          range={[0, 130]}
          span={[0, span]}
          ticks={[0, 40, 80, 120]}
          series={[
            { f: at(c.ao), color: RED, label: 'aorta' },
            { f: at(c.lv), color: BLUE, label: e('LV', 'LK') },
            { f: at(la), color: ORANGE, label: e('LA', 'LS') },
          ]}
          cursor={now}
        />
        <Chart
          box={{ x: 10, y: 210, w: 410, h: 114 }}
          title={e(
            'Heart sounds · systolic murmur',
            'Ozvy · systolický šelest',
          )}
          range={[-1.1, 1.1]}
          span={[0, span]}
          series={[{ f: at(pcg), color: '#8fa1b0', width: 1.1, n: 1400 }]}
          cursor={now}
        />
        <Panel
          box={{ x: 430, y: 6, w: 200, h: 318 }}
          title={e('Four-chamber view', 'Čtyřdutinový pohled')}
        />
        <g transform="translate(430 56)">
          <HeartDrawing x={x} c={c} t={t} mmvd={sev} />
        </g>
        <text className="sim-small" x={444} y={306}>
          {x > 0.01 && x < c.ts && sev > 0.05
            ? e('systole: backflow into LA', 'systola: zpětný tok do LS')
            : e('diastole: filling', 'diastola: plnění')}
        </text>
        <Panel box={{ x: 10, y: 332, w: 620, h: 100 }} />
        <Gauge
          x={26}
          y={356}
          w={180}
          label={e('Leaflet thickening', 'Ztluštění cípů')}
          value={sev}
          color={TENDON}
        />
        <Gauge
          x={226}
          y={356}
          w={180}
          label={e('Backflow per beat', 'Zpětný tok za stah')}
          value={sev ** 1.3}
          color={ORANGE}
        />
        <Gauge
          x={426}
          y={356}
          w={190}
          label={e('Left atrial size', 'Velikost levé síně')}
          value={0.35 + 0.6 * sev}
          color={RED}
        />
        <text className="sim-tick" x={26} y={410}>
          {e(
            'Murmur loudest over the left apex, 5th intercostal space (mitral area). ACVIM stages A-D describe progression.',
            'Šelest nejhlasitější vlevo nad hrotem, 5. mezižebří (mitrální oblast). Stadia ACVIM A-D popisují průběh.',
          )}
        </text>
      </Figure>
    </>
  );
}

// --------------------------------------------------------------- fracture
const phases: [string, string, number, number, string][] = [
  ['Haematoma', 'Hematom', 0, 1, RED],
  ['Soft callus', 'Měkký svalek', 1, 3, CART],
  ['Hard callus', 'Tvrdý svalek', 3, 12, BONE],
  ['Remodelling', 'Remodelace', 12, 16, MINT],
];
export function BoneHealing({ w }: { w: number }) {
  const haem = clamp(1 - w / 2.5),
    soft = clamp(w / 1.5) * (1 - clamp((w - 3) / 6)),
    hard = clamp((w - 2.5) / 6),
    rem = clamp((w - 10) / 6),
    gap = 1 - clamp((w - 6) / 8);
  const callus = (k: number) =>
    mirrored(
      [
        [-64, 0],
        [-36, 24 + 14 * k],
        [0, 30 + 16 * k],
        [36, 24 + 14 * k],
        [64, 0],
      ],
      [320, 90],
      'y',
    );
  return (
    <g>
      <Bones
        segs={[
          { a: [50, 90], b: [314, 90], w: 40 },
          { a: [326, 90], b: [590, 90], w: 40 },
        ]}
      />
      <g stroke="#d9b98a" strokeWidth={14} strokeLinecap="round">
        <line x1={60} y1={90} x2={306} y2={90} />
        <line x1={334} y1={90} x2={580} y2={90} />
      </g>
      <ellipse
        cx={320}
        cy={90}
        rx={26}
        ry={34}
        fill={RED}
        opacity={0.7 * haem}
      />
      <path
        d={callus(clamp(w / 2))}
        fill={CART}
        stroke="#5b8ea3"
        strokeWidth={1.2}
        opacity={0.85 * soft}
      />
      <path
        d={callus(1 - 0.85 * rem)}
        fill="url(#sim-g-bone)"
        stroke={BONE_EDGE}
        strokeWidth={1.2}
        opacity={hard}
      />
      <g fill={BONE_EDGE} opacity={hard * (1 - rem) * 0.6}>
        {[-30, -14, 2, 18, 32].map((dx, i) => (
          <circle key={i} cx={320 + dx} cy={64 + (i % 2) * 52} r={2} />
        ))}
      </g>
      <line
        x1={320}
        y1={68}
        x2={320}
        y2={112}
        stroke="#6d5a3c"
        strokeWidth={3}
        opacity={gap}
      />
    </g>
  );
}
// Distal bone end with a Salter-Harris fracture line, type 1-5.
export function SalterHarris({
  type,
  x0 = 420,
}: {
  type: number;
  x0?: number;
}) {
  const X = (x: number) => x0 + x;
  const lines: Record<number, string> = {
    1: `M${X(0)},386 L${X(100)},386`,
    2: `M${X(0)},386 L${X(70)},386 L${X(88)},330`,
    3: `M${X(50)},386 L${X(100)},386 M${X(50)},386 L${X(50)},440`,
    4: `M${X(62)},318 L${X(56)},386 L${X(52)},440`,
    5: `M${X(4)},386 L${X(96)},386`,
  };
  return (
    <g>
      <Bones
        shapes={[
          <path
            key="m"
            d={`M${X(10)},286 L${X(90)},286 L${X(100)},380 L${X(0)},380 Z`}
          />,
          <path
            key="e"
            d={`M${X(0)},392 L${X(100)},392 Q${X(104)},446 ${X(50)},448 Q${X(-4)},446 ${X(0)},392 Z`}
          />,
        ]}
      />
      <rect
        x={X(0)}
        y={type === 5 ? 383 : 380}
        width={100}
        height={type === 5 ? 6 : 12}
        fill={CART}
      />
      <path
        d={lines[type]}
        fill="none"
        stroke={RED}
        strokeWidth={type === 5 ? 6 : 3}
        strokeDasharray={type === 5 ? '3 3' : undefined}
        strokeLinecap="round"
        filter="url(#sim-f-glow)"
      />
    </g>
  );
}
export function FractureSim({ t, e, cs, playing, onManual }: SimProps) {
  const [manual, setManual] = useState(2);
  const [sh, setSh] = useState(2);
  const w = playing ? (t * 1.2) % 17 : manual;
  const ph = phases.findIndex((p) => w < p[3]);
  const cur = ph < 0 ? 3 : ph;
  const WX = (x: number) => 30 + (clamp(x, 0, 16) / 16) * 580;
  const tissue = w < 1.5 ? 0 : w < 4 ? 1 : 2;
  const shText = [
    '',
    e('I · through the physis', 'I · přímo fyzou'),
    e('II · physis and metaphysis', 'II · fyzou a metafýzou'),
    e('III · physis and epiphysis', 'III · fyzou a epifýzou'),
    e('IV · across all three', 'IV · přes všechny tři'),
    e('V · crush of the physis', 'V · rozdrcení fyzy'),
  ];
  return (
    <>
      <Slider
        label={e('Time after fracture', 'Čas od zlomeniny')}
        shown={`${w.toFixed(1)} ${e('weeks', 'týdnů')}`}
        value={Number(w.toFixed(1))}
        min={0}
        max={16}
        step={0.5}
        onChange={(v) => {
          setManual(v);
          onManual();
        }}
      />
      <Options
        label="Salter-Harris"
        value={sh}
        items={[1, 2, 3, 4, 5].map((n) => [
          n,
          ['I', 'II', 'III', 'IV', 'V'][n - 1],
        ])}
        onChange={setSh}
      />
      <Figure
        h={470}
        label={e(
          'A long bone fracture healing through haematoma, soft and hard callus and remodelling, a timeline, the strain each tissue tolerates and a Salter-Harris growth-plate fracture',
          'Hojení zlomeniny dlouhé kosti přes hematom, měkký a tvrdý svalek a remodelaci, časová osa, deformace snesená tkáněmi a zlomenina fyzy podle Saltera a Harrise',
        )}
      >
        <Panel
          box={{ x: 10, y: 6, w: 620, h: 170 }}
          title={`${e('Diaphysis', 'Diafýza')} · ${phases[cur][cs ? 1 : 0]}`}
        />
        <g transform="translate(0 6)">
          <BoneHealing w={w} />
        </g>
        <Callout
          at={[200, 160]}
          to={[260, 112]}
          text={e('cortex', 'kortikalis')}
          anchor="end"
        />
        <Callout
          at={[460, 160]}
          to={[420, 96]}
          text={e('medullary cavity', 'dřeňová dutina')}
          anchor="start"
        />
        <Panel box={{ x: 10, y: 182, w: 620, h: 66 }} />
        {phases.map(([en, c, a, b, col], i) => (
          <g key={en}>
            <rect
              x={WX(a)}
              y={204}
              width={WX(b) - WX(a) - 2}
              height={12}
              rx={7}
              fill={col}
              opacity={i === cur ? 0.95 : 0.35}
            />
            <text
              className="sim-tick"
              x={i ? (WX(a) + WX(b)) / 2 : WX(a)}
              y={i ? 230 : 242}
              textAnchor={i ? 'middle' : 'start'}
            >
              {cs ? c : en}
            </text>
          </g>
        ))}
        {[0, 4, 8, 12, 16].map((x) => (
          <text
            key={x}
            className="sim-tick"
            x={WX(x)}
            y={198}
            textAnchor="middle"
          >
            {x === 16 ? `${x} ${e('wk', 'týd.')}` : x}
          </text>
        ))}
        <line
          x1={WX(w)}
          x2={WX(w)}
          y1={200}
          y2={220}
          stroke={MINT}
          strokeWidth={2.5}
        />
        <Panel
          box={{ x: 10, y: 256, w: 300, h: 208 }}
          title={e(
            'Strain tolerated · log scale',
            'Snesená deformace · log. škála',
          )}
        />
        {(
          [
            [e('Granulation tissue', 'Granulační tkáň'), 100, '#e7a09a'],
            [e('Cartilage', 'Chrupavka'), 10, CART],
            [e('Bone', 'Kost'), 2, BONE],
          ] as [string, number, string][]
        ).map(([label, v, col], i) => (
          <g key={label}>
            <text className="sim-small" x={26} y={292 + i * 52}>
              {label} · {v} %
            </text>
            <rect
              x={26}
              y={300 + i * 52}
              width={(Math.log10(v * 10) / 3) * 268}
              height={14}
              rx={7}
              fill={col}
              opacity={i === tissue ? 0.95 : 0.4}
              stroke={i === tissue ? MINT : 'none'}
              strokeWidth={2}
            />
          </g>
        ))}
        <text className="sim-tick" x={26} y={452}>
          {e('Perren strain theory', 'Perrenova teorie deformace')}
        </text>
        <Panel
          box={{ x: 320, y: 256, w: 310, h: 208 }}
          title={`Salter-Harris · ${shText[sh]}`}
        />
        <SalterHarris type={sh} />
        <g className="sim-tick">
          <text x={530} y={300}>
            {e('metaphysis', 'metafýza')}
          </text>
          <text x={530} y={390}>
            {e('physis', 'fyza')}
          </text>
          <text x={530} y={430}>
            {e('epiphysis', 'epifýza')}
          </text>
        </g>
      </Figure>
      <p className="sim-caption">
        {e(
          'Schematic timeline for secondary (callus) healing; real times depend on age, the bone, the soft tissues and stability.',
          'Schematická časová osa sekundárního hojení (přes svalek); skutečná doba závisí na věku, kosti, měkkých tkáních a stabilitě.',
        )}
      </p>
    </>
  );
}
