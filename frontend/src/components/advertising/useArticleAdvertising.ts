import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useContexts';
import { advertisingApi, type AdvertisingInventory } from '../../services/advertisingApi';
import {
  adSensePublisher, adSenseSlots, autoAdsMode, getAdSenseDocumentPath, getCmpScriptUrl, isAdFreeSubscription, isNativeApp,
  loadAdSense, useAdvertisingConsent, watchCmpConsent,
} from '../../utils/adSense';

export function useArticleAdvertising(hasArticle: boolean) {
  const { isLoading, token, user } = useAuth();
  const { pathname } = useLocation();
  const isSubscribedAdFree = Boolean(user?.ad_free) || isAdFreeSubscription();
  const eligible =
    hasArticle &&
    !isLoading &&
    !isSubscribedAdFree &&
    !token &&
    !user &&
    !isNativeApp() &&
    window.top === window.self;
  const [inventory, setInventory] = useState<AdvertisingInventory | null>(null);
  const consent = useAdvertisingConsent();

  useEffect(() => {
    if (!eligible) return;
    const controller = new AbortController();
    void advertisingApi.getInventory(controller.signal).then((next) => {
      if (!controller.signal.aborted) setInventory(next);
    }).catch(() => {
      if (!controller.signal.aborted) setInventory(null);
    });
    return () => controller.abort();
  }, [eligible, pathname]);

  const settings = eligible ? inventory?.settings : undefined;
  const hasGoogleAds = Boolean(settings && (autoAdsMode ? settings.auto_ads :
    Object.entries(adSenseSlots).some(([placement, id]) =>
      id && settings.placements[placement as keyof typeof adSenseSlots] &&
      !inventory?.sponsorships[placement as keyof typeof adSenseSlots],
    )));
  const cmpUrl = hasGoogleAds ? getCmpScriptUrl() : null;
  const cmpSession = useMemo(() => cmpUrl && consent === 'granted' ? { url: cmpUrl } : null, [cmpUrl, consent]);
  const [allowedSession, setAllowedSession] = useState<typeof cmpSession>(null);

  useEffect(() => {
    if (cmpSession) return watchCmpConsent(cmpSession.url, (allowed) => setAllowedSession(allowed ? cmpSession : null));
  }, [cmpSession]);

  const googleAllowed = cmpSession !== null && cmpSession === allowedSession;
  useEffect(() => {
    if (getAdSenseDocumentPath() === pathname && !googleAllowed) window.location.reload();
  }, [googleAllowed, pathname]);

  useEffect(() => {
    if (autoAdsMode && googleAllowed && adSensePublisher) {
      void loadAdSense(adSensePublisher, pathname).catch(() => {});
    }
  }, [googleAllowed, pathname]);

  return {
    inventory: eligible ? inventory : null,
    pathname,
    googleAllowed: googleAllowed && !autoAdsMode,
    showConsentPrompt: Boolean(cmpUrl) && consent === null,
  };
}
