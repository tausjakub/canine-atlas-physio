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
for (const x of texts)
  assert(
    !/mg\/kg|\bdose\b|dávk|�|TODO/i.test(x),
    `outside a study aid: ${x.slice(0, 60)}`,
  );
console.log(`simulations: ${simTopics.length} topics in 2 languages`);
