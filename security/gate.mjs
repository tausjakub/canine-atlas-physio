import { loginPage } from './login-page.mjs';
const encoder = new TextEncoder(),
  TTL = 8 * 60 * 60;
const to64 = (bytes) =>
  btoa(String.fromCharCode(...new Uint8Array(bytes)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
const from64 = (value) =>
  Uint8Array.from(atob(value.replace(/-/g, '+').replace(/_/g, '/')), (c) =>
    c.charCodeAt(0),
  );
const equal = (a, b) => {
  let difference = a.length ^ b.length;
  for (let i = 0; i < a.length; i++) difference |= a[i] ^ (b[i] ?? 0);
  return difference === 0;
};
export async function passwordVerifier(
  password,
  salt = crypto.getRandomValues(new Uint8Array(16)),
  iterations = 100000,
) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const hash = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations },
    key,
    256,
  );
  return `pbkdf2-sha256$${iterations}$${to64(salt)}$${to64(hash)}`;
}
function validVerifier(verifier) {
  try {
    const p = verifier?.split('$');
    return (
      p?.length === 4 &&
      p[0] === 'pbkdf2-sha256' &&
      /^\d+$/.test(p[1]) &&
      Number(p[1]) >= 100000 &&
      Number(p[1]) <= 1000000 &&
      from64(p[2]).length >= 16 &&
      from64(p[3]).length === 32
    );
  } catch {
    return false;
  }
}
// Cohort licences (ATLAS_LICENCES, a JSON array). Each one:
//   { id, provider, cohort, verifier, expires: 'YYYY-MM-DD', seats?, brand?, revoked? }
// An access code is "<id>.<secret>": the id picks the licence and the secret
// is checked against its PBKDF2 verifier. Access ends after the expiry day (UTC).
const licenceId = /^[a-z0-9][a-z0-9-]{1,39}$/;
export function licences(env) {
  try {
    const list = JSON.parse(env.ATLAS_LICENCES || '[]');
    return Array.isArray(list)
      ? list.filter(
          (l) =>
            l &&
            licenceId.test(l.id) &&
            typeof l.provider === 'string' &&
            /^\d{4}-\d{2}-\d{2}$/.test(l.expires) &&
            validVerifier(l.verifier),
        )
      : [];
  } catch {
    return [];
  }
}
export const licenceEnd = (l) =>
  Math.floor(Date.parse(l.expires + 'T23:59:59Z') / 1000);
function activeLicence(env, id, now) {
  const l = licences(env).find((x) => x.id === id);
  return l && !l.revoked && licenceEnd(l) > now ? l : undefined;
}
function validConfig(env) {
  try {
    return (
      from64(env.ATLAS_SESSION_SECRET).length >= 32 &&
      (validVerifier(env.ATLAS_PASSWORD_VERIFIER) || licences(env).length > 0)
    );
  } catch {
    return false;
  }
}
async function verifyPassword(password, verifier) {
  try {
    const [, iterations, salt, expected] = verifier.split('$'),
      actual = await passwordVerifier(
        password,
        from64(salt),
        Number(iterations),
      );
    return equal(
      encoder.encode(actual.split('$')[3]),
      encoder.encode(expected),
    );
  } catch {
    return false;
  }
}
const signingKey = (secret) =>
  crypto.subtle.importKey(
    'raw',
    from64(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  );
const revision = async (verifier) =>
  to64(
    (await crypto.subtle.digest('SHA-256', encoder.encode(verifier))).slice(
      0,
      12,
    ),
  );
export function safeNext(value, origin) {
  try {
    if (
      typeof value !== 'string' ||
      !value.startsWith('/') ||
      value.startsWith('//') ||
      // Control characters in a redirect target allow header injection.
      // oxlint-disable-next-line no-control-regex
      /[\\\r\n\x00-\x1f]/.test(value)
    )
      return '/';
    const url = new URL(value, origin);
    if (url.origin !== origin || url.pathname.startsWith('/_auth')) return '/';
    return url.pathname + url.search;
  } catch {
    return '/';
  }
}
async function issueSession(env, origin, now, licence) {
  const payload = to64(
    encoder.encode(
      JSON.stringify({
        iat: now,
        exp: Math.min(now + TTL, licence ? licenceEnd(licence) : Infinity),
        aud: origin,
        ver: await revision(licence?.verifier ?? env.ATLAS_PASSWORD_VERIFIER),
        nonce: to64(crypto.getRandomValues(new Uint8Array(18))),
        ...(licence ? { lic: licence.id } : {}),
      }),
    ),
  );
  return (
    payload +
    '.' +
    to64(
      await crypto.subtle.sign(
        'HMAC',
        await signingKey(env.ATLAS_SESSION_SECRET),
        encoder.encode(payload),
      ),
    )
  );
}
async function sessionValid(request, env, name, now) {
  try {
    const token = request.headers
      .get('cookie')
      ?.split(';')
      .map((s) => s.trim())
      .find((s) => s.startsWith(name + '='))
      ?.slice(name.length + 1);
    if (!token || token.length > 2048) return false;
    const parts = token.split('.');
    if (
      parts.length !== 2 ||
      !(await crypto.subtle.verify(
        'HMAC',
        await signingKey(env.ATLAS_SESSION_SECRET),
        from64(parts[1]),
        encoder.encode(parts[0]),
      ))
    )
      return false;
    const p = JSON.parse(new TextDecoder().decode(from64(parts[0])));
    // A revoked, expired or rotated licence ends its sessions at once.
    const licence = p.lic === undefined ? null : activeLicence(env, p.lic, now);
    if (licence === undefined) return false;
    const verifier = licence ? licence.verifier : env.ATLAS_PASSWORD_VERIFIER;
    return Number.isInteger(p.iat) &&
      Number.isInteger(p.exp) &&
      p.iat <= now + 30 &&
      p.iat > now - TTL &&
      p.exp > now &&
      p.exp <= p.iat + TTL &&
      p.aud === new URL(request.url).origin &&
      validVerifier(verifier) &&
      p.ver === (await revision(verifier))
      ? { licence }
      : false;
  } catch {
    return false;
  }
}
// Seat cap: each browser gets a random device id; a licence admits at most
// `seats` devices, kept in KV (ATLAS_SEATS). Without the binding there is no cap.
async function takeSeat(env, licence, device, now) {
  if (!licence.seats || !env.ATLAS_SEATS) return true;
  // shortcut: KV is eventually consistent, so two devices logging in at the
  // same moment can both take the last seat; fine for a commercial cap.
  try {
    const key = 'seats:' + licence.id,
      devices = JSON.parse((await env.ATLAS_SEATS.get(key)) || '{}');
    if (!(device in devices) && Object.keys(devices).length >= licence.seats)
      return false;
    devices[device] = now;
    await env.ATLAS_SEATS.put(key, JSON.stringify(devices));
  } catch {
    // A KV outage must not lock a paying group out: the cap is not security.
  }
  return true;
}
// no-referrer also turns Origin into "null" on native HTML form submissions,
// which makes our strict same-origin login/logout checks reject the browser.
const baseHeaders = {
  'Cache-Control': 'private, no-store, max-age=0',
  Pragma: 'no-cache',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'X-Robots-Tag': 'noindex, nofollow',
};
function response(body, status = 200, headers = {}) {
  return new Response(body, {
    status,
    headers: { ...baseHeaders, ...headers },
  });
}
// error: false, true (wrong password or code), 'expired' or 'seats'.
function login(next, error = false, status = 200) {
  return response(loginPage(next, error), status, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Security-Policy':
      "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
  });
}
async function boundedForm(request) {
  if (!request.body) return '';
  const reader = request.body.getReader(),
    decoder = new TextDecoder();
  let total = 0,
    text = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > 4096) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
    return text + decoder.decode();
  } finally {
    reader.releaseLock();
  }
}
// Some ASSETS runtimes ignore Range and return the complete file. Preserve PDF
// seeking without buffering that file, and only after authentication succeeds.
async function rangedAsset(asset, request, knownSize) {
  const range = request.headers.get('range'),
    size = Number(asset.headers.get('content-length') || knownSize);
  const encoding = asset.headers.get('content-encoding');
  if (
    !range ||
    asset.status !== 200 ||
    !asset.body ||
    !Number.isSafeInteger(size) ||
    size <= 0 ||
    (encoding && encoding !== 'identity')
  )
    return asset;
  const ifRange = request.headers.get('if-range');
  if (
    ifRange &&
    ifRange !== asset.headers.get('etag') &&
    ifRange !== asset.headers.get('last-modified')
  )
    return asset;
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  let start = 0,
    end = size - 1;
  if (match && (match[1] || match[2])) {
    start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
    end = match[1] && match[2] ? Math.min(Number(match[2]), end) : end;
  }
  if (
    !match ||
    (!match[1] && !match[2]) ||
    !Number.isSafeInteger(start) ||
    !Number.isSafeInteger(end) ||
    start > end ||
    start >= size
  ) {
    await asset.body.cancel();
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${size}` },
    });
  }
  const reader = asset.body.getReader();
  let offset = 0;
  const body = new ReadableStream({
    async pull(controller) {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) {
          controller.close();
          return;
        }
        const from = Math.max(0, start - offset),
          to = Math.min(value.length, end + 1 - offset);
        offset += value.length;
        if (to > from) controller.enqueue(value.subarray(from, to));
        if (offset > end) {
          controller.close();
          await reader.cancel();
          return;
        }
        if (to > from) return;
      }
    },
    cancel(reason) {
      return reader.cancel(reason);
    },
  });
  const headers = new Headers(asset.headers);
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  headers.set('Accept-Ranges', 'bytes');
  return new Response(body, { status: 206, headers });
}
// Class dashboard: anonymous, opt-in spotter results per structure for the
// cohort, kept as one aggregate in the ATLAS_RESULTS KV namespace (no names,
// no per-student records). Without the binding the endpoint reports 501.
export async function results(request, env, url, licence = null) {
  const key = licence ? 'aggregate:' + licence.id : 'aggregate';
  const json = (body, status = 200) =>
    response(JSON.stringify(body), status, {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    });
  if (!env.ATLAS_RESULTS) return json({ error: 'not configured' }, 501);
  const read = async () =>
    JSON.parse((await env.ATLAS_RESULTS.get(key)) || '{}');
  if (request.method === 'GET') return json(await read());
  if (request.method !== 'POST')
    return response('Method not allowed', 405, { Allow: 'GET, POST' });
  if (request.headers.get('origin') !== url.origin)
    return response('Origin denied', 403);
  if (Number(request.headers.get('content-length') || 0) > 8192)
    return response('Request too large', 413);
  let items;
  try {
    items = JSON.parse((await request.text()).slice(0, 8192)).results;
  } catch {
    return response('Bad request', 400);
  }
  if (!Array.isArray(items) || items.length > 60)
    return response('Bad request', 400);
  const agg = await read();
  for (const item of items) {
    if (
      !item ||
      typeof item.id !== 'string' ||
      !/^[\w().-]{1,80}$/.test(item.id) ||
      typeof item.ok !== 'boolean'
    )
      continue;
    const [right, wrong] = agg[item.id] ?? [0, 0];
    agg[item.id] = item.ok ? [right + 1, wrong] : [right, wrong + 1];
  }
  await env.ATLAS_RESULTS.put(key, JSON.stringify(agg));
  return json({ saved: items.length });
}

export async function gate(
  request,
  env,
  serveAssets,
  { now = Math.floor(Date.now() / 1000), assetSizes } = {},
) {
  const url = new URL(request.url),
    local =
      env.ALLOW_INSECURE_LOCAL === 'true' &&
      ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname);
  if (url.protocol !== 'https:' && !local)
    return response(null, 308, {
      Location: 'https://' + url.host + url.pathname + url.search,
    });
  if (!validConfig(env))
    return response(
      'Private atlas is not configured. Configure the server secrets before serving content.',
      503,
      { 'Content-Type': 'text/plain; charset=utf-8' },
    );
  const name = local ? 'atlas_session' : '__Host-atlas_session',
    cookie = (token) =>
      `${name}=${token}; Path=/; HttpOnly; SameSite=Strict${local ? '' : '; Secure'}`;
  const session = await sessionValid(request, env, name, now),
    authenticated = !!session,
    licence = session ? session.licence : null;
  if (url.pathname === '/_auth/login') {
    if (request.method === 'GET')
      return login(safeNext(url.searchParams.get('next'), url.origin));
    if (request.method !== 'POST')
      return response('Method not allowed', 405, { Allow: 'GET, POST' });
    if (request.headers.get('origin') !== url.origin)
      return response('Origin denied', 403);
    if (env.ATLAS_LOGIN_LIMIT) {
      const limit = await env.ATLAS_LOGIN_LIMIT.limit({
        key: request.headers.get('cf-connecting-ip') || 'unknown',
      });
      if (!limit.success)
        return response('Too many attempts. Try again in a minute.', 429, {
          'Retry-After': '60',
        });
    }
    if (
      !request.headers
        .get('content-type')
        ?.startsWith('application/x-www-form-urlencoded')
    )
      return response('Unsupported form', 415);
    if (Number(request.headers.get('content-length') || 0) > 4096)
      return response('Request too large', 413);
    const text = await boundedForm(request);
    if (text === null) return response('Request too large', 413);
    const form = new URLSearchParams(text),
      next = safeNext(form.get('next'), url.origin),
      password = form.get('password') || '';
    if (!password || password.length > 256) return login(next, true, 401);
    // "<licence id>.<secret>" is a cohort code; anything else the owner password.
    const dot = password.indexOf('.'),
      coded =
        dot > 0 && licences(env).find((l) => l.id === password.slice(0, dot));
    let granted = null;
    if (coded) {
      if (!(await verifyPassword(password.slice(dot + 1), coded.verifier)))
        return login(next, true, 401);
      if (coded.revoked || licenceEnd(coded) <= now)
        return login(next, 'expired', 403);
      granted = coded;
    } else if (
      !validVerifier(env.ATLAS_PASSWORD_VERIFIER) ||
      !(await verifyPassword(password, env.ATLAS_PASSWORD_VERIFIER))
    )
      return login(next, true, 401);
    const headers = new Headers(baseHeaders);
    headers.set('Location', next);
    if (granted) {
      const deviceName = local ? 'atlas_device' : '__Host-atlas_device',
        known = request.headers
          .get('cookie')
          ?.split(';')
          .map((s) => s.trim())
          .find((s) => s.startsWith(deviceName + '='))
          ?.slice(deviceName.length + 1),
        device =
          known && /^[\w-]{16,64}$/.test(known)
            ? known
            : to64(crypto.getRandomValues(new Uint8Array(18)));
      if (!(await takeSeat(env, granted, device, now)))
        return login(next, 'seats', 403);
      headers.append(
        'Set-Cookie',
        `${deviceName}=${device}; Path=/; HttpOnly; SameSite=Strict${local ? '' : '; Secure'}; Max-Age=34560000`,
      );
    }
    const token = await issueSession(env, url.origin, now, granted);
    headers.append(
      'Set-Cookie',
      cookie(token) +
        `; Max-Age=${Math.min(TTL, granted ? licenceEnd(granted) - now : TTL)}`,
    );
    return new Response(null, { status: 303, headers });
  }
  if (url.pathname === '/_auth/logout') {
    if (request.method !== 'POST')
      return response('Method not allowed', 405, { Allow: 'POST' });
    if (request.headers.get('origin') !== url.origin)
      return response('Origin denied', 403);
    return response(null, 303, {
      Location: '/_auth/login',
      'Set-Cookie': cookie('') + '; Max-Age=0',
      'Clear-Site-Data': '"cache"',
    });
  }
  if (url.pathname === '/_auth/session')
    return response(
      JSON.stringify({
        authenticated,
        ...(licence
          ? {
              licence: {
                provider: licence.provider,
                cohort: licence.cohort ?? '',
                expires: licence.expires,
              },
            }
          : {}),
      }),
      authenticated ? 200 : 401,
      { 'Content-Type': 'application/json' },
    );
  if (!authenticated) {
    const navigation =
      request.method === 'GET' &&
      (request.headers.get('sec-fetch-dest') === 'document' ||
        request.headers.get('accept')?.includes('text/html'));
    return navigation
      ? login(safeNext(url.pathname + url.search, url.origin), false, 401)
      : response(
          request.method === 'HEAD' ? null : 'Sign in to access this atlas.',
          401,
          { 'Content-Type': 'text/plain; charset=utf-8' },
        );
  }
  if (url.pathname === '/_api/results')
    return results(request, env, url, licence);
  // Each licence brings its provider's branding (the app reads /branding.json).
  if (url.pathname === '/branding.json' && licence?.brand)
    return response(JSON.stringify(licence.brand), 200, {
      'Content-Type': 'application/json',
    });
  if (request.method !== 'GET' && request.method !== 'HEAD')
    return response('Method not allowed', 405, { Allow: 'GET, HEAD' });
  const asset = await rangedAsset(
      await serveAssets(request),
      request,
      assetSizes?.[decodeURIComponent(url.pathname)],
    ),
    headers = new Headers(asset.headers);
  for (const [name, value] of Object.entries(baseHeaders))
    headers.set(name, value);
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.delete('access-control-allow-origin');
  headers.append('Vary', 'Cookie');
  return new Response(asset.body, {
    status: asset.status,
    statusText: asset.statusText,
    headers,
  });
}
