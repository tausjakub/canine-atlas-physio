'use client';
import { useEffect, useState } from 'react';
import type { Language } from './i18n';
export default function PrivateSession({ language }: { language: Language }) {
  const [enabled, setEnabled] = useState(false);
  // Cohort edition: which provider's licence this is and when it ends.
  const [licence, setLicence] = useState<{
    provider: string;
    expires: string;
  }>();
  useEffect(() => {
    const abort = new AbortController();
    fetch('/_auth/session', { signal: abort.signal, cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) return;
        const data = (await response.json()) as {
          authenticated?: unknown;
          licence?: { provider?: unknown; expires?: unknown };
        };
        if (data.authenticated === true) setEnabled(true);
        const l = data.licence;
        if (
          typeof l?.provider === 'string' &&
          typeof l.expires === 'string' &&
          /^\d{4}-\d{2}-\d{2}$/.test(l.expires)
        )
          setLicence({ provider: l.provider, expires: l.expires });
      })
      .catch(() => {});
    return () => abort.abort();
  }, []);
  const cs = language === 'cs';
  return enabled ? (
    <form method="post" action="/_auth/logout" className="private-session">
      {licence && (
        <small className="licence-note">
          {cs ? 'Licence' : 'Licensed to'} {licence.provider} ·{' '}
          {cs ? 'do' : 'until'}{' '}
          {new Date(licence.expires + 'T12:00:00Z').toLocaleDateString(
            cs ? 'cs-CZ' : 'en-GB',
            { day: 'numeric', month: 'short', year: 'numeric' },
          )}
        </small>
      )}
      <button className="private-logout" type="submit">
        {cs ? 'Odhlásit se' : 'Log out'}
      </button>
    </form>
  ) : null;
}
