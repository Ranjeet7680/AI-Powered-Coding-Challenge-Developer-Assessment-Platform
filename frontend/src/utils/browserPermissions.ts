export type BrowserPermissionId =
  | 'camera'
  | 'microphone'
  | 'clipboard'
  | 'notifications'
  | 'fullscreen'
  | 'storage';

export type BrowserPermissionState = 'granted' | 'prompt' | 'denied' | 'unsupported';

export interface BrowserPermissionItem {
  id: BrowserPermissionId;
  label: string;
  description: string;
  requiredFor: string;
  state: BrowserPermissionState;
  canRequest: boolean;
  note?: string;
}

const SECURE_CONTEXT_REQUIRED_MSG =
  'Browser permissions require HTTPS (or localhost). Open CodeFab over HTTPS to grant access.';

function isSecureBrowserContext(): boolean {
  if (typeof window === 'undefined') return false;
  return window.isSecureContext;
}

async function safeQueryPermission(name: string): Promise<PermissionState | null> {
  if (typeof navigator === 'undefined' || !navigator.permissions?.query) {
    return null;
  }
  try {
    const status = await navigator.permissions.query({
      name: name as PermissionName,
    });
    return status.state;
  } catch {
    return null;
  }
}

function mapPermissionState(state: PermissionState | null, supported: boolean): BrowserPermissionState {
  if (!supported) return 'unsupported';
  if (state === 'granted' || state === 'denied' || state === 'prompt') {
    return state;
  }
  return 'prompt';
}

export async function queryBrowserPermissions(): Promise<BrowserPermissionItem[]> {
  const secure = isSecureBrowserContext();
  const hasMediaDevices =
    typeof navigator !== 'undefined' &&
    typeof navigator.mediaDevices?.getUserMedia === 'function';
  const hasClipboard =
    typeof navigator !== 'undefined' &&
    (typeof navigator.clipboard?.writeText === 'function' ||
      typeof navigator.clipboard?.readText === 'function');
  const hasNotifications = typeof window !== 'undefined' && 'Notification' in window;
  const hasFullscreen =
    typeof document !== 'undefined' &&
    Boolean(document.fullscreenEnabled && typeof document.documentElement?.requestFullscreen === 'function');
  const hasStorage =
    typeof navigator !== 'undefined' &&
    typeof navigator.storage?.persisted === 'function' &&
    typeof navigator.storage?.persist === 'function';

  const [camQuery, micQuery, clipWriteQuery, clipReadQuery] = await Promise.all([
    safeQueryPermission('camera'),
    safeQueryPermission('microphone'),
    safeQueryPermission('clipboard-write'),
    safeQueryPermission('clipboard-read'),
  ]);

  const cameraState = secure
    ? mapPermissionState(camQuery, hasMediaDevices)
    : hasMediaDevices
      ? 'denied'
      : 'unsupported';

  const micState = secure
    ? mapPermissionState(micQuery, hasMediaDevices)
    : hasMediaDevices
      ? 'denied'
      : 'unsupported';

  let clipboardState: BrowserPermissionState = 'unsupported';
  if (hasClipboard && secure) {
    if (clipWriteQuery === 'denied' || clipReadQuery === 'denied') {
      clipboardState = 'denied';
    } else if (clipWriteQuery === 'granted' && clipReadQuery === 'granted') {
      clipboardState = 'granted';
    } else if (clipWriteQuery === 'granted' && clipReadQuery === null) {
      clipboardState = 'granted';
    } else {
      clipboardState = 'prompt';
    }
  } else if (hasClipboard && !secure) {
    clipboardState = 'denied';
  }

  let notificationState: BrowserPermissionState = 'unsupported';
  if (hasNotifications) {
    const raw = Notification.permission;
    notificationState = raw === 'granted' ? 'granted' : raw === 'denied' ? 'denied' : 'prompt';
  }

  const fullscreenState: BrowserPermissionState = hasFullscreen
    ? document.fullscreenElement
      ? 'granted'
      : 'prompt'
    : 'unsupported';

  let storageState: BrowserPermissionState = 'unsupported';
  if (hasStorage && secure) {
    try {
      const persisted = await navigator.storage.persisted();
      storageState = persisted ? 'granted' : 'prompt';
    } catch {
      storageState = 'prompt';
    }
  } else if (hasStorage && !secure) {
    storageState = 'denied';
  }

  return [
    {
      id: 'camera',
      label: 'Camera (Webcam)',
      description: 'Required for final assessment proctoring and face-presence checks.',
      requiredFor: 'Exam Proctor',
      state: cameraState,
      canRequest: secure && hasMediaDevices,
      note: !secure ? SECURE_CONTEXT_REQUIRED_MSG : undefined,
    },
    {
      id: 'microphone',
      label: 'Microphone',
      description: 'Optional audio device check for spoken interview readiness.',
      requiredFor: 'Voice / Interview checks',
      state: micState,
      canRequest: secure && hasMediaDevices,
      note: !secure ? SECURE_CONTEXT_REQUIRED_MSG : undefined,
    },
    {
      id: 'clipboard',
      label: 'Clipboard (Copy & Paste)',
      description: 'Used to copy code snippets, share cards, and verification links cleanly.',
      requiredFor: 'Code Editor & Sharing',
      state: clipboardState,
      canRequest: secure && hasClipboard,
      note: !secure ? SECURE_CONTEXT_REQUIRED_MSG : undefined,
    },
    {
      id: 'fullscreen',
      label: 'Fullscreen Mode',
      description: 'Keeps proctored assessments focused without accidental tab switches.',
      requiredFor: 'Exam Proctor',
      state: fullscreenState,
      canRequest: hasFullscreen,
    },
    {
      id: 'notifications',
      label: 'Browser Notifications',
      description: 'Alerts for long-running judge runs, certificate issuance, and reminders.',
      requiredFor: 'Background Alerts',
      state: notificationState,
      canRequest: hasNotifications,
    },
    {
      id: 'storage',
      label: 'Persistent Storage',
      description: 'Helps prevent the browser from evicting unsaved workbench drafts and preferences.',
      requiredFor: 'Offline Draft Safety',
      state: storageState,
      canRequest: secure && hasStorage,
    },
  ];
}

export interface PermissionRequestOutcome {
  ok: boolean;
  state: BrowserPermissionState;
  message: string;
}

export async function requestBrowserPermission(
  id: BrowserPermissionId,
): Promise<PermissionRequestOutcome> {
  if (typeof window === 'undefined') {
    return { ok: false, state: 'unsupported', message: 'Browser environment unavailable.' };
  }

  try {
    switch (id) {
      case 'camera': {
        if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
          return { ok: false, state: 'unsupported', message: SECURE_CONTEXT_REQUIRED_MSG };
        }
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        stream.getTracks().forEach((track) => track.stop());
        return { ok: true, state: 'granted', message: 'Camera access granted and verified.' };
      }

      case 'microphone': {
        if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
          return { ok: false, state: 'unsupported', message: SECURE_CONTEXT_REQUIRED_MSG };
        }
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        stream.getTracks().forEach((track) => track.stop());
        return { ok: true, state: 'granted', message: 'Microphone access granted and verified.' };
      }

      case 'clipboard': {
        if (!window.isSecureContext || !navigator.clipboard) {
          return { ok: false, state: 'unsupported', message: SECURE_CONTEXT_REQUIRED_MSG };
        }
        if (navigator.clipboard.writeText) {
          await navigator.clipboard.writeText('https://www.codefab.xyz');
        }
        if (navigator.clipboard.readText) {
          try {
            await navigator.clipboard.readText();
          } catch {
            // Clipboard read can be blocked independently while write succeeds; treat write as partial success.
            return {
              ok: true,
              state: 'granted',
              message: 'Clipboard copy enabled. Allow clipboard paste in site settings if prompted.',
            };
          }
        }
        return { ok: true, state: 'granted', message: 'Clipboard read/write verified.' };
      }

      case 'notifications': {
        if (!('Notification' in window)) {
          return {
            ok: false,
            state: 'unsupported',
            message: 'Browser notifications are not supported on this device.',
          };
        }
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          return { ok: true, state: 'granted', message: 'Browser notifications enabled.' };
        }
        if (permission === 'denied') {
          return {
            ok: false,
            state: 'denied',
            message: 'Notifications are blocked in your browser site settings.',
          };
        }
        return { ok: false, state: 'prompt', message: 'Notification prompt dismissed.' };
      }

      case 'fullscreen': {
        if (!document.fullscreenEnabled || typeof document.documentElement?.requestFullscreen !== 'function') {
          return {
            ok: false,
            state: 'unsupported',
            message: 'Fullscreen API is blocked or unsupported in this browser.',
          };
        }
        if (document.fullscreenElement) {
          await document.exitFullscreen();
          return { ok: true, state: 'prompt', message: 'Exited fullscreen test mode.' };
        }
        await document.documentElement.requestFullscreen();
        return { ok: true, state: 'granted', message: 'Fullscreen permission verified.' };
      }

      case 'storage': {
        if (!window.isSecureContext || !navigator.storage?.persist) {
          return {
            ok: false,
            state: 'unsupported',
            message: 'Persistent storage API is unavailable in this browser.',
          };
        }
        const granted = await navigator.storage.persist();
        return granted
          ? { ok: true, state: 'granted', message: 'Persistent local storage granted.' }
          : {
              ok: false,
              state: 'prompt',
              message: 'Browser deferred persistent storage; bookmarking or installing helps.',
            };
      }
    }
  } catch (err) {
    const domErr = err as DOMException | undefined;
    const errName = domErr?.name ?? '';
    if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError' || errName === 'SecurityError') {
      return {
        ok: false,
        state: 'denied',
        message: 'Permission blocked by browser or site settings. Unlock it from the address bar.',
      };
    }
    if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
      return {
        ok: false,
        state: 'unsupported',
        message: 'No matching hardware device found on this machine.',
      };
    }
    return {
      ok: false,
      state: 'denied',
      message: domErr?.message || 'Unable to verify browser permission right now.',
    };
  }
}
