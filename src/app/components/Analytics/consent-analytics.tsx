'use client';

import { useEffect, useState } from 'react';
import { GoogleAnalytics } from '@next/third-parties/google';

// Google Analytics parte SOLO dopo che il visitatore ha accettato i cookie nel
// banner CookieScript. Se rifiuta (o ritira il consenso) viene fermato e i suoi
// cookie vengono cancellati. Non rimettere <GoogleAnalytics> direttamente nel layout.

const CONSENT_EVENTS = [
  'CookieScriptLoaded',
  'CookieScriptAccept',
  'CookieScriptAcceptAll',
  'CookieScriptReject',
  'CookieScriptClose',
];

function hasAnalyticsConsent(): boolean {
  const raw = document.cookie
    .split('; ')
    .find((c) => c.startsWith('CookieScriptConsent='))
    ?.slice('CookieScriptConsent='.length);
  if (!raw) return false;

  try {
    const consent = JSON.parse(decodeURIComponent(raw));
    if (consent.action !== 'accept') return false;

    // Senza scelta per categoria, "accetta" vale per tutto. Se nel banner si
    // attivano le categorie, serve quella "performance" (le statistiche).
    const categories =
      typeof consent.categories === 'string'
        ? JSON.parse(consent.categories)
        : consent.categories;
    if (!Array.isArray(categories) || categories.length === 0) return true;
    return categories.includes('performance') || categories.includes('all');
  } catch {
    return false;
  }
}

function deleteAnalyticsCookies() {
  const names = document.cookie
    .split('; ')
    .map((c) => c.split('=')[0])
    .filter((name) => name === '_ga' || name.startsWith('_ga_'));

  // Analytics salva i cookie sul dominio principale: li cancelliamo su ogni livello.
  const parts = window.location.hostname.split('.');
  const domains = parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`);

  names.forEach((name) => {
    ['', ...domains].forEach((domain) => {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    });
  });
}

export default function ConsentAnalytics({ gaId }: { gaId: string }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const applyConsent = () => {
      const allowed = hasAnalyticsConsent();
      // Interruttore ufficiale di Google: ferma Analytics anche se è già caricato.
      (window as unknown as Record<string, unknown>)[`ga-disable-${gaId}`] = !allowed;
      if (allowed) {
        setEnabled(true);
      } else {
        deleteAnalyticsCookies();
      }
    };

    applyConsent();
    CONSENT_EVENTS.forEach((e) => window.addEventListener(e, applyConsent));
    return () =>
      CONSENT_EVENTS.forEach((e) => window.removeEventListener(e, applyConsent));
  }, [gaId]);

  return enabled ? <GoogleAnalytics gaId={gaId} /> : null;
}
