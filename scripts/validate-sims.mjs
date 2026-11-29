// Simulations: every topic has complete bilingual text and renders in both
// languages; text stays within a study aid (no dosing or treatment advice).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
const require = createRequire(import.meta.url),
  root = process.cwd();
const cache = new Map();
function load(name) {
  if (cache.has(name)) return cache.get(name);
  const base = path.join(root, 'app', name);
  const file = fs.existsSync(base + '.ts') ? base + '.ts' : base + '.tsx';
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  const exports = {};
  cache.set(name, exports);
  new Function('require', 'exports', code)(
    (s) =>
      s.endsWith('.json')
        ? JSON.parse(fs.readFileSync(path.join(root, 'app', s), 'utf8'))
        : s.startsWith('./')
          ? load(s.slice(2))
          : require(s),
    exports,
  );
  return exports;
}
const { simTopics } = load('sim-data'),
  { default: Simulations } = load('simulations');
const ids = simTopics.map((t) => t.id);
assert.equal(new Set(ids).size, ids.length, 'duplicate simulation id');
const texts = [];
const bi = (x, where) => {
  assert(x.en?.trim().length > 1 && x.cs?.trim().length > 1, where);
  assert(x.en !== x.cs || x.en.length < 12, `${where} left untranslated`);
  texts.push(x.en, x.cs);
};
for (const t of simTopics) {
  assert(['physiology', 'ageing', 'clinical'].includes(t.group), t.id);
  bi(t.title, `${t.id}.title`);
  bi(t.intro, `${t.id}.intro`);
  assert(t.sections.length >= 3, `${t.id} needs 3+ sections`);
  t.sections.forEach((s, i) => {
    bi(s.title, `${t.id}.sections.${i}.title`);
    bi(s.text, `${t.id}.sections.${i}.text`);
  });
  assert(t.quiz.length >= 3, `${t.id} needs 3+ questions`);
  t.quiz.forEach((q, i) => {
    bi(q.question, `${t.id}.quiz.${i}.question`);
    bi(q.answer, `${t.id}.quiz.${i}.answer`);
  });
  assert(t.reading.length >= 1, `${t.id} needs reading`);
  for (const language of ['en', 'cs']) {
    const html = renderToStaticMarkup(
      React.createElement(Simulations, { language, initial: t.id }),
    );
    assert(html.includes('<svg'), `${t.id} ${language} renders no figure`);
    assert(!/NaN|undefined/.test(html), `${t.id} ${language} has NaN`);
    assert(html.includes(t.title[language].replace(/'/g, '&#x27;')));
  }
}
// Condition reference.
const { conditions } = load('condition-data'),
  { figureExists } = load('condition-figures'),
  { default: Conditions } = load('conditions');
const images = JSON.parse(
  fs.readFileSync(path.join(root, 'app/condition-images.json'), 'utf8'),
);
const known = new Set(
  Object.keys(
    JSON.parse(fs.readFileSync(path.join(root, 'app/study-data.json'), 'utf8'))
      .parts,
  ),
);
for (const pack of ['organs', 'clinical'])
  for (const part of JSON.parse(
    fs.readFileSync(
      path.join(root, 'public/models', pack, 'catalog.json'),
      'utf8',
    ),
  ).parts)
    known.add(part.id);
const imageIds = new Set(images.map((i) => i.id));
const cids = conditions.map((c) => c.id);
assert.equal(new Set(cids).size, cids.length, 'duplicate condition id');
for (const c of conditions) {
  bi(c.name, `${c.id}.name`);
  assert(c.article.length >= 4, `${c.id} needs 4+ sections`);
  assert.equal(new Set(c.article.map((x) => x.kind)).size, c.article.length);
  c.article.forEach((x, i) => bi(x.text, `${c.id}.article.${i}`));
  const figs = c.article.filter((x) => x.figure).map((x) => x.figure);
  assert(figs.length >= 1, `${c.id} needs a figure`);
  for (const f of figs) assert(figureExists(f), `${c.id}: no figure ${f}`);
  if (c.sim) assert(ids.includes(c.sim), `${c.id}: no simulation ${c.sim}`);
  for (const part of c.parts ?? [])
    assert(known.has(part), `${c.id}: unknown atlas part ${part}`);
  for (const img of c.images ?? [])
    assert(imageIds.has(img), `${c.id}: unknown image ${img}`);
  assert(c.reading.length >= 1, `${c.id} needs reading`);
  for (const language of ['en', 'cs']) {
    const html = renderToStaticMarkup(
      React.createElement(Simulations, { language, condition: c.id }),
    );
    assert(html.includes('<svg'), `${c.id} ${language} renders no figure`);
    assert(!/NaN|undefined/.test(html), `${c.id} ${language} has NaN`);
  }
}
for (const language of ['en', 'cs']) {
  const html = renderToStaticMarkup(
    React.createElement(Conditions, {
      language,
      e: (en, cs) => (language === 'cs' ? cs : en),
      onSim: () => {},
    }),
  );
  assert.equal(html.match(/cond-card/g)?.length, conditions.length);
}
// Images: free licence, credited, on disk, and nothing unlisted ships.
for (const img of images) {
  assert(
    /^(CC0|CC BY(-SA)? [234]\.0|Public domain)$/.test(img.licence),
    `${img.id}: licence ${img.licence}`,
  );
  assert(img.author && img.changes, `${img.id}: credit`);
  assert(img.source.startsWith('https://commons.wikimedia.org/wiki/File:'));
  assert(fs.existsSync(path.join(root, 'public', img.file)), img.file);
  bi(img.caption, `${img.id}.caption`);
}
for (const f of fs.readdirSync(path.join(root, 'public/articles')))
  assert(
    images.some((i) => i.file === `articles/${f}`),
    `unlisted image public/articles/${f}`,
  );
for (const x of texts)
  assert(
    !/mg\/kg|\bdose\b|\bmg\b|dávk|tablet|léčba spočívá|therapy settings|�|TODO/i.test(
      x,
    ),
    `outside a study aid: ${x.slice(0, 60)}`,
  );
console.log(
  `simulations: ${simTopics.length} topics, ${conditions.length} condition articles, ${images.length} images in 2 languages`,
);
