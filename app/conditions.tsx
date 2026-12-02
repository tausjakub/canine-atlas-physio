'use client';
// Condition reference: searchable list of diseases and injuries, each opening
// an illustrated article with links to its simulation and the 3D atlas.
import { useEffect, useState } from 'react';
import { conditionsReadKey, remember } from './progress-store';
import { ArrowLeft, Box, Activity } from 'lucide-react';
import { normalizeSearch, type Language } from './i18n';
import { local } from './exam-data';
import { sitePath } from './site-path';
import {
  conditions,
  layerOf,
  sectionTitles,
  summaryOf,
  systemNames,
  type Condition,
  type ConditionSystem,
} from './condition-data';
import { ConditionFigure } from './condition-figures';
import images from './condition-images.json';
import { simTopics, type SimId } from './sim-data';
import type { E } from './sim-kit';

type Image = (typeof images)[number];
const imageById = new Map<string, Image>(images.map((i) => [i.id, i]));

// Keep ?c= in the address bar so an article can be shared.
export function writeUrl(id: string | null) {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  url.searchParams.set('view', 'sims');
  if (id) url.searchParams.set('c', id);
  else url.searchParams.delete('c');
  window.history.replaceState(null, '', url);
}

function Article({
  c,
  language,
  e,
  onBack,
  onSim,
}: {
  c: Condition;
  language: Language;
  e: E;
  onBack: () => void;
  onSim: (id: SimId) => void;
}) {
  // Opening an article counts as read for "My progress".
  useEffect(() => void remember(conditionsReadKey, c.id), [c.id]);
  const sim = c.sim && simTopics.find((s) => s.id === c.sim);
  const part = c.parts?.[0];
  const layers = [...new Set(['bone', ...(c.parts ?? []).map(layerOf)])].join(
    ',',
  );
  return (
    <article className="cond-article">
      <button className="cond-back" onClick={onBack}>
        <ArrowLeft size={16} /> {e('All conditions', 'Všechny nemoci a úrazy')}
      </button>
      <span className="eyebrow mint">
        {local(systemNames[c.system], language)}
        {c.species &&
          ` · ${c.species === 'cat' ? e('Cat', 'Kočka') : e('Rabbit', 'Králík')}`}
      </span>
      <h2>{local(c.name, language)}</h2>
      {c.latin && <p className="cond-latin">{c.latin}</p>}
      <div className="cond-links">
        {sim && (
          <button onClick={() => onSim(sim.id)}>
            <Activity size={16} /> {e('Open simulation', 'Otevřít simulaci')}:{' '}
            {local(sim.title, language)}
          </button>
        )}
        {part && !c.species && (
          <a
            href={sitePath(
              `?part=${encodeURIComponent(part)}&layers=${layers}`,
            )}
          >
            <Box size={16} /> {e('Show in the 3D atlas', 'Ukázat ve 3D atlasu')}
          </a>
        )}
      </div>
      {c.article.map((s, i) => (
        <section className="theory-unit" key={i}>
          <h3>{local(sectionTitles[s.kind], language)}</h3>
          <p>{local(s.text, language)}</p>
          {s.figure && <ConditionFigure id={s.figure} e={e} />}
          {i === 1 &&
            (c.images ?? []).map((id) => {
              const img = imageById.get(id)!;
              return (
                <figure className="cond-photo" key={id}>
                  <img
                    src={sitePath(img.file)}
                    alt={local(img.caption, language)}
                    loading="lazy"
                  />
                  <figcaption>
                    {local(img.caption, language)}{' '}
                    <span className="cond-credit">
                      {e('Photo', 'Foto')}:{' '}
                      <a href={img.source} target="_blank" rel="noreferrer">
                        {img.author}
                      </a>
                      ,{' '}
                      {img.licenceUrl ? (
                        <a
                          href={img.licenceUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {img.licence}
                        </a>
                      ) : (
                        img.licence
                      )}
                      , Wikimedia Commons ({img.changes})
                    </span>
                  </figcaption>
                </figure>
              );
            })}
        </section>
      ))}
      <aside className="theory-example">
        <h3>{e('Further reading', 'Další studium')}</h3>
        <ul>
          {c.reading.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </aside>
      <p className="scope-note">
        {e(
          'Study text, not veterinary advice: it describes anatomy and typical findings, not diagnosis or treatment. An animal with signs like these needs a veterinarian.',
          'Studijní text, ne veterinární rada: popisuje anatomii a typické nálezy, ne diagnostiku ani léčbu. Zvíře s podobnými příznaky patří k veterinárnímu lékaři.',
        )}
      </p>
    </article>
  );
}

export default function Conditions({
  language,
  e,
  initial,
  onSim,
}: {
  language: Language;
  e: E;
  initial?: string;
  onSim: (id: SimId) => void;
}) {
  const [open, setOpen] = useState(initial);
  const [query, setQuery] = useState('');
  const [system, setSystem] = useState<ConditionSystem | 'all'>('all');
  const current = conditions.find((c) => c.id === open);
  if (current)
    return (
      <Article
        c={current}
        language={language}
        e={e}
        onBack={() => {
          setOpen(undefined);
          writeUrl(null);
        }}
        onSim={onSim}
      />
    );
  const q = normalizeSearch(query.trim());
  const shown = conditions.filter(
    (c) =>
      (system === 'all' || c.system === system) &&
      (!q ||
        normalizeSearch(
          [c.name.cs, c.name.en, c.latin ?? '', summaryOf(c, language)].join(
            ' ',
          ),
        ).includes(q)),
  );
  const systems = Object.keys(systemNames) as ConditionSystem[];
  return (
    <div className="cond-list">
      <label className="cond-search">
        <span>{e('Search conditions', 'Hledat nemoc nebo úraz')}</span>
        <input
          type="search"
          value={query}
          onChange={(ev) => setQuery(ev.target.value)}
          placeholder={e(
            'e.g. hip, heart, disc',
            'např. kyčel, srdce, ploténka',
          )}
        />
      </label>
      <div
        className="sim-options cond-filter"
        role="group"
        aria-label={e('Body system', 'Tělesný systém')}
      >
        <button
          aria-pressed={system === 'all'}
          onClick={() => setSystem('all')}
        >
          {e('All', 'Vše')} ({conditions.length})
        </button>
        {systems.map((s) => (
          <button
            key={s}
            aria-pressed={system === s}
            onClick={() => setSystem(s)}
          >
            {local(systemNames[s], language)}
          </button>
        ))}
      </div>
      <div className="cond-grid">
        {shown.map((c) => (
          <button
            key={c.id}
            className="cond-card"
            onClick={() => {
              setOpen(c.id);
              writeUrl(c.id);
              window.scrollTo?.({ top: 0 });
            }}
          >
            <span className="cond-tag">
              {local(systemNames[c.system], language)}
              {c.species &&
                ` · ${c.species === 'cat' ? e('cat', 'kočka') : e('rabbit', 'králík')}`}
              {c.sim && ` · ${e('simulation', 'simulace')}`}
              {(c.images?.length ?? 0) > 0 && ` · ${e('photo', 'foto')}`}
            </span>
            <strong>{local(c.name, language)}</strong>
            <span className="cond-summary">{summaryOf(c, language)}</span>
          </button>
        ))}
        {shown.length === 0 && (
          <p className="muted">{e('Nothing found.', 'Nic nenalezeno.')}</p>
        )}
      </div>
    </div>
  );
}
