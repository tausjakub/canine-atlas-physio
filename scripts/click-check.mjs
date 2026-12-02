// Click-through regression check for a built artifact (npm run build:demo).
// Opens every tab in English and Czech, clicks every visible button there,
// and fails on page errors, console errors, failed requests, broken images,
// unnamed controls, overlays that ignore Escape, or a tab lost on reload.
//   node scripts/click-check.mjs [--lang=en,cs]
// Requires: npx playwright install chromium
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const langs = (
  process.argv.find((a) => a.startsWith('--lang='))?.split('=')[1] ?? 'en,cs'
).split(',');
const root = path.resolve('dist/client');
const { basePath = '' } = JSON.parse(
  readFileSync(path.join(root, 'pages-build.json'), 'utf8'),
);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};
const server = createServer((req, res) => {
  let url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (basePath && url.startsWith(basePath)) url = url.slice(basePath.length);
  let file = path.join(root, url);
  if (!file.startsWith(root)) return res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory())
    file = path.join(file, 'index.html');
  if (!existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, {
    'content-type': types[path.extname(file)] ?? 'application/octet-stream',
  });
  res.end(readFileSync(file));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}${basePath}/`;

const browser = await chromium.launch({
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const problems = [];
// Language switch and destructive buttons are not part of the crawl.
const skip =
  /^(CZ|ENG|English|Čeština)$|reset|vymazat|smazat|delete|clear|log ?out|odhl/i;
const modal = '[role=dialog][aria-modal=true]';

for (const lang of langs) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  await context.addInitScript((l) => {
    localStorage.setItem('canine-atlas-language', l);
    window.print = () => {};
    window.confirm = () => true;
  }, lang);
  const page = await context.newPage();
  let where = `${lang} load`;
  const report = (msg) => problems.push(`[${where}] ${msg}`);
  page.on('pageerror', (e) => report(`page error: ${e.message}`));
  page.on(
    'console',
    (m) => m.type() === 'error' && report(`console: ${m.text().slice(0, 160)}`),
  );
  page.on(
    'response',
    (r) => r.status() >= 400 && report(`HTTP ${r.status()} ${r.url()}`),
  );
  page.on('dialog', (d) => d.dismiss());
  page.on('popup', (p) => p.close());
  await page.goto(origin, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);

  const closeOverlays = async () => {
    if (await page.locator(modal).count()) {
      await page.keyboard.press('Escape');
      await page.waitForTimeout(300);
      if (await page.locator(modal).count()) {
        report('overlay did not close on Escape');
        await page
          .locator(modal)
          .getByRole('button', { name: /^(Close|Zavřít)$/ })
          .first()
          .click({ timeout: 1000 })
          .catch(() => {});
      }
    }
    await page.evaluate(() =>
      document.querySelectorAll('dialog[open]').forEach((d) => d.close()),
    );
  };
  const tabs = await page.$$eval('nav.mode-tabs button', (b) =>
    b.map((x) => x.textContent.trim()),
  );
  for (const [n, tab] of tabs.entries()) {
    where = `${lang} ${tab}`;
    const open = async () => {
      await closeOverlays();
      await page.locator('nav.mode-tabs button').nth(n).click();
    };
    await open();
    await page.waitForTimeout(1000);
    const labels = await page.$$eval(
      'main button:not(nav.mode-tabs button)',
      (bs) =>
        bs
          .filter((b) => b.getClientRects().length && !b.disabled)
          .map((b) =>
            (b.getAttribute('aria-label') || b.textContent || '').trim(),
          ),
    );
    for (const label of [...new Set(labels)]
      .filter((l) => l && !skip.test(l))
      .slice(0, 80)) {
      where = `${lang} ${tab} > ${label.slice(0, 40)}`;
      const target = page
        .locator('main button:not(nav.mode-tabs button)')
        .filter({ hasText: label })
        .or(page.getByRole('button', { name: label, exact: true }))
        .first();
      if (!(await target.isVisible().catch(() => false))) continue;
      // A click can legitimately fail on a control that is busy or moved.
      await target.click({ timeout: 1500 }).catch(() => {});
      await page.waitForTimeout(200);
      await closeOverlays();
      const active = await page
        .locator('nav.mode-tabs button.active')
        .textContent()
        .catch(() => '');
      if (active?.trim() !== tab) await open();
    }
    where = `${lang} ${tab}`;
    const audit = await page.evaluate(() => {
      const out = [];
      for (const img of document.querySelectorAll('img'))
        if (img.complete && !img.naturalWidth && img.getAttribute('src'))
          out.push(`broken image ${img.getAttribute('src')}`);
      for (const el of document.querySelectorAll('button, a[href]'))
        if (
          el.getClientRects().length &&
          !(el.getAttribute('aria-label') || el.textContent || '').trim()
        )
          out.push(`unnamed ${el.tagName.toLowerCase()}.${el.className}`);
      const over =
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth;
      if (over > 1) out.push(`horizontal overflow ${over}px`);
      return [...new Set(out)];
    });
    audit.forEach(report);
    // The tab must survive a reload.
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    const after = (
      await page.locator('nav.mode-tabs button.active').textContent()
    ).trim();
    if (after !== tab) report(`reload lands on ${after}`);
  }
  await context.close();
  console.log(`${lang}: ${tabs.length} tabs crawled`);
}
await browser.close();
server.close();
const unique = [...new Set(problems)];
for (const p of unique) console.log(p);
console.log(unique.length ? `FAIL: ${unique.length} problems` : 'PASS');
process.exit(unique.length ? 1 : 0);
