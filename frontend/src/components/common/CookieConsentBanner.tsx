import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, X } from 'lucide-react';
import {
  getAnalyticsConsent,
  hasConfiguredAnalytics,
  setAnalyticsConsent,
} from '../../utils/analytics';

export const CookieConsentBanner: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(
    () => hasConfiguredAnalytics() && getAnalyticsConsent() === 'unset'
  );

  if (!visible) return null;

  const handleChoice = (choice: 'granted' | 'denied') => {
    setAnalyticsConsent(choice);
    setVisible(false);
  };

  return (
    <aside
      aria-label="Analytics privacy preference"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-50 rounded-xl border border-white/[0.12] bg-[#19191b]/95 backdrop-blur-md p-4 shadow-2xl no-print"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#4cc38a] shrink-0 mt-0.5" strokeWidth={1.5} />
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#ededed]">Privacy-respecting analytics</p>
            <p className="text-xs text-[#a1a1a6] leading-relaxed">
              CodeFab never tracks passwords, code, or API keys. Allow anonymous usage metrics to help improve platform performance?{' '}
              <Link to="/cookie-policy" className="text-[#e5a00d] hover:underline">
                Cookie policy
              </Link>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleChoice('denied')}
          aria-label="Dismiss analytics prompt"
          className="text-[#85858b] hover:text-[#ededed] p-1"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </div>
      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleChoice('denied')}
          className="px-3 h-8 rounded-lg text-xs font-medium text-[#a1a1a6] bg-[#222225] hover:text-[#ededed] border border-white/[0.08] transition-colors"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => handleChoice('granted')}
          className="px-3 h-8 rounded-lg text-xs font-medium text-[#141415] bg-[#ededed] hover:bg-white transition-colors"
        >
          Accept analytics
        </button>
      </div>
    </aside>
  );
};
