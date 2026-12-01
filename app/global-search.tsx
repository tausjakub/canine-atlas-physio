'use client';
// One search box for the whole app: 3D structures of the current species,
// simulations, condition articles and exam topics. Opened from the header
// (or Ctrl/Cmd+K); choosing a result switches to the right tab.
import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { type Atlas } from './anatomy';
import { normalizeSearch, type Language } from './i18n';
import { structureName } from './study-notes';
import { latinName } from './latin';
import { simTopics, type SimId } from './sim-data';
import { conditions } from './condition-data';
import { examModules } from './exam-data';
import { useModal } from './sheet-dialog';

export type SearchPick =
  | { kind: 'part'; id: string }
  | { kind: 'sim'; id: SimId }
  | { kind: 'condition'; id: string }
  | { kind: 'topic'; id: string };
type Hit = { pick: SearchPick; title: string; note?: string; text: string };

/** Every token of the query must appear (diacritics and case ignored). */
export function matches(text: string, query: string) {
  const hay = normalizeSearch(text);
  return normalizeSearch(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((t) => hay.includes(t));
}

export default function GlobalSearch({
  atlas,
  language,
  onPick,
  onClose,
}: {
  atlas: Atlas | null;
  language: Language;
  onPick: (pick: SearchPick) => void;
  onClose: () => void;
}) {
  const cs = language === 'cs',
    e = (en: string, c: string) => (cs ? c : en);
  const [query, setQuery] = useState('');
  const box = useModal<HTMLDivElement>(onClose);
  const groups = useMemo(() => {
    const label = (en: string, c: string) => (cs ? c : en);
    const index: [string, Hit[]][] = [
      [
        label('3D structures', '3D struktury'),
        (atlas?.parts ?? []).map((p) => {
          const latin = latinName(p) ?? '';
          return {
            pick: { kind: 'part', id: p.id },
            title: structureName(p, language),
            note: latin,
            text: `${structureName(p, 'en')} ${structureName(p, 'cs')} ${latin}`,
          };
        }),
      ],
      [
        label('Simulations', 'Simulace'),
        simTopics.map((s) => ({
          pick: { kind: 'sim', id: s.id },
          title: s.title[language],
          text: `${s.title.en} ${s.title.cs} ${s.intro.en} ${s.intro.cs}`,
        })),
      ],
      [
        label('Diseases and injuries', 'Nemoci a úrazy'),
        conditions.map((c) => ({
          pick: { kind: 'condition', id: c.id },
          title: c.name[language],
          note: c.latin,
          text: `${c.name.en} ${c.name.cs} ${c.latin ?? ''}`,
        })),
      ],
      [
        label('Exam topics', 'Témata zkoušky'),
        examModules.map((m) => ({
          pick: { kind: 'topic', id: m.id },
          title: m.title[language],
          text: `${m.title.en} ${m.title.cs} ${m.sections
            .map((s) => `${s.title.en} ${s.title.cs}`)
            .join(' ')}`,
        })),
      ],
    ];
    if (query.trim().length < 2) return [];
    return index
      .map(([label, hits]) => {
        const found = hits.filter((h) => matches(h.text, query));
        // Same name on both sides (left/right): keep the first.
        const seen = new Set<string>();
        return [
          label,
          found.filter((h) => !seen.has(h.title) && seen.add(h.title)),
        ] as const;
      })
      .filter(([, hits]) => hits.length);
  }, [atlas, language, query, cs]);
  const first = groups[0]?.[1][0];
  const pick = (p: SearchPick) => {
    onPick(p);
    onClose();
  };
  // Arrow keys move between results like a menu.
  const arrows = (ev: React.KeyboardEvent) => {
    if (ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp') return;
    const dir = ev.key === 'ArrowDown' ? 1 : -1;
    const items = [
      ...(box.current?.querySelectorAll<HTMLElement>(
        '.global-search-input input, .global-search-results button',
      ) ?? []),
    ];
    const at = items.indexOf(document.activeElement as HTMLElement);
    items[(at + dir + items.length) % items.length]?.focus();
    ev.preventDefault();
  };
  return (
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- backdrop click closes; Escape is handled by useModal
    <div
      className="global-search-backdrop"
      onClick={(ev) => ev.target === ev.currentTarget && onClose()}
    >
      <div
        ref={box}
        tabIndex={-1}
        className="global-search"
        role="dialog"
        aria-modal="true"
        aria-label={e('Search the atlas', 'Hledat v atlasu')}
      >
        <label className="global-search-input">
          <Search size={18} />
          <input
            value={query}
            onChange={(ev) => setQuery(ev.target.value)}
            onKeyDown={(ev) => {
              if (ev.key === 'Enter' && first) pick(first.pick);
              arrows(ev);
            }}
            placeholder={e(
              'Structures, simulations, conditions, exam topics…',
              'Struktury, simulace, onemocnění, témata zkoušky…',
            )}
            aria-label={e('Search the atlas', 'Hledat v atlasu')}
          />
          <kbd>Esc</kbd>
        </label>
        <div className="global-search-results" aria-live="polite">
          {query.trim().length >= 2 && !groups.length && (
            <p className="muted">{e('Nothing found.', 'Nic nenalezeno.')}</p>
          )}
          {groups.map(([label, hits]) => (
            <section key={label}>
              <h3>
                {label} <span>{hits.length}</span>
              </h3>
              {hits.slice(0, 8).map((h) => (
                <button
                  key={`${h.pick.kind}:${h.pick.id}`}
                  onClick={() => pick(h.pick)}
                  onKeyDown={arrows}
                >
                  {h.title}
                  {h.note && <small>{h.note}</small>}
                </button>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
