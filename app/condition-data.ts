// Condition reference: bilingual articles on common diseases and injuries,
// written as a study aid. Each article explains what a condition is, which
// anatomy it involves, who it affects, what is commonly noticed and why it
// matters for movement. No treatment, doses or diagnostic rules.
import type { Bilingual } from './exam-data';
import type { SimId } from './sim-data';
import { orthoConditions } from './conditions-ortho';
import { neuroCardioConditions } from './conditions-neuro';
import { otherConditions } from './conditions-other';

export type ConditionSystem =
  | 'ortho'
  | 'neuro'
  | 'cardio'
  | 'gi'
  | 'endo'
  | 'ageing'
  | 'skin'
  | 'onco'
  | 'dental';
export type SectionKind =
  | 'what'
  | 'anatomy'
  | 'who'
  | 'signs'
  | 'movement'
  | 'outlook';
export type ConditionSection = {
  kind: SectionKind;
  text: Bilingual;
  figure?: string;
};
export type Condition = {
  id: string;
  system: ConditionSystem;
  name: Bilingual;
  latin?: string;
  species?: 'cat' | 'rabbit';
  article: ConditionSection[];
  parts?: string[];
  sim?: SimId;
  images?: string[];
  reading: string[];
};

export const sectionTitles: Record<SectionKind, Bilingual> = {
  what: { cs: 'Co to je', en: 'What it is' },
  anatomy: { cs: 'Anatomie', en: 'Anatomy involved' },
  who: { cs: 'Koho postihuje', en: 'Who is affected' },
  signs: { cs: 'Čeho si všimneme', en: 'What is commonly noticed' },
  movement: { cs: 'Pohyb a fyzioterapie', en: 'Movement and physiotherapy' },
  outlook: { cs: 'Prevence a dlouhodobý pohled', en: 'Prevention and outlook' },
};
export const systemNames: Record<ConditionSystem, Bilingual> = {
  ortho: { cs: 'Ortopedie', en: 'Orthopaedic' },
  neuro: { cs: 'Neurologie', en: 'Neurological' },
  cardio: { cs: 'Srdce a dýchání', en: 'Heart and breathing' },
  gi: { cs: 'Trávení', en: 'Digestive' },
  endo: { cs: 'Metabolismus a hormony', en: 'Metabolic and hormonal' },
  ageing: { cs: 'Stárnutí', en: 'Ageing' },
  skin: { cs: 'Kůže a měkké tkáně', en: 'Skin and soft tissue' },
  onco: { cs: 'Nádory', en: 'Tumours' },
  dental: { cs: 'Zuby', en: 'Teeth' },
};
export const conditions: Condition[] = [
  ...orthoConditions,
  ...neuroCardioConditions,
  ...otherConditions,
];
// First sentence of the "what" section, for list cards.
export const summaryOf = (c: Condition, language: 'cs' | 'en') => {
  const text = c.article[0].text[language];
  const end = text.search(/[.!?](\s|$)/);
  return end > 0 ? text.slice(0, end + 1) : text;
};
// Layer the 3D viewer needs switched on to show a part.
export const layerOf = (id: string) =>
  /^(organ|brain)_/.test(id)
    ? 'organ'
    : /^(lm|ausc|gp)_/.test(id)
      ? 'landmark'
      : id.startsWith('ln_')
        ? 'lymph'
        : id.startsWith('v_')
          ? 'vessel'
          : /^(n|cord)_/.test(id)
            ? 'nerve'
            : id.startsWith('m_')
              ? 'muscle'
              : 'bone';
