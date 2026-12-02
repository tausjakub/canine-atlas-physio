# Business model

Status: proposal, December 2026. Prices are starting hypotheses to test with
the first providers, not market research.

## Launch blocker

Do not take money until the geometry licence is cleared. The dog meshes come
from MusculoskeletalDog (MIT), which credits a commercial leo3Dmodels model and
the dm_control dog. `RIGHTS-AND-ATTRIBUTION.md` ("Geometry provenance") lists
what to confirm. If redistribution in a paid browser app is not allowed, the
dog mesh (and the cat, rabbit, ferret and guinea pig meshes derived from it)
has to be replaced first. Everything below assumes this has been cleared.

## Customer and problem

**Who pays:** providers of courses that lead to the Czech NSK qualification
43-001-R (canine physiotherapy) and similar vet-nursing or animal-rehab
courses. Students use the atlas; the provider subscribes for as long as a
group is running.

**Their problem:** anatomy and movement are hard to teach from slides, students
revise alone between weekend modules, and instructors cannot see what the group
still gets wrong. Textbooks are expensive and are not in 3D or in Czech.

**Why us:** a bilingual (CZ/EN) 3D atlas mapped to the 58 criteria of the
standard, with simulations, condition articles, quizzes, a spotter with spaced
repetition, practical rehearsal stations and exam-day preparation, all in a
browser with nothing to install.

## Products

| | Free demo | Group subscription | School subscription |
|---|---|---|---|
| Who | anyone | one course group | a school or provider with several groups |
| Where | public GitHub Pages | provider's own branded instance | same, several groups |
| Access | open | access code per group, seat cap, paid-through date | as group, one code per group |
| Content | the full public atlas | same content, kept up to date for the standard | same |
| Branding | none | provider name, logo, accent colour | same |
| Class dashboard | none | anonymous spotter results for the cohort | per cohort |
| Instructor tools | quiz links, pins, handouts | same, results come back to the dashboard | same |
| Support | none | e-mail, onboarding guide | e-mail, one live onboarding session |

The free demo stays complete. It is the marketing channel: providers try it
with their students and buy when they want a private, branded group with
results, and pay only for the months a course runs. The owner's private edition (book library, Dorn course material,
personal plan) is never sold; the cohort edition is built without it.

## Pricing (hypotheses, CZK excluding VAT)

Monthly subscription per provider, cancel any time. Courses for 43-001-R run
for a few months, so a provider pays while a group is studying and stops
afterwards. Large one-off licences (the first draft had 4 900 to 24 900 CZK
up front) were dropped: too big a decision for a small course provider.

| Plan | Students | Devices (seats) | Per month | Per student a month |
|---|---|---|---|---|
| Small group | up to 10 | 20 | 390 | from 39 |
| Course | up to 30 | 60 | 790 | from 26 |
| School | up to 100, several groups | 200 | 1 490 | from 15 |

- Yearly payment: 12 months for the price of 10.
- Cancelling: access runs to the end of the paid month; the code then stops.
- Free pilot: 30 days for five students, for instructors.
- Example: a 20-student course running four months pays 4 x 790 = 3 160 CZK.

A seat is one device, so each student gets two (phone and laptop). A School
subscription is issued as one licence per group, with the seats split between
them.

How it works technically: a subscription is a licence whose end date is the
paid-through date. After each payment the owner runs
`node scripts/licence.mjs renew --id <id>` (one month by default,
`--months 12` for a yearly payment) and exports the licences to the Worker.
The access code stays the same. A lapsed subscription restarts from the day
of renewal, not from its old end date. There is no payment gateway yet:
invoices are paid by bank transfer and renewed by hand, which is fine for
the first few dozen providers.

How to test the prices: offer the Course plan to three to five providers with
the first two months free in exchange for feedback. If two of five keep paying
from the third month, keep the price; if none do, test 590.

## Costs and margin

- Hosting: one Cloudflare Worker with static assets. The free plan covers
  about 100 000 requests a day; the paid plan is about 5 USD a month. Every
  cohort shares one deployment, so hosting cost per cohort is close to zero.
- Variable cost per provider: issuing the code and branding (about 15
  minutes), a monthly invoice and renewal (a few minutes), and support.
- Fixed cost: content upkeep when the standard changes, the geometry licence
  (see the blocker), accounting.

At 10 providers on the Course plan for an average of five months a year the
revenue is about 39 500 CZK a year with hosting under 2 000 CZK. Recurring
revenue grows with providers that keep a group running all year (each is
about 9 500 CZK a year on the Course plan).

## Sales channel

1. The free demo carries a "For course providers" page (`?view=providers`)
   with the plans and a request button.
2. Direct contact with the providers listed for 43-001-R in the NSK register.
3. Instructor-led trial: a 30-day code for five students, no charge.

## How it is implemented

| Piece | Where |
|---|---|
| Cohort edition build (no library, Dorn material or personal plan) | `npm run build:cohort`; leak checks in `scripts/check-pages.mjs` |
| Subscriptions: one access code per group, paid-through date, seat cap, revocation | `security/gate.mjs` (`ATLAS_LICENCES`), seats in KV `ATLAS_SEATS` |
| Issuing codes and renewing after each payment | `node scripts/licence.mjs add / renew / list / revoke / rotate` |
| Branding per licence | the gate answers `/branding.json` from the licence |
| Class dashboard per cohort | `/_api/results` keeps one aggregate per licence |
| Licence shown to students (provider, end date) | `app/private-session.tsx` |
| Plans page in the public demo | `app/providers.tsx`, `?view=providers` |
| Tests | `scripts/validate-private.mjs` |

Operating steps are in `docs/PRIVATE-BRANCH.md` under "Cohort licences".

## Open decisions for the owner

- Clear the geometry licence (blocker).
- Set the sales contact for the request button: `ATLAS_SALES_CONTACT` at build
  time (an e-mail address or an https link). Without it the page shows the
  plans without a button.
- Company or sole-trader setup, invoicing and VAT. A payment gateway with
  automatic renewal (for example card subscriptions) is worth adding only
  once manual monthly invoicing takes too long.
- Individual students: the free demo already holds the whole atlas, so a
  personal subscription would need something the demo does not have. Not
  planned.
- Terms of use and a data-processing note: the cohort edition stores no
  personal data; the dashboard is anonymous and opt-in.
