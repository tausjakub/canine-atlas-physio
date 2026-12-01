import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('dist/client');
const { basePath } = JSON.parse(
  fs.readFileSync(path.join(root, 'pages-build.json'), 'utf8'),
);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let assets = 0;
for (const [, url] of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  if (!url.startsWith('/') || url.startsWith('//')) continue;
  assert(url.startsWith(basePath + '/'), 'Unprefixed HTML asset: ' + url);
  const local = url.slice(basePath.length).split('?')[0];
  assert(fs.existsSync(path.join(root, local)), 'Missing HTML asset: ' + url);
  assets++;
}
assert(assets > 0, 'No generated assets found');
assert(fs.existsSync(path.join(root, '.nojekyll')));
for (const p of [
  'models/anatomy.bin',
  'models/catalog.json',
  'models/LICENSE-MODEL.txt',
  'study/dog-skeleton-museum.jpg',
  'study/dog-knee-museum.jpg',
  ...['calm-approach', 'gentle-touch', 'walking-observation'].map(
    (name) => `study/practice/${name}.webp`,
  ),
])
  assert(fs.existsSync(path.join(root, p)), p);
// Cat and rabbit atlases: catalog byte counts must match their binaries, and
// no third-party scan or sculpt geometry may ship.
for (const species of [
  'cat',
  'rabbit',
  'organs',
  'cat/organs',
  'rabbit/organs',
  'clinical',
  'cat/clinical',
  'rabbit/clinical',
  'ferret',
  'guinea_pig',
  'ferret/organs',
  'guinea_pig/organs',
  'ferret/clinical',
  'guinea_pig/clinical',
]) {
  const atlas = JSON.parse(
    fs.readFileSync(path.join(root, 'models', species, 'catalog.json'), 'utf8'),
  );
  assert.equal(
    fs.statSync(path.join(root, atlas.binaryPath)).size,
    atlas.bytes,
  );
  for (const name of fs.readdirSync(path.join(root, 'models', species)))
    assert(
      /^(catalog.json|anatomy.bin)$/.test(name) ||
        (['organs', 'clinical'].includes(name) && !species.includes('/')),
      'Unexpected species asset: ' + name,
    );
}
const { edition = 'demo', library = false } = JSON.parse(
  fs.readFileSync(path.join(root, 'pages-build.json'), 'utf8'),
);
const books = JSON.parse(fs.readFileSync('app/library-data.json', 'utf8'));
assert(
  !books.some((book) => book.id === 'dorn-method-dogs'),
  'Removed Dorn document must not return to the library',
);
// Walk the whole artifact: the public demo must not ship licensed material.
const files = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else files.push(path.relative(root, file).split(path.sep).join('/'));
  }
})(root);
for (const name of files)
  assert(
    !/(^|\/)dorn-(?:method-dogs-.*\.pdf|preview-.*\.jpg)$/.test(name),
    'Removed Dorn document asset remains in the build: ' + name,
  );
// The owner's own material (Dorn course, personal plan) ships only in the
// owner's private build, never in the public demo or a sold cohort edition.
if (edition !== 'private') {
  const owner = files.filter((name) =>
    /(^|\/)(dorn-|personal-plan)[^/]*\.js$/.test(name),
  );
  assert.deepEqual(owner, [], 'Owner-only chunks leaked into the ' + edition);
  const text = files
    .filter((name) => /\.(?:js|html)$/.test(name))
    .map((name) => fs.readFileSync(path.join(root, name), 'utf8'))
    .join('\n');
  for (const marker of ['canine-atlas-personal-plan', 'dorn-animation-heading'])
    assert(
      !text.includes(marker),
      `Owner-only content (${marker}) leaked into the ${edition}`,
    );
}
let count = 0;
if (library) {
  assert.equal(edition, 'private', 'The book library is private-only');
  for (const book of books)
    for (const section of book.parts) {
      assert.equal(
        fs.statSync(path.join(root, section.url)).size,
        section.bytes,
      );
      count++;
    }
} else {
  const pdfs = files.filter((name) => /\.pdf$/i.test(name));
  assert.deepEqual(
    pdfs,
    [],
    'PDF files must not ship without the private gate',
  );
  const bundles = files
    .filter((name) => /\.(?:js|html)$/.test(name))
    .map((name) => fs.readFileSync(path.join(root, name), 'utf8'))
    .join('\n');
  assert(
    !bundles.includes('?book='),
    'Book reader links leaked into the build',
  );
  if (edition === 'demo')
    assert(
      !bundles.includes('/_auth/session'),
      'Private session code leaked into the public demo',
    );
}
// All runtime asset URLs must use the same deployment prefix as the bundles.
for (const file of [
  'page',
  'scene',
  'library',
  'book-reading',
  'exam-quiz',
  'study-visuals',
  'practical-study',
  'theory-chapter',
]) {
  const source = fs.readFileSync('app/' + file + '.tsx', 'utf8');
  assert(source.includes('sitePath('), file);
  assert(
    !/fetch\(['"]\/|(?:src|href)=['"]\/(?!\/)/.test(source),
    'Root-only URL in ' + file,
  );
}
console.log(
  'PASS: Pages base ' +
    (basePath || '/') +
    '; ' +
    assets +
    ' HTML assets, 3D model, study images and ' +
    count +
    ' PDF sections (' +
    edition +
    ' edition).',
);
