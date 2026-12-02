// Issue and manage cohort subscriptions for the gated edition (see
// docs/BUSINESS-MODEL.md). A subscription is a licence whose end date is the
// paid-through date; `renew` extends it after each payment. Licences live in
// the ignored .env.private.local as ATLAS_LICENCES (one JSON line); only
// salted verifiers are stored, and a new access code is printed once.
//   node scripts/licence.mjs add --id acme-2027a --provider "Acme Physio" \
//        --cohort "Spring 2027" --months 1 (or --expires 2027-06-30) [--seats 60] \
//        [--brand-name "Acme Physio"] [--brand-accent #3366aa] [--brand-logo /brand/acme.png]
//   node scripts/licence.mjs renew --id acme-2027a [--months 12]  (after a payment; default 1)
//   node scripts/licence.mjs list
//   node scripts/licence.mjs revoke --id acme-2027a
//   node scripts/licence.mjs rotate --id acme-2027a     (new code, old one stops)
//   node scripts/licence.mjs export                     (JSON for the Worker secret)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { passwordVerifier } from '../security/gate.mjs';

const file = '.env.private.local';
const [command, ...rest] = process.argv.slice(2);
const opt = (name) => {
  const i = rest.indexOf('--' + name);
  return i >= 0 ? rest[i + 1] : undefined;
};
const fail = (message) => {
  console.error(message);
  process.exit(1);
};

const lines = existsSync(file) ? readFileSync(file, 'utf8').split(/\r?\n/) : [];
const value = (key) =>
  lines.find((l) => l.startsWith(key + '='))?.slice(key.length + 1);
let list = JSON.parse(value('ATLAS_LICENCES') || '[]');
const save = () => {
  const kept = lines.filter((l) => l && !l.startsWith('ATLAS_LICENCES='));
  // A cohort-only deployment still needs a session signing key.
  if (!kept.some((l) => l.startsWith('ATLAS_SESSION_SECRET=')))
    kept.push(
      'ATLAS_SESSION_SECRET=' +
        Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString(
          'base64url',
        ),
    );
  kept.push('ATLAS_LICENCES=' + JSON.stringify(list));
  writeFileSync(file, kept.join('\n') + '\n', { mode: 0o600 });
};
// 16 characters from an alphabet without look-alikes (about 80 bits).
const secret = () => {
  const alphabet = '23456789ABCDEFGHJKMNPQRSTUVWXYZ',
    bytes = crypto.getRandomValues(new Uint8Array(16));
  return [...bytes]
    .map((b) => alphabet[b % alphabet.length])
    .join('')
    .replace(/(.{4})(?!$)/g, '$1-');
};
// Calendar months, clamped to the last day (Jan 31 + 1 month = Feb 28).
const addMonths = (iso, n) => {
  const [y, m, d] = iso.split('-').map(Number),
    last = new Date(Date.UTC(y, m - 1 + n + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + n, Math.min(d, last)))
    .toISOString()
    .slice(0, 10);
};
const today = () => new Date().toISOString().slice(0, 10);
const months = () => {
  const n = opt('months') ?? '1';
  if (!/^([1-9]|1[0-2])$/.test(n)) fail('--months: 1 to 12');
  return Number(n);
};
const find = (id) =>
  list.find((l) => l.id === id) ?? fail(`No licence with id "${id}".`);
const issue = async (licence) => {
  const code = secret();
  licence.verifier = await passwordVerifier(code);
  return `${licence.id}.${code}`;
};

if (command === 'add') {
  const id = opt('id'),
    provider = opt('provider'),
    expires = opt('expires') ?? addMonths(today(), months()),
    seats = opt('seats');
  if (!/^[a-z0-9][a-z0-9-]{1,39}$/.test(id ?? ''))
    fail('--id: 2-40 lowercase letters, digits and hyphens, e.g. acme-2027a');
  if (list.some((l) => l.id === id)) fail(`Licence "${id}" already exists.`);
  if (!provider) fail('--provider is required');
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(expires ?? '') ||
    Number.isNaN(Date.parse(expires)) ||
    Date.parse(expires + 'T23:59:59Z') < Date.now()
  )
    fail('--expires: a future date as YYYY-MM-DD');
  if (seats !== undefined && !/^[1-9]\d{0,4}$/.test(seats))
    fail('--seats: a whole number of devices');
  const accent = opt('brand-accent'),
    logo = opt('brand-logo');
  if (accent && !/^#[0-9a-f]{6}$/i.test(accent))
    fail('--brand-accent: #rrggbb');
  if (logo && !/^\/[\w./-]+$/.test(logo))
    fail('--brand-logo: a path inside the site, e.g. /brand/acme.png');
  const licence = {
    id,
    provider: provider.slice(0, 80),
    cohort: (opt('cohort') ?? '').slice(0, 80),
    expires,
    ...(seats ? { seats: Number(seats) } : {}),
    brand: {
      name: (opt('brand-name') ?? provider).slice(0, 80),
      ...(accent ? { accent } : {}),
      ...(logo ? { logo } : {}),
    },
  };
  const code = await issue(licence);
  list.push(licence);
  save();
  console.log(`Licence ${id} for ${licence.provider}, valid to ${expires}.`);
  console.log(
    `Access code (shown once, give it to the provider):\n\n  ${code}\n`,
  );
} else if (command === 'renew') {
  const licence = find(opt('id'));
  if (licence.revoked) fail(`${licence.id} is revoked; add a new licence.`);
  // From the current end while it runs, from today once it has lapsed, so
  // paid time is neither lost nor given twice.
  const from = licence.expires >= today() ? licence.expires : today();
  licence.expires = addMonths(from, months());
  save();
  console.log(`Renewed ${licence.id} to ${licence.expires}; same access code.`);
} else if (command === 'rotate') {
  const licence = find(opt('id'));
  const code = await issue(licence);
  save();
  console.log(`New access code for ${licence.id} (the old one stops working):`);
  console.log(`\n  ${code}\n`);
} else if (command === 'revoke') {
  find(opt('id')).revoked = true;
  save();
  console.log(`Revoked ${opt('id')}. Its sessions end on the next request.`);
} else if (command === 'list') {
  if (!list.length) console.log('No licences yet.');
  for (const l of list)
    console.log(
      [
        l.id.padEnd(20),
        l.provider.padEnd(24),
        (l.cohort || '-').padEnd(16),
        `to ${l.expires}`,
        l.seats ? `${l.seats} seats` : 'no seat cap',
        l.revoked
          ? 'REVOKED'
          : Date.parse(l.expires + 'T23:59:59Z') < Date.now()
            ? 'ended'
            : 'active',
      ].join('  '),
    );
} else if (command === 'export') {
  // Pipe into: npx wrangler secret put ATLAS_LICENCES --config wrangler.private.jsonc
  process.stdout.write(JSON.stringify(list));
} else {
  fail(
    'Usage: node scripts/licence.mjs add|renew|list|revoke|rotate|export (see the header of this file)',
  );
}
