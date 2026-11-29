'use client';
// Still illustrations for the condition articles, drawn with the simulation
// kit. A section names one by key; "at:shoulder+elbow" marks body regions
// on a dog outline.
import type { ReactNode } from 'react';
import {
  BONE_EDGE,
  CART,
  NERVE,
  ORANGE,
  RED,
  TENDON,
  cardiac,
  smooth,
  Bones,
  Callout,
  HeartDrawing,
  Panel,
  type E,
  type P,
} from './sim-kit';
import {
  BoneHealing,
  DiscSection,
  DogSide,
  DogTop,
  HipDrawing,
  SalterHarris,
  SpineStrip,
  StifleCranial,
  StomachView,
  hipGeom,
} from './sim-clinical';

type Fig = { h: number; caption: [string, string]; draw: (e: E) => ReactNode };
const half = (i: number) => ({ x: 10 + i * 315, y: 6, w: 305 });
const third = (i: number) => ({ x: 10 + i * 210, y: 6, w: 200 });

// Region marks in DogSide coordinates (dog facing right, 300 x 170).
export const marks: Record<string, [P, string, string]> = {
  shoulder: [[198, 78], 'shoulder', 'rameno'],
  elbow: [[188, 120], 'elbow', 'loket'],
  forearm: [[191, 140], 'forearm', 'předloktí'],
  carpus: [[192, 157], 'carpus', 'zápěstí'],
  thigh: [[83, 98], 'thigh', 'stehno'],
  groin: [
    [101, 105],
    'groin and medial thigh',
    'třísla a vnitřní strana stehna',
  ],
  hock: [[72, 150], 'hock', 'hlezno'],
  neck: [[220, 50], 'neck', 'krk'],
  larynx: [[237, 62], 'throat and larynx', 'hrdlo a hrtan'],
  thyroid: [[231, 64], 'thyroid region', 'oblast štítné žlázy'],
  head: [[262, 29], 'head', 'hlava'],
  mouth: [[283, 45], 'mouth', 'tlama'],
  abdomen: [[136, 98], 'abdomen', 'břicho'],
  kidney: [[115, 76], 'kidney region', 'oblast ledvin'],
};

function OAJoint({ mode }: { mode: 'normal' | 'oa' | 'ocd' }) {
  const oa = mode === 'oa';
  return (
    <g>
      <path
        d="M40,60 C10,100 10,150 40,190 M260,60 C290,100 290,150 260,190"
        fill="none"
        stroke={oa ? '#c98a7a' : TENDON}
        strokeWidth={oa ? 9 : 4}
        strokeLinecap="round"
      />
      <path
        d="M44,96 Q150,150 256,96 L256,150 Q150,128 44,150 Z"
        fill={CART}
        opacity={0.25}
      />
      <Bones
        shapes={[
          <path key="u" d="M50,0 L250,0 L252,92 Q150,142 48,92 Z" />,
          <path key="l" d="M48,152 Q150,128 252,152 L250,230 L50,230 Z" />,
          ...(oa
            ? [
                <circle key="o1" cx={46} cy={98} r={8} />,
                <circle key="o2" cx={254} cy={98} r={8} />,
                <circle key="o3" cx={46} cy={152} r={7} />,
                <circle key="o4" cx={254} cy={152} r={7} />,
              ]
            : []),
        ]}
      />
      {oa && (
        <path
          d="M52,88 Q150,136 248,88"
          fill="none"
          stroke="#fff"
          strokeOpacity={0.55}
          strokeWidth={6}
        />
      )}
      <path
        d="M50,93 Q150,143 250,93"
        fill="none"
        stroke={CART}
        strokeWidth={oa ? 3 : 7}
        strokeDasharray={oa ? '18 10' : undefined}
      />
      <path
        d="M50,151 Q150,127 250,151"
        fill="none"
        stroke={CART}
        strokeWidth={oa ? 3 : 7}
        strokeDasharray={oa ? '14 12' : undefined}
      />
      {mode === 'ocd' && (
        <>
          <path
            d="M120,124 Q150,134 178,122"
            fill="none"
            stroke={CART}
            strokeWidth={14}
          />
          <path
            d="M128,128 L152,140 L170,126"
            fill="none"
            stroke={RED}
            strokeWidth={2.5}
          />
          <circle cx={208} cy={134} r={6} fill={CART} stroke="#5b8ea3" />
        </>
      )}
    </g>
  );
}
function Cruciate({ torn }: { torn: boolean }) {
  const dx = torn ? 14 : 0;
  return (
    <g>
      <Bones
        segs={[
          { a: [100, 0], b: [138, 90], w: 34 },
          { a: [160 + dx, 168], b: [168 + dx, 226], w: 30 },
        ]}
        shapes={[
          <circle key="c" cx={146} cy={108} r={38} />,
          <path
            key="t"
            d={`M${104 + dx},152 L${214 + dx},138 L${216 + dx},160 L${204 + dx},186 L${128 + dx},182 Z`}
          />,
        ]}
      />
      <ellipse
        cx={196}
        cy={78}
        rx={11}
        ry={18}
        fill="url(#sim-g-bone)"
        stroke={BONE_EDGE}
        strokeWidth={2}
      />
      <line
        x1={200}
        y1={94}
        x2={208 + dx}
        y2={176}
        stroke={TENDON}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <line
        x1={162}
        y1={110}
        x2={124 + dx}
        y2={146}
        stroke={TENDON}
        strokeWidth={5}
        opacity={0.6}
      />
      {torn ? (
        <g stroke={ORANGE} strokeWidth={6} strokeLinecap="round">
          <line x1={134} y1={104} x2={148} y2={116} />
          <line x1={184 + dx} y1={142} x2={172 + dx} y2={130} />
        </g>
      ) : (
        <line
          x1={134}
          y1={104}
          x2={186}
          y2={144}
          stroke={NERVE}
          strokeWidth={6}
          strokeLinecap="round"
          filter="url(#sim-f-glow)"
        />
      )}
      {torn && (
        <line
          x1={150}
          y1={206}
          x2={214}
          y2={206}
          stroke={RED}
          strokeWidth={3}
          markerEnd="url(#sim-m-r)"
        />
      )}
    </g>
  );
}
function Ring({
  c,
  R,
  r,
  label,
}: {
  c: P;
  R: number;
  r: number;
  label: string;
}) {
  return (
    <g>
      <path
        d={`M${c[0] - R},${c[1]} a${R},${R} 0 1,0 ${2 * R},0 a${R},${R} 0 1,0 ${-2 * R},0 M${c[0] - r},${c[1]} a${r},${r} 0 1,1 ${2 * r},0 a${r},${r} 0 1,1 ${-2 * r},0`}
        fill="url(#sim-g-myo)"
        fillRule="evenodd"
        stroke="#5e1d1a"
        strokeWidth={1.5}
        filter="url(#sim-f-shadow)"
      />
      <circle cx={c[0]} cy={c[1]} r={r} fill="url(#sim-g-art)" opacity={0.85} />
      <text className="sim-small" x={c[0]} y={212} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}
function Skin({ lipoma, e }: { lipoma: boolean; e: E }) {
  const layers: [number, number, string, string][] = [
    [40, 52, '#e9c2a6', e('epidermis', 'pokožka')],
    [52, 100, '#e3a98c', e('dermis', 'škára')],
    [100, 150, '#f1d8a8', e('subcutis (fat)', 'podkoží (tuk)')],
    [150, 156, TENDON, e('fascia', 'fascie')],
    [156, 212, '#b44a42', e('muscle', 'sval')],
  ];
  return (
    <g>
      {layers.map(([a, b, col, label]) => (
        <g key={label}>
          <rect x={150} y={a} width={470} height={b - a} fill={col} />
          <text
            className="sim-small"
            x={140}
            y={(a + b) / 2 + 4}
            textAnchor="end"
          >
            {label}
          </text>
        </g>
      ))}
      <rect x={150} y={156} width={470} height={56} fill="url(#sim-p-fibres)" />
      {[60, 72, 84].map((y) => (
        <path
          key={y}
          d={`M150,${y} q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t30,0`}
          fill="none"
          stroke="#b97b62"
          strokeWidth={1}
        />
      ))}
      {!lipoma && (
        <>
          <rect x={360} y={38} width={46} height={64} fill="#f4dcd3" />
          {[366, 376, 386, 396].map((x) => (
            <line key={x} x1={x} y1={40} x2={x} y2={100} stroke="#d9b3a6" />
          ))}
          <g stroke={ORANGE} strokeWidth={2} strokeDasharray="4 3">
            <line x1={370} y1={102} x2={364} y2={150} />
            <line x1={384} y1={102} x2={384} y2={150} />
            <line x1={398} y1={102} x2={404} y2={150} />
          </g>
          <Callout
            at={[520, 26]}
            to={[400, 50]}
            text={e('scar', 'jizva')}
            anchor="start"
          />
          <Callout
            at={[460, 236]}
            to={[404, 140]}
            text={e('adhesion to fascia', 'srůst s fascií')}
            anchor="start"
          />
        </>
      )}
      {lipoma && (
        <>
          <path
            d={smooth([
              [300, 124],
              [330, 102],
              [380, 98],
              [430, 104],
              [458, 124],
              [430, 146],
              [380, 150],
              [330, 146],
            ])}
            fill="#f6e3b0"
            stroke="#c9a65a"
            strokeWidth={1.5}
          />
          <g fill="none" stroke="#d9bd78">
            <circle cx={350} cy={122} r={10} />
            <circle cx={380} cy={118} r={11} />
            <circle cx={412} cy={124} r={10} />
          </g>
          <Callout
            at={[540, 26]}
            to={[430, 108]}
            text={e('lipoma', 'lipom')}
            anchor="start"
          />
        </>
      )}
    </g>
  );
}
function RabbitTeeth({ over }: { over: boolean }) {
  return (
    <g>
      <path
        d={smooth([
          [20, 70],
          [80, 40],
          [170, 40],
          [232, 66],
          [246, 96],
          [200, 106],
          [60, 108],
        ])}
        fill="url(#sim-g-bone)"
        stroke={BONE_EDGE}
        strokeWidth={2}
      />
      <path
        d={smooth([
          [40, 134],
          [120, 128],
          [214, 126],
          [232, 150],
          [190, 176],
          [60, 172],
        ])}
        fill="url(#sim-g-bone)"
        stroke={BONE_EDGE}
        strokeWidth={2}
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect
            x={70 + i * 20}
            y={104}
            width={16}
            height={12}
            rx={2}
            fill="#fffbea"
            stroke={BONE_EDGE}
          />
          <rect
            x={70 + i * 20}
            y={118}
            width={16}
            height={12}
            rx={2}
            fill="#fffbea"
            stroke={BONE_EDGE}
          />
          {over && i % 2 === 0 && (
            <path d={`M${74 + i * 20},116 l4,8 l4,-8`} fill={RED} />
          )}
        </g>
      ))}
      <path
        d={over ? 'M226,92 Q252,150 214,176' : 'M226,92 Q240,114 232,124'}
        fill="none"
        stroke="#fffbea"
        strokeWidth={9}
        strokeLinecap="round"
      />
      <path
        d={over ? 'M222,134 Q262,96 266,40' : 'M222,134 Q232,128 236,120'}
        fill="none"
        stroke="#f4eccf"
        strokeWidth={8}
        strokeLinecap="round"
      />
    </g>
  );
}

const figures: Record<string, Fig> = {
  'hip-compare': {
    h: 250,
    caption: [
      'Ventrodorsal hips: normal (left) and dysplastic with subluxation and osteophytes (right). Lines show the Norberg angle.',
      'Kyčle ventrodorzálně: normální (vlevo) a dysplastické se subluxací a osteofyty (vpravo). Čáry ukazují Norbergův úhel.',
    ],
    draw: (e) =>
      [
        [0, 0, e('Normal', 'Norma')],
        [0.9, 2, e('Dysplastic', 'Dysplastický')],
      ].map(([lax, oa, title], i) => (
        <g key={i}>
          <Panel
            box={{ ...half(i), h: 238 }}
            title={`${title} · ${Math.round(hipGeom(lax as number).angle)}°`}
          />
          <g transform={`translate(${half(i).x + 8} 26) scale(0.72)`}>
            <HipDrawing lax={lax as number} oa={oa as number} />
          </g>
        </g>
      )),
  },
  'hip-oa': {
    h: 250,
    caption: [
      'Normal hip (left) and a collapsed, remodelled femoral head (right).',
      'Normální kyčel (vlevo) a zhroucená, přestavěná hlavice femuru (vpravo).',
    ],
    draw: (e) =>
      [
        [0, 0, e('Normal', 'Norma')],
        [0.35, 3, e('Remodelled head', 'Přestavěná hlavice')],
      ].map(([lax, oa, title], i) => (
        <g key={i}>
          <Panel box={{ ...half(i), h: 238 }} title={title as string} />
          <g transform={`translate(${half(i).x + 8} 26) scale(0.72)`}>
            <HipDrawing lax={lax as number} oa={oa as number} lines={false} />
          </g>
        </g>
      )),
  },
  'hip-luxation': {
    h: 250,
    caption: [
      'Normal hip (left) and a luxated hip with the femoral head outside the acetabulum (right), schematic.',
      'Normální kyčel (vlevo) a luxovaná kyčel s hlavicí mimo acetabulum (vpravo), schéma.',
    ],
    draw: (e) =>
      [
        [0, e('Normal', 'Norma')],
        [2.6, e('Luxated', 'Luxace')],
      ].map(([lax, title], i) => (
        <g key={i}>
          <Panel box={{ ...half(i), h: 238 }} title={title as string} />
          <g transform={`translate(${half(i).x + 8} 26) scale(0.72)`}>
            <HipDrawing lax={lax as number} oa={0} lines={false} />
          </g>
        </g>
      )),
  },
  'oa-joint': {
    h: 280,
    caption: [
      'A synovial joint: healthy (left) and osteoarthritic (right) with thin, worn cartilage, dense bone beneath it, marginal osteophytes and a thickened, inflamed capsule.',
      'Synoviální kloub: zdravý (vlevo) a osteoartrotický (vpravo) s tenkou opotřebovanou chrupavkou, zhuštěnou kostí pod ní, osteofyty na okrajích a zesíleným zaníceným pouzdrem.',
    ],
    draw: (e) => (
      <>
        {(['normal', 'oa'] as const).map((m, i) => (
          <g key={m}>
            <Panel
              box={{ ...half(i), h: 268 }}
              title={
                m === 'oa'
                  ? e('Osteoarthritis', 'Osteoartróza')
                  : e('Healthy joint', 'Zdravý kloub')
              }
            />
            <g transform={`translate(${half(i).x + 2} 30)`}>
              <OAJoint mode={m} />
            </g>
          </g>
        ))}
        <Callout
          at={[180, 128]}
          to={[160, 140]}
          text={e('cartilage', 'chrupavka')}
          anchor="start"
        />
        <Callout
          at={[318, 70]}
          to={[331, 126]}
          text={e('capsule', 'pouzdro')}
          anchor="start"
        />
        <Callout
          at={[600, 230]}
          to={[575, 182]}
          text={e('osteophyte', 'osteofyt')}
          anchor="end"
        />
      </>
    ),
  },
  'ocd-joint': {
    h: 280,
    caption: [
      'Osteochondrosis: a thickened patch of cartilage has died and lifted as a flap (red line); a loose fragment floats in the joint.',
      'Osteochondróza: ztluštělá část chrupavky odumřela a odchlípla se jako šupina (červená čára); v kloubu plave volný úlomek.',
    ],
    draw: (e) =>
      (['normal', 'ocd'] as const).map((m, i) => (
        <g key={m}>
          <Panel
            box={{ ...half(i), h: 268 }}
            title={
              m === 'ocd'
                ? e('Cartilage flap (OCD)', 'Chrupavčitá šupina (OCD)')
                : e('Healthy joint', 'Zdravý kloub')
            }
          />
          <g transform={`translate(${half(i).x + 2} 30)`}>
            <OAJoint mode={m} />
          </g>
        </g>
      )),
  },
  crcl: {
    h: 270,
    caption: [
      'Left stifle from the side, cranial to the right. The cranial cruciate ligament (yellow) runs from the caudal femoral condyle to the cranial tibia; once torn, the tibia slides cranially under load (red arrow).',
      'Levé koleno z boku, kraniálně vpravo. Přední zkřížený vaz (žlutě) vede od kaudální části kondylu femuru ke kraniální části tibie; po přetržení tibie při zatížení klouže kraniálně (červená šipka).',
    ],
    draw: (e) =>
      [false, true].map((torn, i) => (
        <g key={i}>
          <Panel
            box={{ ...half(i), h: 258 }}
            title={
              torn
                ? e('Torn ligament', 'Přetržený vaz')
                : e('Intact ligament', 'Neporušený vaz')
            }
          />
          <g transform={`translate(${half(i).x + 40} 44) scale(0.85)`}>
            <Cruciate torn={torn} />
          </g>
          <text
            className="sim-tick"
            x={half(i).x + 290}
            y={250}
            textAnchor="end"
          >
            {e('cranial', 'kraniálně')} →
          </text>
        </g>
      )),
  },
  'patella-grades': {
    h: 236,
    caption: [
      'Left stifle from the front: patella in the groove (normal), slipped medially in flexion (grade 2) and permanently out with a shallow groove and displaced tibial tuberosity (grade 4).',
      'Levé koleno zepředu: čéška ve žlábku (norma), při flexi vyklouznutá mediálně (2. stupeň) a trvale mimo s mělkým žlábkem a posunutou drsnatinou tibie (4. stupeň).',
    ],
    draw: (e) =>
      (
        [
          [0, 0, 0.3, e('Normal', 'Norma')],
          [2, 1, 0.8, e('Grade 2', '2. stupeň')],
          [4, 1, 0.3, e('Grade 4', '4. stupeň')],
        ] as [number, number, number, string][]
      ).map(([g, lux, u, title], i) => (
        <g key={i}>
          <Panel box={{ ...third(i), h: 224 }} title={title} />
          <g transform={`translate(${third(i).x + 4} 28) scale(0.6)`}>
            <StifleCranial grade={g} lux={lux} u={u} />
          </g>
        </g>
      )),
  },
  'fracture-healing': {
    h: 296,
    caption: [
      'Secondary bone healing: haematoma, soft callus of cartilage, hard callus of woven bone, then remodelling back toward the original shape. Times are typical, not fixed.',
      'Sekundární hojení kosti: hematom, měkký chrupavčitý svalek, tvrdý svalek z vláknité kosti a remodelace zpět k původnímu tvaru. Časy jsou orientační.',
    ],
    draw: (e) =>
      (
        [
          [0.5, e('Days · haematoma', 'Dny · hematom')],
          [2, e('~2 weeks · soft callus', '~2 týdny · měkký svalek')],
          [6, e('~6 weeks · hard callus', '~6 týdnů · tvrdý svalek')],
          [15, e('Months · remodelling', 'Měsíce · remodelace')],
        ] as [number, string][]
      ).map(([w, title], i) => {
        const x = 10 + (i % 2) * 315,
          y = 6 + Math.floor(i / 2) * 146;
        return (
          <g key={i}>
            <Panel box={{ x, y, w: 305, h: 138 }} title={title} />
            <g transform={`translate(${x + 4} ${y + 34}) scale(0.48)`}>
              <BoneHealing w={w} />
            </g>
          </g>
        );
      }),
  },
  'salter-harris': {
    h: 230,
    caption: [
      'Salter-Harris types of growth-plate fracture (red line): I through the physis, II physis and metaphysis, III physis and epiphysis, IV across all three, V crush of the physis.',
      'Typy zlomenin růstové ploténky podle Saltera a Harrise (červená čára): I fyzou, II fyzou a metafýzou, III fyzou a epifýzou, IV přes všechny tři, V rozdrcení fyzy.',
    ],
    draw: () => (
      <>
        <Panel box={{ x: 10, y: 6, w: 620, h: 218 }} />
        <g transform="translate(0 -262)">
          {[1, 2, 3, 4, 5].map((type, i) => (
            <SalterHarris key={type} type={type} x0={30 + i * 122} />
          ))}
        </g>
        {['I', 'II', 'III', 'IV', 'V'].map((n, i) => (
          <text
            key={n}
            className="sim-label"
            x={80 + i * 122}
            y={212}
            textAnchor="middle"
          >
            {n}
          </text>
        ))}
      </>
    ),
  },
  'disc-types': {
    h: 300,
    caption: [
      'Cross-section at a disc. Hansen type I: the calcified nucleus bursts through the anulus into the canal. Type II: the anulus bulges slowly into the canal. Both compress the spinal cord (orange).',
      'Příčný řez v úrovni ploténky. Hansen typ I: zvápenatělé jádro prorazí prstenec do kanálu. Typ II: prstenec se pomalu vyklenuje do kanálu. Oba utlačují míchu (oranžově).',
    ],
    draw: (e) =>
      ([1, 2] as const).map((type, i) => (
        <g key={type}>
          <Panel
            box={{ ...half(i), h: 288 }}
            title={
              type === 1
                ? e('Type I · extrusion', 'Typ I · extruze')
                : e('Type II · protrusion', 'Typ II · protruze')
            }
          />
          <g transform={`translate(${half(i).x - 14} 22) scale(0.95)`}>
            <DiscSection type={type} p={1} sev={0.8} />
          </g>
        </g>
      )),
  },
  'spine-tl': {
    h: 130,
    caption: [
      'Thoracolumbar spine T10-L3 with the spinal cord above the vertebral bodies; orange: the T13-L1 disc, one of the most common herniation sites. The intercapital ligament covers the discs from T2 to T10.',
      'Hrudně-bederní páteř T10-L3 s míchou nad těly obratlů; oranžově ploténka T13-L1, jedno z nejčastějších míst výhřezu. Lig. intercapitale kryje ploténky od T2 po T10.',
    ],
    draw: () => (
      <>
        <Panel box={{ x: 10, y: 6, w: 620, h: 118 }} />
        <SpineStrip
          labels={['T10', 'T11', 'T12', 'T13', 'L1', 'L2', 'L3']}
          hit={3}
          x0={103}
          y0={22}
          w={56}
        />
      </>
    ),
  },
  'spine-cervical': {
    h: 130,
    caption: [
      'Cervical spine C1-T1; orange: the C6-C7 disc space, the usual site in disc-associated wobbler syndrome (C5-C7).',
      'Krční páteř C1-T1; oranžově ploténka C6-C7, obvyklé místo u ploténkové formy wobbler syndromu (C5-C7).',
    ],
    draw: () => (
      <>
        <Panel box={{ x: 10, y: 6, w: 620, h: 118 }} />
        <SpineStrip
          labels={['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'T1']}
          hit={5}
          x0={72}
          y0={22}
          w={56}
          ligament={false}
        />
      </>
    ),
  },
  'spine-ls': {
    h: 130,
    caption: [
      'Lumbosacral spine; orange: the L7-S1 junction, where the cauda equina nerve roots can be compressed.',
      'Lumbosakrální páteř; oranžově přechod L7-S1, kde mohou být utlačeny kořeny koňského ohonu.',
    ],
    draw: () => (
      <>
        <Panel box={{ x: 10, y: 6, w: 620, h: 118 }} />
        <SpineStrip
          labels={['L4', 'L5', 'L6', 'L7', 'S', 'Ca1']}
          hit={3}
          x0={134}
          y0={22}
          w={56}
          ligament={false}
        />
      </>
    ),
  },
  'heart-mmvd': {
    h: 292,
    caption: [
      'Four-chamber heart in systole: the normal mitral valve closes (left); in mitral valve disease the thick leaflets fail to meet, blood leaks back into the enlarged left atrium (right).',
      'Čtyřdutinové srdce v systole: normální mitrální chlopeň se uzavře (vlevo); při degeneraci ztluštělé cípy nedolehnou, krev proudí zpět do zvětšené levé síně (vpravo).',
    ],
    draw: (e) => {
      const c = cardiac(100);
      return [0, 0.9].map((m, i) => (
        <g key={i}>
          <Panel
            box={{ ...half(i), h: 280 }}
            title={
              m
                ? e('Mitral valve disease', 'Degenerace mitrální chlopně')
                : e('Normal', 'Norma')
            }
          />
          <g transform={`translate(${half(i).x + 46} 42)`}>
            <HeartDrawing x={c.ivc + 0.05} c={c} t={0} mmvd={m} />
          </g>
        </g>
      ));
    },
  },
  'heart-walls': {
    h: 226,
    caption: [
      'Left ventricle in short axis: normal; dilated cardiomyopathy with a thin wall and large cavity; hypertrophic cardiomyopathy with a thick wall and small cavity.',
      'Levá komora v krátké ose: norma; dilatační kardiomyopatie s tenkou stěnou a velkou dutinou; hypertrofická kardiomyopatie se silnou stěnou a malou dutinou.',
    ],
    draw: (e) => (
      <>
        {(
          [
            [62, 38, e('Normal', 'Norma')],
            [78, 62, 'DCM'],
            [64, 20, 'HCM'],
          ] as [number, number, string][]
        ).map(([R, r, label], i) => (
          <g key={i}>
            <Panel box={{ ...third(i), h: 214 }} />
            <Ring c={[third(i).x + 100, 104]} R={R} r={r} label={label} />
          </g>
        ))}
      </>
    ),
  },
  'gdv-compare': {
    h: 252,
    caption: [
      "Ventral view, cranial up, the dog's right on the left: normal stomach (left) and dilated, rotated stomach with the pylorus (green) moved to the left and the spleen dragged along (right).",
      'Ventrální pohled, kraniálně nahoře, pravá strana psa vlevo: normální žaludek (vlevo) a rozepnutý, otočený žaludek s pylorem (zeleně) přesunutým doleva a taženou slezinou (vpravo).',
    ],
    draw: (e) =>
      [
        [0, 0, e('Normal', 'Norma')],
        [1, 240, e('GDV', 'GDV')],
      ].map(([d, th, title], i) => (
        <g key={i}>
          <Panel box={{ ...half(i), h: 240 }} title={title as string} />
          <g transform={`translate(${half(i).x + 14} 20) scale(0.7)`}>
            <StomachView d={d as number} th={th as number} />
          </g>
        </g>
      )),
  },
  bcs: {
    h: 252,
    caption: [
      'Body condition from the side and from above: underweight (ribs and hips show), ideal (waist and abdominal tuck), obese (no waist, sagging belly, fat pads).',
      'Tělesná kondice z boku a shora: podváha (vystupují žebra a pánev), ideál (pas a vtažené břicho), obezita (bez pasu, povislé břicho, tukové polštáře).',
    ],
    draw: (e) =>
      (
        [
          [2, e('BCS 2/9 · thin', 'BCS 2/9 · hubený')],
          [5, e('BCS 5/9 · ideal', 'BCS 5/9 · ideál')],
          [8, e('BCS 8/9 · obese', 'BCS 8/9 · obezita')],
        ] as [number, string][]
      ).map(([bcs, title], i) => (
        <g key={i}>
          <Panel box={{ ...third(i), h: 240 }} title={title} />
          <g transform={`translate(${third(i).x + 8} 32) scale(0.62)`}>
            <DogSide bcs={bcs} />
          </g>
          <g transform={`translate(${third(i).x + 112} 196) scale(0.52)`}>
            <DogTop bcs={bcs} c={[0, 0]} />
          </g>
        </g>
      )),
  },
  ageing: {
    h: 236,
    caption: [
      'The same dog as an adult and as a senior: loss of muscle over the lumbar spine and thighs (sarcopenia) and a greying muzzle.',
      'Tentýž pes v dospělosti a ve stáří: úbytek svalů nad bederní páteří a na stehnech (sarkopenie) a šedivějící čenich.',
    ],
    draw: (e) => (
      <>
        {(
          [
            [1, 0, e('Adult', 'Dospělý')],
            [0.58, 1, e('Senior', 'Senior')],
          ] as [number, number, string][]
        ).map(([muscle, grey, title], i) => (
          <g key={i}>
            <Panel box={{ ...half(i), h: 224 }} title={title} />
            <g transform={`translate(${half(i).x + 16} 48) scale(0.9)`}>
              <DogSide muscle={muscle} grey={grey} senior={grey * 0.8} />
            </g>
          </g>
        ))}
        <Callout
          at={[470, 34]}
          to={[435, 111]}
          text={e('lumbar muscle loss', 'úbytek bederních svalů')}
          anchor="start"
        />
      </>
    ),
  },
  'skin-scar': {
    h: 250,
    caption: [
      'Skin in section with a scar: the scar collagen runs in straight, parallel bundles and may adhere to the fascia beneath, so the skin no longer glides.',
      'Řez kůží s jizvou: kolagen jizvy tvoří rovné rovnoběžné snopce a jizva může přirůst k fascii pod ní, takže se kůže přestane posouvat.',
    ],
    draw: (e) => (
      <>
        <Panel box={{ x: 10, y: 6, w: 620, h: 238 }} />
        <Skin lipoma={false} e={e} />
      </>
    ),
  },
  'skin-lipoma': {
    h: 250,
    caption: [
      'A lipoma: a soft, lobulated mass of fat in the subcutis, usually movable over the muscle beneath.',
      'Lipom: měkká laločnatá tuková masa v podkoží, obvykle pohyblivá vůči svalu pod ní.',
    ],
    draw: (e) => (
      <>
        <Panel box={{ x: 10, y: 6, w: 620, h: 238 }} />
        <Skin lipoma e={e} />
      </>
    ),
  },
  'rabbit-teeth': {
    h: 220,
    caption: [
      'Rabbit jaws from the side: normal incisors meet and wear each other (left); with malocclusion the incisors overgrow and the cheek teeth form sharp spurs (red).',
      'Králičí čelisti z boku: normální řezáky se potkávají a obrušují (vlevo); při poruše skusu řezáky přerůstají a na stoličkách vznikají ostré hroty (červeně).',
    ],
    draw: (e) =>
      [false, true].map((over, i) => (
        <g key={i}>
          <Panel
            box={{ ...half(i), h: 208 }}
            title={
              over ? e('Malocclusion', 'Porucha skusu') : e('Normal', 'Norma')
            }
          />
          <g transform={`translate(${half(i).x + 16} 20)`}>
            <RabbitTeeth over={over} />
          </g>
        </g>
      )),
  },
};

export const figureExists = (id: string) =>
  id.startsWith('at:')
    ? id
        .slice(3)
        .split('+')
        .every((k) => k in marks)
    : id in figures;

export function ConditionFigure({ id, e }: { id: string; e: E }) {
  if (id.startsWith('at:')) {
    const keys = id.slice(3).split('+');
    const names = keys.map((k) => e(marks[k][1], marks[k][2])).join(', ');
    return (
      <figure className="cond-figure">
        <svg
          className="sim-figure"
          viewBox="0 0 640 250"
          role="img"
          aria-label={names}
        >
          <Panel box={{ x: 10, y: 6, w: 620, h: 238 }} />
          <g transform="translate(125 18) scale(1.3)">
            <DogSide marks={keys.map((k) => marks[k][0])} />
          </g>
        </svg>
        <figcaption>
          {e('Location', 'Umístění')}: {names}
        </figcaption>
      </figure>
    );
  }
  const f = figures[id];
  if (!f) return null;
  const caption = e(...f.caption);
  return (
    <figure className="cond-figure">
      <svg
        className="sim-figure"
        viewBox={`0 0 640 ${f.h}`}
        role="img"
        aria-label={caption}
      >
        {f.draw(e)}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
