'use client';
// "For course providers": the plans from docs/BUSINESS-MODEL.md, shown in the
// public demo only (?view=providers). The request button appears when the
// build sets ATLAS_SALES_CONTACT (an e-mail address or an https link).
import { ArrowUpRight, Check } from 'lucide-react';
import { type Language } from './i18n';

/** mailto: or https: link from the build-time contact, or null. */
export function contactHref(contact: string | undefined, cs: boolean) {
  if (!contact) return null;
  if (/^https:\/\/[^\s"'<>]+$/.test(contact)) return contact;
  if (/^[^\s@"'<>]+@[^\s@"'<>]+\.[a-z]{2,}$/i.test(contact))
    return `mailto:${contact}?subject=${encodeURIComponent(
      cs
        ? 'Licence Canine Atlas pro kurz'
        : 'Canine Atlas licence for a course',
    )}`;
  return null;
}

type Plan = {
  name: string;
  price: string;
  term: string;
  seats: string;
  points: string[];
};

export default function Providers({ language }: { language: Language }) {
  const cs = language === 'cs',
    e = (en: string, c: string) => (cs ? c : en);
  const href = contactHref(process.env.NEXT_PUBLIC_SALES_CONTACT, cs);
  const shared = [
    e(
      'Private, branded instance with your name and colours',
      'Soukromá instance s vaším názvem a barvami',
    ),
    e(
      'Access code per group, seat limit and end date',
      'Přístupový kód pro skupinu, limit míst a datum konce',
    ),
    e(
      'Class dashboard: anonymous spotter results of the group',
      'Přehled skupiny: anonymní výsledky poznávačky',
    ),
    e(
      'Content kept up to date with the 43-001-R standard',
      'Obsah průběžně sladěný se standardem 43-001-R',
    ),
  ];
  const plans: Plan[] = [
    {
      name: e('Cohort S', 'Skupina S'),
      price: '4 900 Kč',
      term: e('6 months', '6 měsíců'),
      seats: e('up to 15 students', 'až 15 studentů'),
      points: [...shared, e('E-mail support', 'Podpora e-mailem')],
    },
    {
      name: e('Cohort M', 'Skupina M'),
      price: '9 900 Kč',
      term: e('12 months', '12 měsíců'),
      seats: e('up to 40 students', 'až 40 studentů'),
      points: [
        ...shared,
        e('E-mail support and onboarding guide', 'Podpora a průvodce startem'),
      ],
    },
    {
      name: e('Institution', 'Instituce'),
      price: '24 900 Kč',
      term: e('12 months', '12 měsíců'),
      seats: e(
        'unlimited groups, up to 150 students',
        'neomezeně skupin, až 150 studentů',
      ),
      points: [
        ...shared,
        e(
          'One custom topic module a year',
          'Jeden vlastní tematický modul ročně',
        ),
        e('Live onboarding session', 'Úvodní online školení'),
      ],
    },
  ];
  return (
    <section
      className="practical-page providers-page"
      aria-label={e('For course providers', 'Pro poskytovatele kurzů')}
    >
      <span className="eyebrow mint">
        {e('FOR COURSE PROVIDERS', 'PRO POSKYTOVATELE KURZŮ')}
      </span>
      <h1>
        {e('Give your group its own atlas', 'Dejte své skupině vlastní atlas')}
      </h1>
      <p className="muted">
        {e(
          'Everything in this demo stays free. Courses preparing for qualification 43-001-R and similar programmes can license a private, branded copy for each group, with access codes and an anonymous class dashboard.',
          'Vše v této ukázce zůstává zdarma. Kurzy připravující na kvalifikaci 43-001-R a podobné programy si mohou pro každou skupinu pořídit soukromou kopii s vlastním označením, přístupovými kódy a anonymním přehledem skupiny.',
        )}
      </p>
      <div className="provider-plans">
        {plans.map((p) => (
          <article key={p.name}>
            <h2>{p.name}</h2>
            <p className="provider-price">
              {p.price} <small>{e('excl. VAT', 'bez DPH')}</small>
            </p>
            <p className="muted">
              {p.term} · {p.seats}
            </p>
            <ul>
              {p.points.map((x) => (
                <li key={x}>
                  <Check size={14} /> {x}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="muted">
        {e(
          'Indicative prices. A seat is one device; each student gets two. Add-ons: custom topic module 6 000 Kč, live onboarding 2 500 Kč. A free 30-day pilot with five seats is available for instructors.',
          'Orientační ceny. Místo je jedno zařízení, každý student má dvě. Doplňky: vlastní tematický modul 6 000 Kč, online školení 2 500 Kč. Pro lektory je k dispozici bezplatný 30denní pilot s pěti místy.',
        )}
      </p>
      {href && (
        <a
          className="provider-request"
          href={href}
          target="_blank"
          rel="noreferrer"
        >
          {e('Request a licence or a pilot', 'Požádat o licenci nebo pilot')}{' '}
          <ArrowUpRight size={16} />
        </a>
      )}
      <p className="scope-note">
        {e(
          'The cohort edition stores no personal data: progress stays on each device and class results are anonymous and opt-in. It contains the same study aid as this demo, not clinical or treatment guidance.',
          'Edice pro skupiny neukládá osobní údaje: postup zůstává v zařízení a výsledky skupiny jsou anonymní a dobrovolné. Obsahuje stejnou studijní pomůcku jako tato ukázka, nikoli klinické ani léčebné pokyny.',
        )}
      </p>
    </section>
  );
}
