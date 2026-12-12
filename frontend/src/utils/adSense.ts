import { useSyncExternalStore } from 'react';
import type { AdPlacement } from '../services/advertisingApi';
import { normalizeAdSensePublisherId } from './adSensePublisher';

const CONSENT_KEY = 'codefab_advertising_consent';
const CONSENT_EVENT = 'codefab:advertising-consent';
const GOOGLE_VENDOR = 755;
const AD_PURPOSES = [2, 7, 9, 10];

type PurposeChoices = Record<number, boolean | undefined>;

interface TcfConsent {
  cmpStatus?: string;
  eventStatus?: string;
  gdprApplies?: boolean;
  tcString?: string;
  listenerId?: number;
  vendor?: { consents?: PurposeChoices; legitimateInterests?: PurposeChoices };
  purpose?: { consents?: PurposeChoices; legitimateInterests?: PurposeChoices };
}

type TcfApi = (
  command: 'addEventListener' | 'removeEventListener',
  version: 2,
  callback: (data: TcfConsent | undefined, success: boolean) => void,
  listenerId?: number,
) => void;

declare global {
  interface Window {
    adsbygoogle?: {
      push: (unit: Record<string, never>) => unknown;
      pauseAdRequests?: number;
    };
    __tcfapi?: TcfApi;
  }
}

const AD_FREE_STORAGE_KEY = 'codefab_ad_free';

export function isAdFreeSubscription(): boolean {
  if (typeof window === 'undefined') return false;
  if (document.documentElement.dataset.adFree === '1') return true;
  try {
    if (localStorage.getItem(AD_FREE_STORAGE_KEY) === '1') return true;
    const rawUser = localStorage.getItem('ctf_user');
    if (rawUser) {
      const parsed = JSON.parse(rawUser) as { ad_free?: boolean };
      if (parsed?.ad_free === true) return true;
    }
  } catch {
    return false;
  }
  return false;
}

export function syncAdFreeState(adFree: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (adFree) {
      localStorage.setItem(AD_FREE_STORAGE_KEY, '1');
    } else {
      localStorage.removeItem(AD_FREE_STORAGE_KEY);
    }
  } catch {
    // Ignore storage write failures.
  }

  if (adFree) {
    document.documentElement.dataset.adFree = '1';
    const emptyQueue: Record<string, never>[] & { pauseAdRequests?: number } = [];
    const adsQueue = (window.adsbygoogle ??= emptyQueue);
    adsQueue.pauseAdRequests = 1;
    document
      .querySelectorAll('ins.adsbygoogle, .google-auto-placed, [data-ad-slot]')
      .forEach((node) => node.remove());
  } else {
    delete document.documentElement.dataset.adFree;
    if (window.adsbygoogle) {
      window.adsbygoogle.pauseAdRequests = 0;
    }
  }
}

export const adSensePublisher = normalizeAdSensePublisherId(import.meta.env.VITE_ADSENSE_PUBLISHER_ID);
export const autoAdsMode = import.meta.env.VITE_ADSENSE_AUTO_ADS_ENABLED === 'true';

function realSlotId(value?: string): string | undefined {
  const id = value?.trim();
  return id && /^\d{10}$/.test(id) && !/^0+$/.test(id) ? id : undefined;
}

export const adSenseSlots: Record<AdPlacement, string | undefined> = {
  header: realSlotId(import.meta.env.VITE_ADSENSE_HEADER_SLOT_ID),
  sidebar: realSlotId(import.meta.env.VITE_ADSENSE_SIDEBAR_SLOT_ID),
  in_content: realSlotId(import.meta.env.VITE_ADSENSE_IN_CONTENT_SLOT_ID),
  footer: realSlotId(import.meta.env.VITE_ADSENSE_FOOTER_SLOT_ID),
};

export function isNativeApp(): boolean {
  return Boolean((window as Window & { Capacitor?: { isNativePlatform?: () => boolean } })
    .Capacitor?.isNativePlatform?.());
}

export function getCmpScriptUrl(): string | null {
  if (isAdFreeSubscription()) return null;
  if (!import.meta.env.PROD || import.meta.env.VITE_ADSENSE_ENABLED !== 'true' || !adSensePublisher || isNativeApp()) return null;
  if (!['codefab.xyz', 'www.codefab.xyz'].includes(window.location.hostname)) return null;
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return null;

  const configured: string | undefined = import.meta.env.VITE_ADSENSE_CMP_SCRIPT_URL?.trim();
  if (!configured) return null;
  try {
    const url = new URL(configured, window.location.origin);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

export type AdvertisingConsent = 'granted' | 'denied' | null;

export function getAdvertisingConsent(): AdvertisingConsent {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

export function setAdvertisingConsent(value: Exclude<AdvertisingConsent, null>): void {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

function subscribeAdvertisingConsent(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === CONSENT_KEY || event.key === null) onChange();
  };
  window.addEventListener(CONSENT_EVENT, onChange);
  window.addEventListener('storage', onStorage);
  window.addEventListener('pageshow', onChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange);
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('pageshow', onChange);
  };
}

export function useAdvertisingConsent(): AdvertisingConsent {
  return useSyncExternalStore(subscribeAdvertisingConsent, getAdvertisingConsent);
}

export function watchCmpConsent(scriptUrl: string, onConsent: (allowed: boolean) => void): () => void {
  advertisingDocumentPath = window.location.pathname;
  let registeredApi: TcfApi | undefined;
  let listenerId: number | undefined;
  let active = true;
  const callback = (data: TcfConsent | undefined, success: boolean) => {
    listenerId = data?.listenerId ?? listenerId;
    if (!active) {
      if (listenerId !== undefined) registeredApi?.('removeEventListener', 2, () => {}, listenerId);
      return;
    }
    if (!success || !data || data.cmpStatus === 'error') {
      onConsent(false);
      return;
    }
    if (data.cmpStatus !== 'loaded' || !['tcloaded', 'useractioncomplete'].includes(data.eventStatus ?? '')) return;

    const googleConsent = data.vendor?.consents?.[GOOGLE_VENDOR] === true;
    const googleInterest = data.vendor?.legitimateInterests?.[GOOGLE_VENDOR] === true;
    const purposeAllowed = (purpose: number) =>
      (googleConsent && data.purpose?.consents?.[purpose] === true) ||
      (googleInterest && data.purpose?.legitimateInterests?.[purpose] === true);
    onConsent(data.gdprApplies === false || (
      data.gdprApplies === true && Boolean(data.tcString) && googleConsent &&
      data.purpose?.consents?.[1] === true && AD_PURPOSES.every(purposeAllowed)
    ));
  };

  const register = () => {
    if (!window.__tcfapi) return;
    window.clearInterval(timer);
    registeredApi = window.__tcfapi;
    try {
      registeredApi('addEventListener', 2, callback);
    } catch {
      onConsent(false);
    }
  };
  const timer = window.setInterval(register, 200);
  const timeout = window.setTimeout(() => window.clearInterval(timer), 15000);
  if (!window.__tcfapi && !document.getElementById('codefab-advertising-cmp')) {
    const script = document.createElement('script');
    script.id = 'codefab-advertising-cmp';
    script.async = true;
    script.src = scriptUrl;
    document.head.appendChild(script);
  }
  register();

  return () => {
    active = false;
    window.clearInterval(timer);
    window.clearTimeout(timeout);
    if (listenerId !== undefined) registeredApi?.('removeEventListener', 2, () => {}, listenerId);
  };
}

let advertisingDocumentPath: string | undefined;
let adSenseDocumentPath: string | undefined;
let scriptReady: Promise<void> | undefined;

export function getAdvertisingDocumentPath(): string | undefined {
  return advertisingDocumentPath;
}

export function getAdSenseDocumentPath(): string | undefined {
  return adSenseDocumentPath;
}

export function loadAdSense(publisher: string, pathname: string): Promise<void> {
  if (isAdFreeSubscription()) {
    return Promise.reject(new Error('Ads disabled for active subscription'));
  }
  if (scriptReady) return scriptReady;
  adSenseDocumentPath = pathname;
  advertisingDocumentPath = pathname;
  const existing = document.querySelector<HTMLScriptElement>(
    'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]',
  );
  if (existing) {
    scriptReady = Promise.resolve();
    return scriptReady;
  }
  scriptReady = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.id = 'codefab-adsense';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.dataset.privacyTreatments = 'disablePersonalization';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(publisher)}`;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('AdSense script did not load'));
    document.head.appendChild(script);
  });
  return scriptReady;
}
