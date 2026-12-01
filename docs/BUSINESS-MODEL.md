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
courses. Students use the atlas; the provider buys it for each cohort.

**Their problem:** anatomy and movement are hard to teach from slides, students
revise alone between weekend modules, and instructors cannot see what the group
still gets wrong. Textbooks are expensive and are not in 3D or in Czech.

**Why us:** a bilingual (CZ/EN) 3D atlas mapped to the 58 criteria of the
standard, with simulations, condition articles, quizzes, a spotter with spaced
repetition, practical rehearsal stations and exam-day preparation, all in a
browser with nothing to install.

## Products

| | Free demo | Cohort licence | Institution licence |
|---|---|---|---|
| Who | anyone | one course group | a school or provider with several groups |
| Where | public GitHub Pages | provider's own branded instance | same, unlimited cohorts |
| Access | open | access code per cohort, seat cap, end date | as cohort, one code per group |
| Content | the full public atlas | same content, kept up to date for the standard | same, plus one custom topic module a year |
| Branding | none | provider name, logo, accent colour | same |
| Class dashboard | none | anonymous spotter results for the cohort | per cohort |
| Instructor tools | quiz links, pins, handouts | same, results come back to the dashboard | same |
| Support | none | e-mail, onboarding guide | e-mail, one live onboarding session |

The free demo stays complete. It is the marketing channel: providers try it
with their students and buy when they want a private, branded group with
results. The owner's private edition (book library, Dorn course material,
personal plan) is never sold; the cohort edition is built without it.

## Pricing (hypotheses, CZK excluding VAT)

| Plan | Seats | Term | Price | Per student |
|---|---|---|---|---|
| Cohort S | up to 15 students (30 devices) | 6 months | 4 900 | about 330 |
| Cohort M | up to 40 students (80 devices) | 12 months | 9 900 | about 250 |
| Institution | unlimited cohorts, up to 150 students | 12 months | 24 900 | about 170 |
| Add-on: custom topic module | | | 6 000 | |
| Add-on: live onboarding (90 min) | | | 2 500 | |

A seat is one device, so each student gets two (phone and laptop). Renewal for
the next cohort is a new code; old codes stop working on their end date.

How to test the prices: offer Cohort M to three to five providers at the list
price with a 30 % founding discount for a written testimonial and feedback.
If two of five accept, keep the price; if none do, test 6 900.

## Costs and margin

- Hosting: one Cloudflare Worker with static assets. The free plan covers
  about 100 000 requests a day; the paid plan is about 5 USD a month. Every
  cohort shares one deployment, so hosting cost per cohort is close to zero.
- Variable cost per cohort: issuing the code and branding (about 15 minutes)
  and support.
- Fixed cost: content upkeep when the standard changes, the geometry licence
  (see the blocker), accounting.

At 10 Cohort M licences a year the revenue is about 99 000 CZK with hosting
under 2 000 CZK.

## Sales channel

1. The free demo carries a "For course providers" page (`?view=providers`)
   with the plans and a request button.
2. Direct contact with the providers listed for 43-001-R in the NSK register.
3. Instructor-led trial: a 30-day cohort code with five seats, no charge.

## How it is implemented

| Piece | Where |
|---|---|
| Cohort edition build (no library, Dorn material or personal plan) | `npm run build:cohort`; leak checks in `scripts/check-pages.mjs` |
| Licences: one access code per cohort, end date, seat cap, revocation | `security/gate.mjs` (`ATLAS_LICENCES`), seats in KV `ATLAS_SEATS` |
| Issuing and managing codes | `node scripts/licence.mjs add / list / revoke / rotate` |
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
- Company or sole-trader setup, invoicing and VAT.
- Terms of use and a data-processing note: the cohort edition stores no
  personal data; the dashboard is anonymous and opt-in.
