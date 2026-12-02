import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  gate,
  passwordVerifier,
  results,
  safeNext,
} from '../security/gate.mjs';
const origin = 'https://atlas.test',
  password = 'Fixture-only-password-2026',
  env = {
    ATLAS_PASSWORD_VERIFIER: await passwordVerifier(password),
    ATLAS_SESSION_SECRET: Buffer.from(
      crypto.getRandomValues(new Uint8Array(32)),
    ).toString('base64url'),
  };
let calls = 0;
const serve = async () => {
  calls++;
  return new Response('protected data', {
    status: 206,
    headers: {
      'Content-Range': 'bytes 0-13/100',
      'Cache-Control': 'public, max-age=86400',
      'Access-Control-Allow-Origin': '*',
    },
  });
};
const run = (url = '/', options = {}, config = env, clock = {}) =>
  gate(new Request(origin + url, options), config, serve, clock);
for (const config of [
  {},
  { ATLAS_PASSWORD_VERIFIER: env.ATLAS_PASSWORD_VERIFIER },
  { ...env, ATLAS_SESSION_SECRET: 'bad' },
])
  assert.equal((await run('/', {}, config)).status, 503);
for (const path of [
  '/',
  '/?view=dorn',
  '/_next/static/app.js',
  '/index.rsc',
  '/library/canine-rehabilitation-1-50.pdf',
  '/study/dog-knee-museum.jpg',
  '/models/anatomy.bin',
])
  for (const method of ['GET', 'HEAD', 'OPTIONS'])
    assert.equal(
      (
        await run(path, {
          method,
          headers: { Range: 'bytes=0-10', 'If-None-Match': 'cached' },
        })
      ).status,
      401,
    );
assert.equal(calls, 0, 'Assets must never be called before authentication');
const page = await run('/?view=dorn', { headers: { Accept: 'text/html' } });
assert.equal(page.status, 401);
const html = await page.text();
assert(html.includes('type="password"'));
assert(!html.includes(password));
assert(!html.includes(env.ATLAS_PASSWORD_VERIFIER));
assert(!html.includes('<script'));
assert(!html.includes('/_next/'));
assert.equal(
  page.headers.get('referrer-policy'),
  'same-origin',
  'Native login forms must preserve their same-origin Origin header',
);
const post = (value, next = '/?view=dorn', extra = {}) => ({
  method: 'POST',
  headers: {
    Origin: origin,
    'Content-Type': 'application/x-www-form-urlencoded',
    ...extra,
  },
  body: new URLSearchParams({ password: value, next }),
});
assert.equal((await run('/_auth/login', post('wrong'))).status, 401);
assert.equal(
  (
    await run(
      '/_auth/login',
      post(password, '/', { Origin: 'https://other.test' }),
    )
  ).status,
  403,
);
assert.equal((await run('/_auth/login', { method: 'GET' })).status, 200);
assert.equal((await run('/_auth/logout')).status, 405);
for (const target of [
  '//elsewhere.test',
  '/\\elsewhere.test',
  '/\r\nx: y',
  'https://elsewhere.test',
  '/_auth/login',
  '/%2f%2felsewhere.test',
])
  assert.equal(new URL(safeNext(target, origin), origin).origin, origin);
const login = await run('/_auth/login', post(password));
assert.equal(login.status, 303);
assert.equal(login.headers.get('location'), '/?view=dorn');
const set = login.headers.get('set-cookie');
for (const flag of ['HttpOnly', 'Secure', 'SameSite=Strict', 'Path=/'])
  assert(set.includes(flag));
const cookie = set.split(';')[0];
assert(cookie.startsWith('__Host-atlas_session='));
assert(!cookie.includes(password));
const asset = await run('/library/example.pdf', {
  headers: { Cookie: cookie, Range: 'bytes=0-13' },
});
assert.equal(asset.status, 206);
assert.equal(calls, 1);
assert.equal(asset.headers.get('content-range'), 'bytes 0-13/100');
assert(asset.headers.get('cache-control').includes('no-store'));
assert.equal(asset.headers.get('access-control-allow-origin'), null);
const fallback = await gate(
  new Request(origin + '/example.pdf', {
    headers: { Cookie: cookie, Range: 'bytes=3-5' },
  }),
  env,
  async () =>
    new Response('0123456789', { headers: { 'Content-Length': '10' } }),
);
assert.equal(fallback.status, 206);
assert.equal(await fallback.text(), '345');
assert.equal(
  (await run('/', { headers: { Cookie: cookie + 'x' } })).status,
  401,
);
assert.equal(
  (
    await run('/', { headers: { Cookie: cookie } }, env, {
      now: Math.floor(Date.now() / 1000) + 9 * 3600,
    })
  ).status,
  401,
);
assert.equal(
  (
    await run(
      '/',
      { headers: { Cookie: cookie } },
      {
        ...env,
        ATLAS_PASSWORD_VERIFIER: await passwordVerifier(
          'A-different-fixture-password',
        ),
      },
    )
  ).status,
  401,
);
const logout = await run('/_auth/logout', {
  method: 'POST',
  headers: { Origin: origin, Cookie: cookie },
});
assert.equal(logout.status, 303);
assert(logout.headers.get('set-cookie').includes('Max-Age=0'));
const limited = await run('/_auth/login', post(password), {
  ...env,
  ATLAS_LOGIN_LIMIT: { limit: async () => ({ success: false }) },
});
assert.equal(limited.status, 429);
let cancelled = false;
const body = new ReadableStream({
  start(controller) {
    controller.enqueue(new Uint8Array(5000));
  },
  cancel() {
    cancelled = true;
  },
});
assert.equal(
  (
    await run('/_auth/login', {
      method: 'POST',
      headers: {
        Origin: origin,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body,
      duplex: 'half',
    })
  ).status,
  413,
);
assert(cancelled);
const config = JSON.parse(fs.readFileSync('wrangler.private.jsonc'));
assert.equal(config.assets.run_worker_first, true);
assert.equal(config.assets.binding, 'ASSETS');
assert.equal(
  config.assets.not_found_handling,
  'none',
  'Removed file URLs must not receive the atlas SPA instead of 404',
);
assert(fs.readFileSync('.gitignore', 'utf8').includes('.env*'));
const workflow = fs.readFileSync(
  '.github/workflows/private-deploy.yml',
  'utf8',
);
assert(
  !workflow.includes('deploy-pages@'),
  'Private branch must not publish unprotected Pages assets',
);
assert(workflow.includes('build:private'));
// Class dashboard endpoint: not configured without KV; anonymous aggregate with it.
{
  const u = new URL(origin + '/_api/results');
  const post = (body, o = origin) =>
    new Request(u, {
      method: 'POST',
      headers: { origin: o, 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
  assert.equal((await results(new Request(u), {}, u)).status, 501);
  const store = new Map();
  const kv = {
    get: async (k) => store.get(k) ?? null,
    put: async (k, v) => void store.set(k, v),
  };
  const e = { ATLAS_RESULTS: kv };
  assert.equal(
    (await results(post({ results: [] }, 'https://evil.test'), e, u)).status,
    403,
  );
  assert.equal((await results(post({ results: 'x' }), e, u)).status, 400);
  await results(
    post({
      results: [
        { id: 'Femoris_L', ok: true },
        { id: 'Femoris_L', ok: false },
        { id: '<b>', ok: true },
      ],
    }),
    e,
    u,
  );
  const agg = await (await results(new Request(u), e, u)).json();
  assert.deepEqual(agg, { Femoris_L: [1, 1] });
}
// Cohort licences: access codes, end dates, revocation, seats, branding.
{
  const kv = () => {
    const store = new Map();
    return {
      get: async (k) => store.get(k) ?? null,
      put: async (k, v) => void store.set(k, v),
    };
  };
  const now = Math.floor(Date.parse('2027-03-01T12:00:00Z') / 1000),
    clock = { now },
    licence = {
      id: 'acme-2027a',
      provider: 'Acme Physio',
      cohort: 'Spring 2027',
      verifier: await passwordVerifier('s3cret-cohort'),
      expires: '2027-06-30',
      seats: 2,
      brand: { name: 'Acme Physio', accent: '#3366aa' },
    },
    cohortEnv = (list, extra = {}) => ({
      ATLAS_SESSION_SECRET: env.ATLAS_SESSION_SECRET,
      ATLAS_LICENCES: JSON.stringify(list),
      ATLAS_SEATS: seats,
      ATLAS_RESULTS: kv(),
      ...extra,
    }),
    seats = kv();
  const e = cohortEnv([licence]);
  const ask = (url, options, config = e, at = clock) =>
    gate(new Request(origin + url, options), config, serve, at);
  const sessionOf = (res) =>
    res.headers
      .getSetCookie()
      .find((c) => c.startsWith('__Host-atlas_session='))
      .split(';')[0];
  const deviceOf = (res) =>
    res.headers
      .getSetCookie()
      .find((c) => c.startsWith('__Host-atlas_device='))
      ?.split(';')[0];
  // A licence alone is a valid configuration (no owner password needed).
  assert.equal((await ask('/', {})).status, 401);
  assert.equal(
    (await ask('/_auth/login', post('acme-2027a.wrong'))).status,
    401,
  );
  assert.equal(
    (await ask('/_auth/login', post('Fixture-only-password-2026'))).status,
    401,
    'The owner password does not open a cohort-only deployment',
  );
  const ok = await ask('/_auth/login', post('acme-2027a.s3cret-cohort'));
  assert.equal(ok.status, 303);
  const session = sessionOf(ok),
    device = deviceOf(ok);
  assert(device, 'A licence login sets a device cookie');
  const maxAge = Number(/Max-Age=(\d+)/.exec(ok.headers.getSetCookie()[1])[1]);
  assert(maxAge <= 8 * 3600);
  const info = await (
    await ask('/_auth/session', { headers: { cookie: session } })
  ).json();
  assert.deepEqual(info, {
    authenticated: true,
    licence: {
      provider: 'Acme Physio',
      cohort: 'Spring 2027',
      expires: '2027-06-30',
    },
  });
  const brand = await ask('/branding.json', { headers: { cookie: session } });
  assert.deepEqual(await brand.json(), licence.brand);
  // Results are kept per licence.
  await ask('/_api/results', {
    method: 'POST',
    headers: { cookie: session, origin, 'content-type': 'application/json' },
    body: JSON.stringify({ results: [{ id: 'Femoris_L', ok: true }] }),
  });
  assert.equal(
    await e.ATLAS_RESULTS.get('aggregate:acme-2027a'),
    '{"Femoris_L":[1,0]}',
  );
  assert.equal(await e.ATLAS_RESULTS.get('aggregate'), null);
  // Seats: the same device logs in again; a second device fits; a third does not.
  const again = await ask(
    '/_auth/login',
    post('acme-2027a.s3cret-cohort', '/', { cookie: device }),
  );
  assert.equal(again.status, 303);
  assert.equal(deviceOf(again), device);
  assert.equal(
    (await ask('/_auth/login', post('acme-2027a.s3cret-cohort'))).status,
    303,
  );
  const full = await ask('/_auth/login', post('acme-2027a.s3cret-cohort'));
  assert.equal(full.status, 403);
  assert((await full.text()).includes('seats'));
  // The session ends with the licence: end date, revocation and rotation.
  const ended = { now: Math.floor(Date.parse('2027-07-01T00:00:01Z') / 1000) };
  assert.equal(
    (await ask('/', { headers: { cookie: session } }, e, ended)).status,
    401,
  );
  assert.equal(
    (
      await ask(
        '/_auth/login',
        post('acme-2027a.s3cret-cohort', '/', { cookie: device }),
        e,
        ended,
      )
    ).status,
    403,
  );
  const lastDay = {
    now: Math.floor(Date.parse('2027-06-30T23:00:00Z') / 1000),
  };
  const late = await ask(
    '/_auth/login',
    post('acme-2027a.s3cret-cohort', '/', { cookie: device }),
    e,
    lastDay,
  );
  assert(
    Number(/Max-Age=(\d+)/.exec(late.headers.getSetCookie()[1])[1]) <= 3600,
    'A session never outlives its licence',
  );
  const revoked = cohortEnv([{ ...licence, revoked: true }]);
  assert.equal(
    (await ask('/', { headers: { cookie: session } }, revoked)).status,
    401,
  );
  const rotated = cohortEnv([
    { ...licence, verifier: await passwordVerifier('new-code') },
  ]);
  assert.equal(
    (await ask('/', { headers: { cookie: session } }, rotated)).status,
    401,
  );
  assert.equal(
    (await ask('/', { headers: { cookie: session } })).status,
    206,
    'An active licence session reaches assets',
  );
  // Owner password and licences side by side.
  const both = cohortEnv([licence], {
    ATLAS_PASSWORD_VERIFIER: env.ATLAS_PASSWORD_VERIFIER,
  });
  assert.equal((await ask('/_auth/login', post(password), both)).status, 303);
  // Malformed licences are ignored, never trusted.
  assert.equal(
    (await ask('/', {}, cohortEnv([{ id: 'x', verifier: 'nope' }]))).status,
    503,
  );
}
{
  // Subscriptions: `licence.mjs renew` extends the paid-through date.
  const { execFileSync } = await import('node:child_process'),
    os = await import('node:os'),
    path = await import('node:path');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'atlas-licence-')),
    script = path.resolve('scripts/licence.mjs'),
    run = (...args) =>
      execFileSync(process.execPath, [script, ...args], {
        cwd: dir,
        encoding: 'utf8',
        stdio: 'pipe',
      }),
    stored = () =>
      JSON.parse(
        fs
          .readFileSync(path.join(dir, '.env.private.local'), 'utf8')
          .match(/^ATLAS_LICENCES=(.*)$/m)[1],
      );
  const addMonths = (n) => {
    const d = new Date();
    d.setUTCMonth(d.getUTCMonth() + n);
    return d.toISOString().slice(0, 10);
  };
  try {
    const nextYear = new Date().getUTCFullYear() + 1;
    run(
      'add',
      '--id',
      'sub-a',
      '--provider',
      'A',
      '--expires',
      `${nextYear}-01-31`,
    );
    run('renew', '--id', 'sub-a');
    assert.equal(stored()[0].expires, `${nextYear}-02-28`, 'Month end clamps');
    run('renew', '--id', 'sub-a', '--months', '12');
    assert.equal(stored()[0].expires, `${nextYear + 1}-02-28`);
    // A lapsed subscription restarts from today, not from its old end.
    const file = path.join(dir, '.env.private.local'),
      text = fs.readFileSync(file, 'utf8');
    fs.writeFileSync(
      file,
      text.replace(/"expires":"[^"]+"/, '"expires":"2020-01-15"'),
    );
    run('renew', '--id', 'sub-a');
    const now = new Date().getUTCDate();
    if (now <= 28) assert.equal(stored()[0].expires, addMonths(1));
    run('add', '--id', 'sub-b', '--provider', 'B');
    if (now <= 28)
      assert.equal(
        stored()[1].expires,
        addMonths(1),
        'Default term is one month',
      );
    assert.throws(
      () => run('renew', '--id', 'sub-b', '--months', '13'),
      /1 to 12/,
    );
    run('revoke', '--id', 'sub-b');
    assert.throws(() => run('renew', '--id', 'sub-b'), /is revoked/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
console.log(
  'PASS: fail-closed auth, no pre-login assets, password verification, signed secure sessions, expiry/rotation/tampering, safe redirects, CSRF origins, body limit, login throttling, logout, private deployment routing, anonymous results endpoint, cohort licences (codes, end dates, revocation, rotation, seats, branding, per-cohort results), subscription renewals.',
);
