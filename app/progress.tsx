'use client';
// "My progress": one view over everything the app already saves on this
// device (topics, criteria, quiz, spotter, rehearsal, simulations, conditions).
// Read-only: each row links to the place where that progress is made.
import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { type Language } from './i18n';
import { examModules } from './exam-data';
import { parseChecklist, criterionIds } from './study-checklist';
import { checkIds } from './practical-study';
import { quizStorageKey, readMemory } from './quiz-engine';
import { readBoxes, srsKey, dueIds } from './spotter';
import { simTopics } from './sim-data';
import { conditions } from './condition-data';
import { conditionsReadKey, simsStudiedKey } from './progress-store';

export type ProgressTarget = 'lessons' | 'quiz' | 'practical' | 'sims';
type Row = {
  label: string;
  done: number;
  total?: number;
  detail?: string;
  open?: ProgressTarget;
};

export function readProgress(cs: boolean): Row[] {
  const e = (en: string, c: string) => (cs ? c : en);
  const get = (key: string) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };
  const list = (key: string, ids: readonly string[]) => {
    try {
      return parseChecklist(get(key), ids).length;
    } catch {
      return 0;
    }
  };
  let memory: ReturnType<typeof readMemory> = {};
  try {
    memory = readMemory(get(quizStorageKey));
  } catch {}
  const answers = Object.values(memory),
    seen = answers.reduce((a, m) => a + m.seen, 0),
    correct = answers.reduce((a, m) => a + m.correct, 0),
    review = answers.filter((m) => m.review).length;
  const boxes = readBoxes(get(srsKey)),
    practised = Object.keys(boxes).length,
    mastered = Object.values(boxes).filter((b) => b.box >= 4).length,
    due = dueIds(boxes).length;
  return [
    {
      label: e('Exam topics reviewed', 'Zopakovaná témata zkoušky'),
      done: list(
        'canine-atlas-exam-reviewed-v1',
        examModules.map((m) => m.id),
      ),
      total: examModules.length,
      open: 'lessons',
    },
    {
      label: e('Criteria recalled', 'Vybavená kritéria'),
      done: list('canine-atlas-criterion-recall-v1', criterionIds),
      total: criterionIds.length,
      open: 'lessons',
    },
    {
      label: e('Quiz questions answered', 'Zodpovězené otázky testu'),
      done: answers.length,
      detail: seen
        ? e(
            `${Math.round((100 * correct) / seen)} % correct · ${review} marked for review`,
            `${Math.round((100 * correct) / seen)} % správně · ${review} k opakování`,
          )
        : undefined,
      open: 'quiz',
    },
    {
      label: e('Structures in the spotter', 'Struktury v poznávačce'),
      done: mastered,
      total: practised || undefined,
      detail: practised
        ? e(
            `${mastered} of ${practised} well known · ${due} due for review (Explore → Review due)`,
            `${mastered} z ${practised} dobře známých · ${due} k opakování (Prohlížení → K opakování)`,
          )
        : e(
            'Start a spotter round in Explore.',
            'Začněte kolo poznávačky v Prohlížení.',
          ),
    },
    {
      label: e('Practical rehearsal checks', 'Kontroly praktického nácviku'),
      done: list('canine-atlas-practice-rehearsal-v1', checkIds),
      total: checkIds.length,
      open: 'practical',
    },
    {
      label: e('Simulations studied', 'Prostudované simulace'),
      done: list(
        simsStudiedKey,
        simTopics.map((s) => s.id),
      ),
      total: simTopics.length,
      open: 'sims',
    },
    {
      label: e('Condition articles read', 'Přečtené články o onemocněních'),
      done: list(
        conditionsReadKey,
        conditions.map((c) => c.id),
      ),
      total: conditions.length,
      open: 'sims',
    },
  ];
}

export default function Progress({
  language,
  onOpen,
}: {
  language: Language;
  onOpen: (target: ProgressTarget) => void;
}) {
  const cs = language === 'cs',
    e = (en: string, c: string) => (cs ? c : en);
  const [rows, setRows] = useState<Row[]>();
  // oxlint-disable-next-line react/react-compiler -- read browser-only storage after mount (static export)
  useEffect(() => setRows(readProgress(cs)), [cs]);
  return (
    <article className="progress-page">
      <span className="eyebrow mint">
        {e('SAVED ON THIS DEVICE', 'ULOŽENO V TOMTO ZAŘÍZENÍ')}
      </span>
      <h2>{e('My progress', 'Můj postup')}</h2>
      <p className="muted">
        {e(
          'Everything you have marked, answered or practised in this browser. It is a self-check for revision, not an exam score.',
          'Vše, co jste v tomto prohlížeči označili, zodpověděli nebo procvičili. Slouží ke kontrole opakování, nejde o výsledek zkoušky.',
        )}
      </p>
      <ul className="progress-rows">
        {rows?.map((r) => (
          <li key={r.label}>
            <div>
              <strong>{r.label}</strong>
              <span className="progress-count">
                {r.done}
                {r.total !== undefined && ` / ${r.total}`}
              </span>
            </div>
            {r.total !== undefined && (
              <progress max={r.total} value={r.done} aria-label={r.label} />
            )}
            {r.detail && <small className="muted">{r.detail}</small>}
            {r.open && (
              <button onClick={() => onOpen(r.open!)}>
                {e('Continue', 'Pokračovat')} <ChevronRight size={14} />
              </button>
            )}
          </li>
        ))}
      </ul>
    </article>
  );
}
