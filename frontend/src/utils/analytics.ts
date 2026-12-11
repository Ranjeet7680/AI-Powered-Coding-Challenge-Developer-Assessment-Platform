/**
 * Privacy-conscious GA4, Google Tag Manager & Google Ads conversion helper.
 * Reads tracking IDs from build-time env vars (VITE_GA_MEASUREMENT_ID,
 * VITE_GTM_ID, VITE_GOOGLE_ADS_ID), with a default GTM container for CodeFab.
 * Strips PII/code/secret keys before sending.
 */

export type AnalyticsConsentState = 'granted' | 'denied' | 'unset';

const CONSENT_STORAGE_KEY = 'codefab_analytics_consent';
const DEFAULT_GTM_ID = 'GTM-PB6PH9CW';
const SENSITIVE_PARAM_KEYS = new Set([
  'email',
  'password',
  'token',
  'jwt',
  'api_key',
  'gemini_api_key',
  'code',
  'source_code',
  'full_name',
  'phone',
  'address',
]);

export type CodeFabAnalyticsEvent =
  | 'page_view'
  | 'sign_up'
  | 'login'
  | 'challenge_started'
  | 'challenge_completed'
  | 'assessment_started'
  | 'assessment_completed'
  | 'certificate_viewed'
  | 'subscription_started'
  | 'purchase'
  | 'contact_form_submitted';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;
let lastTrackedPath = '';

export function getAnalyticsConsent(): AnalyticsConsentState {
  if (typeof window === 'undefined') return 'unset';
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw === 'granted' || raw === 'denied') return raw;
  } catch {
    // Ignore storage restriction
  }
  return 'unset';
}

export function setAnalyticsConsent(state: 'granted' | 'denied'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, state);
  } catch {
    // Ignore storage restriction
  }
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: state,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }
  if (state === 'granted') {
    initAnalytics();
  }
}

function getMeasurementIds() {
  const gaId = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || '';
  const gtmId = (import.meta.env.VITE_GTM_ID as string | undefined)?.trim() ?? DEFAULT_GTM_ID;
  const adsId = (import.meta.env.VITE_GOOGLE_ADS_ID as string | undefined)?.trim() || '';
  return { gaId, gtmId, adsId };
}

export function hasConfiguredAnalytics(): boolean {
  const { gaId, gtmId, adsId } = getMeasurementIds();
  return Boolean(gaId || gtmId || adsId);
}

export function initAnalytics(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined' || initialized) return;
  const { gaId, gtmId, adsId } = getMeasurementIds();
  if (!gaId && !gtmId && !adsId) return;
  if (getAnalyticsConsent() === 'denied') return;

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      window.dataLayer?.push(arguments);
    };
  }

  const consentState = getAnalyticsConsent() === 'granted' ? 'granted' : 'denied';
  window.gtag('consent', 'default', {
    analytics_storage: consentState,
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });

  if (gaId || adsId) {
    const primaryTagId = gaId || adsId;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryTagId)}`;
    document.head.appendChild(script);
    window.gtag('js', new Date());
    if (gaId) {
      window.gtag('config', gaId, { anonymize_ip: true, send_page_view: false });
    }
    if (adsId) {
      window.gtag('config', adsId);
    }
  }

  if (gtmId) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(gtmScript);
  }
}

function sanitizeParams(params: Record<string, unknown> = {}): Record<string, string | number | boolean> {
  const safe: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    const lower = key.toLowerCase();
    if (SENSITIVE_PARAM_KEYS.has(lower)) continue;
    if (typeof value === 'string') {
      if (value.includes('@')) continue; // strip email-like strings
      safe[key] = value.slice(0, 120);
    } else if (typeof value === 'number' || typeof value === 'boolean') {
      safe[key] = value;
    }
  }
  return safe;
}

export function trackEvent(
  eventName: CodeFabAnalyticsEvent,
  params: Record<string, unknown> = {}
): void {
  if (typeof window === 'undefined') return;
  if (getAnalyticsConsent() === 'denied') return;
  const { gaId, gtmId, adsId } = getMeasurementIds();
  if (!gaId && !gtmId && !adsId) return;

  initAnalytics();
  const payload = sanitizeParams(params);
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...payload });
  }
}

export function trackPageView(pathname: string, title?: string): void {
  if (typeof window === 'undefined') return;
  if (pathname === lastTrackedPath) return;
  lastTrackedPath = pathname;
  trackEvent('page_view', {
    page_path: pathname,
    page_title: title || (typeof document !== 'undefined' ? document.title : 'CodeFab'),
  });
}
