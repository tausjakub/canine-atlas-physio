'use client';
// "For course providers": the monthly plans from docs/BUSINESS-MODEL.md, shown in the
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
      name: e('Small group', 'Malá skupina'),
      price: '390 Kč',
      seats: e('up to 10 students', 'až 10 studentů'),
      points: [...shared, e('E-mail support', 'Podpora e-mailem')],
    },
    {
      name: e('Course', 'Kurz'),
      price: '790 Kč',
      seats: e('up to 30 students', 'až 30 studentů'),
      points: [
        ...shared,
        e('E-mail support and onboarding guide', 'Podpora a průvodce startem'),
      ],
    },
    {
      name: e('School', 'Škola'),
      price: '1 490 Kč',
      seats: e(
        'up to 100 students in several groups',
        'až 100 studentů v několika skupinách',
      ),
      points: [
        ...shared,
        e(
          'A separate code for each group',
          'Samostatný kód pro každou skupinu',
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
          'Everything in this demo stays free. Courses preparing for qualification 43-001-R and similar programmes can subscribe to a private, branded copy for each group, month by month, with access codes and an anonymous class dashboard.',
          'Vše v této ukázce zůstává zdarma. Kurzy připravující na kvalifikaci 43-001-R a podobné programy si mohou pro každou skupinu měsíčně předplatit soukromou kopii s vlastním označením, přístupovými kódy a anonymním přehledem skupiny.',
        )}
      </p>
      <div className="provider-plans">
        {plans.map((p) => (
          <article key={p.name}>
            <h2>{p.name}</h2>
            <p className="provider-price">
              {p.price}{' '}
              <small>{e('a month, excl. VAT', 'měsíčně, bez DPH')}</small>
            </p>
            <p className="muted">{p.seats}</p>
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
          'Indicative prices. Monthly subscription, cancel any time: access runs to the end of the paid month, so a course pays only while it runs. Paying for a year gives 12 months for the price of 10. Each student can use two devices. Instructors can try a free 30-day pilot for five students.',
          'Orientační ceny. Měsíční předplatné, lze kdykoli zrušit: přístup platí do konce zaplaceného měsíce, takže kurz platí jen po dobu, kdy běží. Při roční platbě je 12 měsíců za cenu 10. Každý student může používat dvě zařízení. Lektoři si mohou zdarma vyzkoušet 30denní pilot pro pět studentů.',
        )}
      </p>
      {href && (
        <a
          className="provider-request"
          href={href}
          target="_blank"
          rel="noreferrer"
        >
          {e(
            'Request a subscription or a pilot',
            'Požádat o předplatné nebo pilot',
          )}{' '}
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
