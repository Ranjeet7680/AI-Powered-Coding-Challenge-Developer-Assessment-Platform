import React, { useCallback, useEffect, useState } from 'react';
import {
  Camera,
  Mic,
  Clipboard,
  Bell,
  Maximize2,
  HardDrive,
  RefreshCw,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import {
  BrowserPermissionId,
  BrowserPermissionItem,
  BrowserPermissionState,
  queryBrowserPermissions,
  requestBrowserPermission,
} from '../../utils/browserPermissions';
import { useToast } from '../../context/useContexts';

interface BrowserPermissionsPanelProps {
  variant?: 'full' | 'compact';
  filterIds?: BrowserPermissionId[];
  onPermissionChange?: (items: BrowserPermissionItem[]) => void;
}

const ICONS: Record<BrowserPermissionId, React.ElementType> = {
  camera: Camera,
  microphone: Mic,
  clipboard: Clipboard,
  fullscreen: Maximize2,
  notifications: Bell,
  storage: HardDrive,
};

function statusBadge(state: BrowserPermissionState): {
  label: string;
  classes: string;
} {
  switch (state) {
    case 'granted':
      return {
        label: 'Allowed',
        classes: 'bg-[#4cc38a]/10 text-[#4cc38a] border-[#4cc38a]/25',
      };
    case 'denied':
      return {
        label: 'Blocked',
        classes: 'bg-[#e5484d]/10 text-[#e5484d] border-[#e5484d]/25',
      };
    case 'prompt':
      return {
        label: 'Ask / Ready',
        classes: 'bg-[#e5a00d]/10 text-[#e5a00d] border-[#e5a00d]/25',
      };
    default:
      return {
        label: 'Unavailable',
        classes: 'bg-white/[0.04] text-[#85858b] border-white/[0.08]',
      };
  }
}

export const BrowserPermissionsPanel: React.FC<BrowserPermissionsPanelProps> = ({
  variant = 'full',
  filterIds,
  onPermissionChange,
}) => {
  const { showToast } = useToast();
  const [items, setItems] = useState<BrowserPermissionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<BrowserPermissionId | null>(null);
  const [inlineNotice, setInlineNotice] = useState<string | null>(null);

  const applyPermissions = useCallback(
    (next: BrowserPermissionItem[]) => {
      const filtered = filterIds ? next.filter((item) => filterIds.includes(item.id)) : next;
      setItems(filtered);
      onPermissionChange?.(filtered);
    },
    [filterIds, onPermissionChange],
  );

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const next = await queryBrowserPermissions();
      applyPermissions(next);
    } finally {
      setLoading(false);
    }
  }, [applyPermissions]);

  useEffect(() => {
    let cancelled = false;
    void queryBrowserPermissions()
      .then((next) => {
        if (!cancelled) {
          applyPermissions(next);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [applyPermissions]);

  const handleRequest = async (item: BrowserPermissionItem) => {
    setBusyId(item.id);
    setInlineNotice(null);
    try {
      const result = await requestBrowserPermission(item.id);
      if (result.ok) {
        showToast(result.message, 'success');
      } else {
        setInlineNotice(result.message);
        showToast(result.message, result.state === 'denied' ? 'error' : 'info');
      }
      await refresh();
    } finally {
      setBusyId(null);
    }
  };

  const hasDenied = items.some((item) => item.state === 'denied');
  const isCompact = variant === 'compact';

  return (
    <div
      className={
        isCompact
          ? 'rounded-xl border border-white/[0.08] bg-[#141415] p-3 space-y-2.5'
          : 'rounded-xl border border-white/[0.08] bg-[#19191b] p-5 space-y-4'
      }
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#222225] border border-white/[0.08] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#e5a00d]" strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-medium text-[#ededed]">
              {isCompact ? 'Browser permission check' : 'Browser permissions & device access'}
            </h3>
            <p className="text-xs text-[#85858b] mt-0.5 leading-relaxed">
              {isCompact
                ? 'Verify camera, fullscreen, and clipboard access before starting.'
                : 'Inspect and grant browser permissions used across CodeFab exams, code sharing, and IDE alerts.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void refresh()}
          disabled={loading}
          title="Refresh browser permission status"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/[0.08] bg-[#222225] hover:bg-white/[0.06] disabled:opacity-50 text-xs font-medium text-[#a1a1a6] hover:text-[#ededed] transition-colors shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} strokeWidth={1.5} />
          {!isCompact && <span>Refresh</span>}
        </button>
      </div>

      {inlineNotice && (
        <div className="rounded-lg border border-[#e5a00d]/25 bg-[#e5a00d]/10 px-3 py-2 text-xs text-[#ededed] flex items-start gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-[#e5a00d] shrink-0 mt-0.5" strokeWidth={1.5} />
          <span>{inlineNotice}</span>
        </div>
      )}

      <div className={isCompact ? 'space-y-1.5' : 'divide-y divide-white/[0.06] rounded-lg border border-white/[0.07] bg-[#141415]'}>
        {items.map((item) => {
          const Icon = ICONS[item.id];
          const badge = statusBadge(item.state);
          const isBusy = busyId === item.id;
          const actionLabel =
            item.id === 'fullscreen'
              ? item.state === 'granted'
                ? 'Exit test'
                : 'Test'
              : item.state === 'granted'
                ? 'Re-verify'
                : 'Allow';

          return (
            <div
              key={item.id}
              className={
                isCompact
                  ? 'flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-[#19191b] px-2.5 py-2'
                  : 'flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5'
              }
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <Icon className="w-4 h-4 text-[#a1a1a6] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-medium text-[#ededed]">{item.label}</span>
                    <span
                      className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[11px] font-medium ${badge.classes}`}
                    >
                      {badge.label}
                    </span>
                    {!isCompact && (
                      <span className="text-[11px] text-[#85858b]">Used for: {item.requiredFor}</span>
                    )}
                  </div>
                  {!isCompact && (
                    <p className="text-xs text-[#85858b] mt-0.5 leading-relaxed">
                      {item.note || item.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {item.canRequest ? (
                  <button
                    type="button"
                    disabled={isBusy || loading}
                    onClick={() => void handleRequest(item)}
                    className={
                      item.state === 'granted'
                        ? 'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-white/[0.08] bg-[#222225] hover:bg-white/[0.06] disabled:opacity-50 text-xs font-medium text-[#a1a1a6] hover:text-[#ededed] transition-colors'
                        : 'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#ededed] hover:bg-white disabled:opacity-50 text-[#141415] text-xs font-medium transition-colors'
                    }
                  >
                    {item.state === 'granted' && (
                      <CheckCircle2 className="w-3 h-3 text-[#4cc38a]" strokeWidth={1.75} />
                    )}
                    <span>{isBusy ? 'Checking...' : actionLabel}</span>
                  </button>
                ) : (
                  <span className="text-[11px] text-[#85858b] px-2">Not supported</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {hasDenied && (
        <div className="rounded-lg border border-white/[0.08] bg-[#141415] p-3 text-xs text-[#a1a1a6] space-y-1">
          <div className="flex items-center gap-1.5 font-medium text-[#ededed]">
            <Lock className="w-3.5 h-3.5 text-[#e5a00d]" strokeWidth={1.5} />
            <span>How to unblock a denied browser permission</span>
          </div>
          <p className="text-[#85858b] leading-relaxed">
            Click the site-info / lock icon next to <code className="text-[#ededed]">www.codefab.xyz</code> in
            your browser address bar, switch the blocked permission to <strong className="text-[#ededed]">Allow</strong>,
            and click Refresh above.
          </p>
        </div>
      )}
    </div>
  );
};
