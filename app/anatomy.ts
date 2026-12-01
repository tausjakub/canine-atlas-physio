import type { DogPose } from './poses';
export type System =
  | 'bone'
  | 'muscle'
  | 'connective'
  | 'surface'
  | 'ligament'
  | 'organ'
  | 'landmark'
  | 'lymph'
  | 'vessel'
  | 'nerve';
export type Part = {
  id: string;
  system: System;
  vertexOffset: number;
  vertexCount: number;
  indexOffset: number;
  // 16 when the indices are uint16 (species packs); absent means uint32.
  indexBits?: 16;
  indexCount: number;
  center: number[];
  bounds: number[][];
  path?: number[][];
  radius?: number;
  anatomicalRegion?: string;
  // Parts merged from another pack (organs) read geometry from their own binary.
  binaryPath?: string;
  // Reproductive organs: only the selected sex is shown.
  sex?: Sex;
  // Text anchored in 3D (rib numbers).
  labels?: { text: string; at: number[] }[];
};
export type Sex = 'male' | 'female';
export type Atlas = {
  parts: Part[];
  bytes: number;
  binaryPath?: string;
  poseConfig?: import('./poses').PoseConfig;
  species?: 'cat' | 'rabbit' | 'ferret' | 'guinea_pig';
  scientificName?: string;
};
export type SceneState = {
  systems: System[];
  selected: string | null;
  hidden: string[];
  isolate: boolean;
  explode: number;
  opacity: number;
  view: string;
  reset: number;
  rotate: boolean;
  pose?: DogPose;
  focusSelected?: boolean;
  sex: Sex;
  // Viewer tools: a cutting plane (axis, position 0-1 along the model), X-ray look, measuring.
  section?: { axis: 'x' | 'y' | 'z'; at: number } | null;
  xray?: boolean;
  measure?: boolean;
  // Joint motion (gait player, range-of-motion sliders), muscles to highlight by
  // id fragment, one part moved out of place (drill), instructor pins, high contrast.
  motion?: import('./poses').Motion | null;
  // Gait player: the scene advances the phase itself while playing.
  gait?: {
    kind: import('./gait').GaitKind;
    playing: boolean;
    phase?: number;
  } | null;
  highlight?: string[];
  displace?: { id: string; by: number[] } | null;
  pins?: { at: number[]; text: string }[];
  contrast?: boolean;
  annotate?: boolean;
  // Lettered markers (muscle attachments) drawn like pins.
  marks?: { at: number[]; text: string }[];
};
export const systems: { id: System; name: string; color: string }[] = [
  { id: 'bone', name: 'Skeleton', color: '#e6d5ad' },
  { id: 'muscle', name: 'Muscles', color: '#cf7776' },
  { id: 'ligament', name: 'Ligaments · schematic', color: '#eeb85b' },
  { id: 'connective', name: 'Connective tissue', color: '#abc8d6' },
  { id: 'surface', name: 'Body surface', color: '#758d9c' },
  { id: 'organ', name: 'Organs', color: '#c98fb4' },
  { id: 'landmark', name: 'Landmarks', color: '#f2c14e' },
  { id: 'lymph', name: 'Lymph nodes', color: '#9fd88a' },
  { id: 'vessel', name: 'Vessels', color: '#d9475a' },
  { id: 'nerve', name: 'Nerves', color: '#f5e27a' },
];
// Organs share one layer but are tinted by organ group so neighbours read apart.
const organTints: [RegExp, string][] = [
  [/lobe_frontal/, '#e8b9c4'],
  [/lobe_sensorimotor/, '#d9a3e0'],
  [/lobe_parietal/, '#a7c4ec'],
  [/lobe_occipital/, '#9fd8c4'],
  [/lobe_temporal/, '#f2c48d'],
  [/^brain_/, '#e8b9c4'],
  [/spinal_cord|thyroid|adrenal/, '#e9d48c'],
  [/heart|aorta/, '#c4505a'],
  [/vena_cava/, '#5d7fc4'],
  [/lung/, '#e7a1a8'],
  [/liver|spleen|kidney/, '#8c3f45'],
  [/gallbladder/, '#6f9a52'],
  [/bladder|prostate/, '#d8c06a'],
  [/ovary|uterus|vagina/, '#d7a6c9'],
  [/trachea|larynx/, '#b9d3dc'],
];
export function partColor(p: Part) {
  if (p.system !== 'organ')
    return systems.find((s) => s.id === p.system)!.color;
  return organTints.find(([re]) => re.test(p.id))?.[1] ?? '#d99a8c';
}
export const initial: SceneState = {
  systems: ['bone', 'muscle'],
  selected: null,
  hidden: [],
  isolate: false,
  explode: 0,
  opacity: 1,
  view: 'lateral',
  reset: 0,
  rotate: false,
  pose: 'standing',
  sex: 'male',
};
export function displayName(id: string) {
  if (id === 'skin') return 'Body surface';
  if (id === 'MergedSkull') return 'Skull';
  if (id === 'Jaw') return 'Mandible';
  if (id === 'Ribcage') return 'Rib cage & thoracic spine';
  if (/^L_\d+$/.test(id)) return `Lumbar vertebra L${id.slice(2)}`;
  if (/^C_\d+$/.test(id))
    return `Cervical vertebra C${id.slice(2)}${id === 'C_1' ? ' · atlas' : id === 'C_2' ? ' · axis' : ''}`;
  if (/^Ca_\d+$/.test(id)) return `Caudal vertebra ${id.slice(3)}`;
  const s = id
    .replace(/^m_/, '')
    .replace(/\(2\)/g, ' · additional piece')
    .replace(/\.001/g, ' · additional piece')
    .replace(/Phalanxpmxinutlis/g, 'Phalanx proximalis')
    .replace(/capri/g, 'carpi')
    .replace(/tranversus/g, 'transversus')
    .replace(/tricepsbrachii/g, 'triceps_brachii')
    .replace(/Femoris(?=_|$)/, 'Femur')
    .replace(/MergedSkull/, 'Skull')
    .replace(/vastus_med_/, 'vastus_medialis_')
    .replace(/vastus_lat_/, 'vastus_lateralis_')
    .replace(/latissimus_dors_/, 'latissimus_dorsi_')
    .replace(/_ander_/, '_under_')
    .replace(/triceps_brachii_long/, 'triceps_brachii_long_head')
    .replace(/_L(?=[\d_ .]|$)/g, ' · left ')
    .replace(/_R(?=[\d_ .]|$)/g, ' · right ')
    .replace(/[_.]/g, ' ')
    .trim()
    .replace(/ ([LR])$/, (_, side) => (side === 'L' ? ' · left' : ' · right'))
    .split(' ')
    .map((w) => wordFix[w] ?? w)
    .join(' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}
// Source-model abbreviations spelled out in English names.
const wordFix: Record<string, string> = {
  ext: 'externus',
  int: 'internus',
  sup: 'superioris',
  ventr: 'ventralis',
  lat: 'lateralis',
  med: 'medialis',
  dors: 'dorsalis',
  f: 'fasciae',
  abd: 'abdominis',
};
export function region(p: Part) {
  if (p.anatomicalRegion) return p.anatomicalRegion;
  const id = p.id.toLowerCase();
  if (/(?:flexor|extensor)_digitorum/.test(id))
    return p.center[0] < 0 ? 'Hindlimb' : 'Forelimb';
  if (/capsularis|levator_ani|coccygeus/.test(id)) return 'Hindlimb';
  if (
    /scapula|humerus|radius|ulna|carpal|phalanx|biceps_brachii|triceps|brachialis|anconeus|supra|infraspinatus|deltoideus|teres_|subscapularis|coracobrachialis|carpi|capri|pronator|supinator|pollicis|antebrachii/.test(
      id,
    )
  )
    return 'Forelimb';
  if (
    /femor|pelvis|patella|fibula|tibia|tars|calcaneal|phalanges_b|gluteus|vastus|sartorius|psoas|iliacus|gastrocnemius|semitend|semimembr|gracilis|pectineus|adductor|obturator|gemellus|popliteus|peroneus|cruris|latae/.test(
      id,
    )
  )
    return 'Hindlimb';
  if (
    /skull|jaw|eye|nose|oculi|oris|buccinator|masseter|temporalis|pterygoid|caninus|labii|zygomatic|hyoid|scut/.test(
      id,
    )
  )
    return 'Head';
  return 'Neck & trunk';
}
export type Note = {
  match: RegExp;
  title: string;
  action: string;
  landmark: string;
  study: string;
  lab: string;
};
export const notes: Note[] = [
  {
    match: /supraspinatus/i,
    title: 'Supraspinatus',
    action: 'Extends and stabilizes the shoulder.',
    landmark: 'Supraspinous fossa → greater tubercle of the humerus.',
    study:
      'Compare its position cranial to the scapular spine with infraspinatus.',
    lab: '03',
  },
  {
    match: /infraspinatus/i,
    title: 'Infraspinatus',
    action:
      'Abducts and laterally rotates the arm; supports the shoulder laterally.',
    landmark: 'Infraspinous fossa → lateral proximal humerus.',
    study: 'Locate the scapular spine separating it from supraspinatus.',
    lab: '03',
  },
  {
    match: /biceps_brachii/i,
    title: 'Biceps brachii',
    action: 'Flexes the elbow and extends the shoulder.',
    landmark: 'Supraglenoid tubercle → proximal radius and ulna.',
    study: 'Trace why one muscle can act across two joints.',
    lab: '03',
  },
  {
    match: /triceps/i,
    title: 'Triceps brachii',
    action: 'Extends the elbow; the long head also flexes the shoulder.',
    landmark: 'Scapula or humerus, depending on head → olecranon.',
    study: 'Identify which head crosses the shoulder.',
    lab: '03',
  },
  {
    match: /brachialis/i,
    title: 'Brachialis',
    action: 'Flexes the elbow.',
    landmark: 'Proximal humerus → proximal ulna and radius.',
    study: 'Follow its course around the humerus.',
    lab: '03',
  },
  {
    match: /deltoideus/i,
    title: 'Deltoideus',
    action: 'Flexes the shoulder.',
    landmark: 'Scapular spine or acromion → deltoid tuberosity.',
    study: 'Compare the acromial and scapular parts.',
    lab: '03',
  },
  {
    match: /subscapularis/i,
    title: 'Subscapularis',
    action: 'Adducts the arm and supports the shoulder medially.',
    landmark: 'Subscapular fossa → lesser tubercle.',
    study: 'Rotate to the medial scapular surface.',
    lab: '03',
  },
  {
    match: /rectus_femoris|vastus/i,
    title: 'Quadriceps group',
    action: 'Extends the stifle; rectus femoris also flexes the hip.',
    landmark:
      'Ilium or femur → patella → tibial tuberosity via patellar ligament.',
    study: 'Compare rectus femoris with the three vasti.',
    lab: '06',
  },
  {
    match: /psoas_major|iliacus/i,
    title: 'Iliopsoas components',
    action: 'Flex the hip.',
    landmark: 'Lumbar region and ilium → lesser trochanter.',
    study: 'Find psoas major and iliacus; distinguish psoas minor.',
    lab: '06',
  },
  {
    match: /gastrocnemius/i,
    title: 'Gastrocnemius',
    action: 'Extends the tarsus and flexes the stifle.',
    landmark: 'Distal femur → calcaneal tuber via the common calcanean tendon.',
    study: 'Trace its relationship to both joints.',
    lab: '07',
  },
  {
    match: /tibialis_cranialis/i,
    title: 'Cranial tibial muscle',
    action: 'Flexes the tarsus.',
    landmark: 'Proximal tibia → medial proximal metatarsal region.',
    study: 'Compare its line of pull with gastrocnemius.',
    lab: '06',
  },
  {
    match: /gluteus_medius/i,
    title: 'Middle gluteal muscle',
    action: 'Extends and abducts the hip.',
    landmark: 'Gluteal surface of ilium → greater trochanter.',
    study: 'Locate the muscle over the lateral pelvis.',
    lab: '05',
  },
  {
    match: /semitendinosus/i,
    title: 'Semitendinosus',
    action: 'Extends the hip and tarsus; flexes the stifle.',
    landmark: 'Ischiatic tuberosity → tibia and calcaneal tuber.',
    study: 'Compare its caudal position with the other hamstrings.',
    lab: '05',
  },
  {
    match: /biceps_femoris(?!_tendon)/i,
    title: 'Biceps femoris',
    action:
      'Extends the hip; different portions can extend or flex the stifle.',
    landmark:
      'Ischiatic region → patella, tibia and calcaneal tuber through fascia and tendon.',
    study: 'Avoid assigning a single stifle action to the entire muscle.',
    lab: '05',
  },
  {
    match: /longissimus/i,
    title: 'Longissimus system',
    action:
      'Contributes to extension and lateral bending of the vertebral column.',
    landmark: 'One of the paired epaxial muscle systems.',
    study: 'Distinguish epaxial muscles from ventral hypaxial muscles.',
    lab: '09',
  },
];
export function noteFor(p: Part) {
  return notes.find((n) => n.match.test(p.id));
}
export function isShown(p: Part, s: SceneState) {
  return (
    !s.hidden.includes(p.id) &&
    (!p.sex || p.sex === s.sex) &&
    (s.isolate
      ? p.id === s.selected
      : s.systems.includes(p.system) || p.id === s.selected)
  );
}
