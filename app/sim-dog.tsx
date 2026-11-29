'use client';
// Illustrated lateral dog shared by the gait, ageing and body-condition
// models and the article figures. Limbs are posed by the same foot-planting
// solver as the 3D viewer (gaitFrame); body shape responds to body condition,
// muscle mass, puppy proportions and senior posture.
import {
  FUR,
  FUR_FAR,
  BONE,
  add,
  clamp,
  deg,
  rot,
  smooth,
  sub,
  type P,
} from './sim-kit';
import { gaitFrame, limbs, type GaitKind, type GaitRig } from './gait';

export type Limb = (typeof limbs)[number];
// Units of withers height: x cranial, y up, ground at 0.
export const rig: GaitRig = {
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
export type Pose = ReturnType<typeof dogPose>;
// Pose for a gait phase u (standing when gait is omitted). `stride` scales
// the joint excursions, `leg` the limb length (puppies), `drop` lowers the
// whole dog so shorter legs still reach the ground.
export function dogPose(
  gait?: GaitKind,
  u = 0,
  { stride = 1, leg = 1 }: { stride?: number; leg?: number } = {},
) {
  const fr = gait ? gaitFrame(gait, u, rig) : null;
  const pitch = deg((fr?.pitch ?? 0) * stride),
    piv = rig.pivot as P,
    drop = (1 - leg) * 0.6;
  const world = (p: P): P =>
    add(add(rot(sub(p, piv), pitch), piv), [
      0,
      (fr?.lift ?? 0) * stride * rig.height - drop,
    ]);
  const chain = (k: Limb) => {
    const fore = k[1] === 'F';
    const names = fore
      ? (['shoulder', 'elbow', 'carpus'] as const)
      : (['hip', 'stifle', 'hock'] as const);
    const pts = [
      ...names.map((n) => rig.joints[n] as P),
      (fore ? rig.foretoes : rig.hindtoes) as P,
    ];
    const side = fr?.motion[k[0] as 'L' | 'R'];
    const out: P[] = [pts[0]];
    let acc = 0;
    for (let i = 0; i < 3; i++) {
      acc += (side?.[names[i]] ?? 0) * stride;
      out.push(add(out[i], rot(sub(pts[i + 1], pts[i]), acc)));
      // Shorter limbs: shrink each segment toward its proximal joint.
      out[i + 1] = add(out[i], [
        (out[i + 1][0] - out[i][0]) * leg,
        (out[i + 1][1] - out[i][1]) * leg,
      ]);
    }
    return out.map(world);
  };
  return {
    world,
    lift: (fr?.lift ?? 0) * stride,
    limbs: Object.fromEntries(limbs.map((k) => [k, chain(k)])) as Record<
      Limb,
      P[]
    >,
  };
}

// Closed outline around a polyline with a width at each point.
function taper(pts: P[], w: number[]) {
  const side = (s: number) =>
    pts.map((p, i) => {
      const a = pts[Math.max(0, i - 1)],
        b = pts[Math.min(pts.length - 1, i + 1)];
      const tx = b[0] - a[0],
        ty = b[1] - a[1],
        l = Math.hypot(tx, ty) || 1;
      return [p[0] - (ty / l) * w[i] * s, p[1] + (tx / l) * w[i] * s] as P;
    });
  return smooth([...side(1), ...side(-1).reverse()]);
}
const mid = (a: P, b: P, k = 0.5): P => [
  a[0] + (b[0] - a[0]) * k,
  a[1] + (b[1] - a[1]) * k,
];

export type DogLook = {
  /** Body condition score 1-9. */
  bcs?: number;
  /** Muscle mass 0.55-1. */
  muscle?: number;
  /** Grey muzzle 0-1. */
  grey?: number;
  /** Puppy proportions 0-1 (big head, round body). */
  puppy?: number;
  /** Senior posture 0-1 (low head, arched back, low tail). */
  senior?: number;
};
export function Dog({
  pose,
  S,
  X0,
  G,
  t = 0,
  look = {},
  paw,
}: {
  pose: Pose;
  /** Pixels per withers height, x of the pivot, y of the ground. */
  S: number;
  X0: number;
  G: number;
  t?: number;
  look?: DogLook;
  paw?: (l: Limb) => string | undefined;
}) {
  const { bcs = 5, muscle = 1, grey = 0, puppy = 0, senior = 0 } = look;
  const fat = (bcs - 5) / 4,
    sag = fat > 0 ? fat * 0.12 : fat * 0.06,
    loss = 1 - muscle,
    arch = 0.05 * senior;
  const px = (p: P): P => [X0 + p[0] * S, G - p[1] * S];
  const W = (p: P) => px(pose.world(p));
  // Trunk and neck in body coordinates.
  const trunk: P[] = [
    [-0.6, 0.71],
    [-0.46, 0.77 + Math.max(0, fat) * 0.03],
    [-0.22, 0.75 - loss * 0.07 + arch],
    [0.08, 0.76 + arch * 0.6],
    [0.36, 0.83],
    [0.56, 0.93 - senior * 0.06],
    [0.66, 0.92 - senior * 0.08],
    [0.74, 0.78 - senior * 0.06],
    [0.64, 0.6],
    [0.5, 0.42 - Math.max(0, fat) * 0.03],
    [0.26, 0.35 - Math.max(0, fat) * 0.04],
    [0.0, 0.4 - sag + puppy * 0.02],
    [-0.24, 0.5 - sag * 1.15 - puppy * 0.04],
    [-0.44, 0.52 - sag * 0.4],
    [-0.62, 0.6],
  ];
  // Head hangs from the poll; puppies get a bigger, rounder head.
  const bob = Math.sin(t * 2 * Math.PI * 2) * 0.012,
    hs = 1 + 0.32 * puppy,
    ha = -0.25 * senior + bob,
    poll: P = [0.66, 0.93 - senior * 0.08];
  const H = (p: P) => W(add(poll, rot([p[0] * hs, p[1] * hs], ha)));
  const head: P[] = [
    [-0.06, 0.04],
    [0.04, 0.11 + puppy * 0.03],
    [0.18, 0.1 + puppy * 0.02],
    [0.25, 0.06],
    [0.4 - puppy * 0.06, 0.03],
    [0.45 - puppy * 0.07, -0.01],
    [0.43 - puppy * 0.07, -0.06],
    [0.3, -0.08],
    [0.14, -0.1],
    [0.02, -0.1],
  ].map((p) => H(p as P));
  const muzzle: P[] = [
    [0.24, 0.065],
    [0.4 - puppy * 0.06, 0.03],
    [0.45 - puppy * 0.07, -0.01],
    [0.43 - puppy * 0.07, -0.06],
    [0.3, -0.08],
    [0.22, -0.05],
  ].map((p) => H(p as P));
  const ear: P[] = [
    [0.06, 0.1],
    [-0.04, 0.02],
    [-0.02, -0.13 + puppy * 0.03],
    [0.06, -0.09],
    [0.12, 0.04],
  ].map((p) => H(p as P));
  const eye = H([0.2, 0.045]),
    brow = H([0.19, 0.075]),
    nose = H([0.445 - puppy * 0.07, -0.012]);
  const wag = Math.sin(t * 2 * Math.PI * 1.5) * 0.05 * (1 - senior);
  const tail: P[] = [
    [-0.58, 0.7],
    [-0.74, 0.74 - senior * 0.14 + wag],
    [-0.86, 0.78 - senior * 0.28 + wag * 1.6],
    [-0.93, 0.8 - senior * 0.42 + wag * 2],
  ].map((p) => W(p as P));
  const mt = 0.78 + 0.22 * muscle;
  const limb = (k: Limb, far: boolean) => {
    const [a, b, c, d] = pose.limbs[k].map(px);
    const fore = k[1] === 'F';
    const w = (
      fore
        ? [0.1 * mt, 0.085 * mt, 0.05, 0.035, 0.03, 0.03]
        : [0.15 * mt, 0.13 * mt, 0.06, 0.035, 0.03, 0.03]
    ).map((x) => x * S * (1 + puppy * 0.15));
    const pts = [a, mid(a, b, 0.45), b, c, mid(c, d, 0.6), d];
    const col = paw?.(k);
    return (
      <g key={k}>
        <path
          d={taper(pts, w)}
          fill={far ? FUR_FAR : 'url(#sim-g-fur)'}
          stroke="#6b4a2b"
          strokeWidth={0}
        />
        <ellipse
          cx={d[0] + 0.035 * S}
          cy={d[1] - 0.02 * S}
          rx={0.065 * S}
          ry={0.03 * S}
          fill={col ?? (far ? FUR_FAR : FUR)}
          stroke={col ? '#fff' : '#6b4a2b'}
          strokeWidth={col ? 1.2 : far ? 0 : 0.8}
        />
      </g>
    );
  };
  const topline = (x: number) =>
    W([x, 0.75 - loss * 0.07 * (x < 0 ? 1 : 0.4) + arch]);
  return (
    <g>
      <ellipse
        cx={X0}
        cy={G + 2}
        rx={0.75 * S}
        ry={0.05 * S}
        fill="#000"
        opacity={Math.max(0.08, 0.25 - pose.lift)}
      />
      {limb('RH', true)}
      {limb('RF', true)}
      <path
        d={smooth(tail, false)}
        fill="none"
        stroke={FUR}
        strokeWidth={0.06 * S}
        strokeLinecap="round"
      />
      <path
        d={smooth(trunk.map(W))}
        fill="url(#sim-g-fur)"
        stroke="#6b4a2b"
        strokeWidth={1.2}
        filter="url(#sim-f-shadow)"
      />
      {/* soft light along the back and shade along the belly */}
      <path
        d={smooth(
          [
            [-0.5, 0.74],
            [-0.2, 0.72 - loss * 0.06 + arch],
            [0.1, 0.73 + arch * 0.6],
            [0.38, 0.79],
          ].map((p) => W(p as P)),
          false,
        )}
        fill="none"
        stroke="#fff"
        strokeOpacity={0.12}
        strokeWidth={0.05 * S}
        strokeLinecap="round"
      />
      {/* ribs and pelvis show when thin */}
      <g
        stroke="#6b4a2b"
        strokeWidth={1.2}
        fill="none"
        opacity={clamp((5 - bcs) / 3) * 0.7}
      >
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 0.06 + i * 0.07;
          return (
            <path
              key={i}
              d={smooth(
                [W([x, 0.72]), W([x - 0.03, 0.56]), W([x, 0.4])],
                false,
              )}
            />
          );
        })}
        <circle cx={W([-0.5, 0.74])[0]} cy={W([-0.5, 0.74])[1]} r={0.025 * S} />
      </g>
      {/* spinous processes show when the loin muscles waste */}
      <g fill={BONE} opacity={clamp((loss - 0.12) * 3)}>
        {[-0.4, -0.3, -0.2, -0.1, 0].map((x) => {
          const p = topline(x);
          return <circle key={x} cx={p[0]} cy={p[1] + 2} r={0.014 * S} />;
        })}
      </g>
      {/* fat pads over the tail base and neck */}
      <g fill="#f1d8a8" opacity={clamp(fat) * 0.45}>
        <ellipse
          cx={W([-0.5, 0.74])[0]}
          cy={W([-0.5, 0.74])[1]}
          rx={0.1 * S}
          ry={0.04 * S}
        />
        <ellipse
          cx={W([0.5, 0.86])[0]}
          cy={W([0.5, 0.86])[1]}
          rx={0.1 * S}
          ry={0.04 * S}
        />
      </g>
      <path
        d={smooth(head)}
        fill="url(#sim-g-fur)"
        stroke="#6b4a2b"
        strokeWidth={1.2}
      />
      <path d={smooth(muzzle)} fill="#e8e3da" opacity={grey * 0.85} />
      <circle
        cx={brow[0]}
        cy={brow[1]}
        r={0.022 * S}
        fill="#e8e3da"
        opacity={grey * 0.8}
      />
      <path d={smooth(ear)} fill={FUR_FAR} stroke="#5a3c22" strokeWidth={0.8} />
      <circle
        cx={eye[0]}
        cy={eye[1]}
        r={0.02 * S * (1 + puppy * 0.3)}
        fill="#1d1712"
      />
      <circle
        cx={eye[0] + 0.006 * S}
        cy={eye[1] - 0.006 * S}
        r={0.006 * S}
        fill="#fff"
      />
      <circle cx={nose[0]} cy={nose[1]} r={0.024 * S} fill="#1d1712" />
      {limb('LH', false)}
      {limb('LF', false)}
    </g>
  );
}
// Withers-unit point to the DogSide box (300 x 170, paws at y 168).
export const sidePx = (p: P): P => [136 + p[0] * 140, 168 - p[1] * 140];
