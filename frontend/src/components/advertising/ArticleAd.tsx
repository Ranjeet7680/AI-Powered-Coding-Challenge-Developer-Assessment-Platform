import type { AdPlacement } from '../../services/advertisingApi';
import { useAuth } from '../../context/useContexts';
import { adSensePublisher, adSenseSlots, isAdFreeSubscription } from '../../utils/adSense';
import { AdSenseUnit } from './AdSenseUnit';
import type { useArticleAdvertising } from './useArticleAdvertising';

interface ArticleAdProps {
  advertising: ReturnType<typeof useArticleAdvertising>;
  placement: AdPlacement;
}

export function ArticleAd({ advertising, placement }: ArticleAdProps) {
  const { user } = useAuth();
  const { inventory, googleAllowed, pathname } = advertising;
  if (user?.ad_free || isAdFreeSubscription() || !inventory?.settings.placements[placement]) return null;

  const sponsor = inventory.sponsorships[placement];
  if (sponsor) {
    return (
      <aside aria-label="Direct sponsorship" className="rounded-xl border border-white/[0.1] bg-[#19191b] p-5 text-left">
        <p className="text-xs font-medium text-[#a1a1a6]">Sponsored by {sponsor.sponsor_name}</p>
        <p className="mt-2 break-words text-base font-semibold text-[#ededed]">{sponsor.headline}</p>
        <p className="mt-1 break-words text-sm leading-relaxed text-[#a1a1a6]">{sponsor.description}</p>
        <a className="mt-3 inline-block text-sm font-medium text-[#e5a00d] underline underline-offset-4"
          href={sponsor.target_url} rel="sponsored noopener noreferrer" target="_blank">Visit sponsor</a>
      </aside>
    );
  }

  const slot = adSenseSlots[placement];
  return googleAllowed && adSensePublisher && slot ? (
    <AdSenseUnit key={`${pathname}:${slot}`} publisher={adSensePublisher} slot={slot} placement={placement} pathname={pathname} />
  ) : null;
}
