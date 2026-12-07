import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Lock,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  ShieldCheck,
} from 'lucide-react';
import { MLLessonItem } from '../../types';

interface InLMSVideoPlayerProps {
  lesson: Pick<
    MLLessonItem,
    'id' | 'order' | 'video_id' | 'video_url' | 'thumbnail_url' | 'title' | 'duration_label'
  >;
  isCompleted: boolean;
  isDL?: boolean;
  accentDot?: boolean;
  onVideoEnded: () => void;
  playerModeLabel?: string;
  seriesBadge?: string;
  badgeVariant?: 'lecture' | 'episode';
  autoPlay?: boolean;
  isTheater?: boolean;
  onToggleTheater?: () => void;
}

const SPEED_OPTIONS = [1, 1.25, 1.5, 2] as const;

function formatTimeSec(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (hrs > 0) {
    return `${hrs}:${mins.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
  }
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

export const InLMSVideoPlayer: React.FC<InLMSVideoPlayerProps> = ({
  lesson,
  isCompleted,
  isDL = false,
  accentDot,
  onVideoEnded,
  playerModeLabel = 'Locked classroom player',
  seriesBadge,
  badgeVariant = 'lecture',
  autoPlay = false,
  isTheater = false,
  onToggleTheater,
}) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(autoPlay);
  const [playerState, setPlayerState] = useState<number>(autoPlay ? 1 : -1);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);

  const sendCommand = useCallback((func: string, args: unknown[] = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      'https://www.youtube-nocookie.com'
    );
  }, []);

  // Subscribe to YouTube IFrame API events & track playerState / currentTime / ended (0)
  useEffect(() => {
    if (!isPlaying) return;

    const handleMessage = (event: MessageEvent) => {
      if (
        !event.origin.includes('youtube-nocookie.com') &&
        !event.origin.includes('youtube.com')
      ) {
        return;
      }
      if (typeof event.data !== 'string') return;
      try {
        const parsed = JSON.parse(event.data) as {
          event?: string;
          info?: { playerState?: number; currentTime?: number; playbackRate?: number };
          data?: number;
        };

        if (parsed.event === 'infoDelivery' && parsed.info) {
          if (typeof parsed.info.playerState === 'number') {
            setPlayerState(parsed.info.playerState);
            if (parsed.info.playerState === 0) {
              onVideoEnded();
            }
          }
          if (typeof parsed.info.currentTime === 'number') {
            setCurrentTime(parsed.info.currentTime);
          }
          if (typeof parsed.info.playbackRate === 'number') {
            setPlaybackRate(parsed.info.playbackRate);
          }
        } else if (parsed.event === 'onStateChange' && typeof parsed.data === 'number') {
          setPlayerState(parsed.data);
          if (parsed.data === 0) {
            onVideoEnded();
          }
        }
      } catch {
        // Ignore non-JSON control messages
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [isPlaying, onVideoEnded]);

  const handleIframeLoad = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: 'listening', id: lesson.video_id }),
      'https://www.youtube-nocookie.com'
    );
  };

  const handleTogglePlayPause = () => {
    if (playerState === 1) {
      sendCommand('pauseVideo');
      setPlayerState(2);
    } else {
      sendCommand('playVideo');
      setPlayerState(1);
    }
  };

  const handleSeekOffset = (deltaSeconds: number) => {
    const target = Math.max(0, currentTime + deltaSeconds);
    setCurrentTime(target);
    sendCommand('seekTo', [target, true]);
  };

  const handleSpeedChange = (speed: number) => {
    setPlaybackRate(speed);
    sendCommand('setPlaybackRate', [speed]);
  };

  const joiner = lesson.video_url.includes('?') ? '&' : '?';
  const originParam =
    typeof window !== 'undefined' ? `&origin=${encodeURIComponent(window.location.origin)}` : '';
  const embedSrc = `${lesson.video_url}${joiner}autoplay=1&enablejsapi=1&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1${originParam}`;
  const badgeText =
    seriesBadge ||
    `${badgeVariant === 'episode' ? 'Episode' : 'Lecture'} #${lesson.order} · ${lesson.duration_label}`;
  const streamTag =
    badgeVariant === 'episode' ? `CTF theater · #${lesson.order}` : `Classroom stream · #${lesson.order}`;

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      className="rounded-xl overflow-hidden bg-[#0f0f10] border border-white/[0.08]"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#0f0f10]">
        <AnimatePresence mode="wait">
          {!isPlaying ? (
            <motion.button
              key="poster"
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsPlaying(true)}
              className="relative w-full h-full group text-left block focus:outline-none"
              aria-label={`Play Lecture #${lesson.order}: ${lesson.title} inside LMS`}
            >
              {/* Darkened, softly blurred cover so bright slides never collide with white headline */}
              <img
                src={lesson.thumbnail_url}
                alt={lesson.title}
                className="w-full h-full object-cover opacity-25 blur-[2px] scale-105 group-hover:opacity-35 transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f10] via-[#141415]/80 to-[#0f0f10]/85" />

              {/* Top Bar Inside Cover */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#141415]/95 border border-white/[0.10] text-xs font-medium text-[#ededed] tabular-nums">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      (accentDot ?? isDL) ? 'bg-[#e5a00d]' : 'bg-[#ededed]/60'
                    }`}
                  />
                  {badgeText}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141415]/95 border border-white/[0.10] text-[11px] font-mono text-[#a1a1a6]">
                  <Lock className="w-3 h-3 text-[#4cc38a]" strokeWidth={1.5} />
                  {playerModeLabel}
                </span>
              </div>

              {/* Center Play Trigger */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center gap-3.5">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-[#ededed] text-[#141415] shadow-xl shadow-black/50 ring-4 ring-white/10 group-hover:bg-[#e5a00d] transition-colors"
                >
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" strokeWidth={1.5} />
                </motion.div>
                <div className="space-y-1.5 max-w-xl">
                  <div className="text-xs font-mono text-[#e5a00d] tracking-wide">
                    Stream inside classroom
                  </div>
                  <div className="text-sm sm:text-lg font-semibold text-[#ededed] line-clamp-2 drop-shadow-sm">
                    {lesson.title}
                  </div>
                </div>
              </div>

              {/* Bottom Readiness Strip */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-[#a1a1a6] px-3 py-2 rounded-lg bg-[#141415]/95 border border-white/[0.08]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#4cc38a]" strokeWidth={1.5} />
                  Privacy-enhanced classroom embed without external redirects
                </span>
                {isCompleted && (
                  <span className="inline-flex items-center gap-1 text-[#4cc38a] font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Watched
                  </span>
                )}
              </div>
            </motion.button>
          ) : (
            <motion.div
              key="stream"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="relative w-full h-full"
            >
              <iframe
                ref={iframeRef}
                key={lesson.video_id}
                src={embedSrc}
                title={lesson.title}
                onLoad={handleIframeLoad}
                className="w-full h-full"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowFullScreen
              />
              {/* Top shield masking YouTube channel header & top-right share/copy links so learners stay in-LMS */}
              <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-[#0f0f10]/95 via-[#0f0f10]/70 to-transparent px-3 flex items-center justify-between gap-2 select-none">
                <div className="flex items-center gap-2 min-w-0">
                  <motion.span
                    animate={{ opacity: [1, 0.35, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-1.5 h-1.5 rounded-full bg-[#4cc38a] shrink-0"
                  />
                  <span className="text-xs font-medium text-[#ededed] truncate">
                    {lesson.title}
                  </span>
                </div>
                <div
                  className="px-2.5 py-1 rounded-md bg-[#141415]/95 border border-white/[0.12] text-[11px] font-mono text-[#a1a1a6] flex items-center gap-1.5 shrink-0"
                  title="Playback locked inside LMS classroom"
                >
                  <Lock className="w-3 h-3 text-[#4cc38a]" strokeWidth={1.5} />
                  {streamTag}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Integrated LMS Playback Control Bar */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="px-3.5 py-2.5 bg-[#141415] border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs"
          >
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleTogglePlayPause}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#222225] hover:bg-[#2a2a2e] border border-white/[0.08] text-[#ededed] font-medium transition-colors"
            >
              {playerState === 1 ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#e5a00d]" strokeWidth={1.5} />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#4cc38a] fill-current" strokeWidth={1.5} />
                  <span>Play</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleSeekOffset(-10)}
              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md bg-[#19191b] hover:bg-[#222225] border border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed] font-mono transition-colors"
              title="Rewind 10 seconds"
            >
              <RotateCcw className="w-3 h-3" strokeWidth={1.5} />
              <span>10s</span>
            </button>
            <button
              type="button"
              onClick={() => handleSeekOffset(10)}
              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md bg-[#19191b] hover:bg-[#222225] border border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed] font-mono transition-colors"
              title="Forward 10 seconds"
            >
              <span>10s</span>
              <RotateCw className="w-3 h-3" strokeWidth={1.5} />
            </button>
            <span className="hidden sm:inline-block pl-2 font-mono text-[11px] text-[#85858b] tabular-nums">
              {formatTimeSec(currentTime)} / {lesson.duration_label}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="inline-flex items-center gap-0.5 p-0.5 rounded-md bg-[#19191b] border border-white/[0.08] font-mono">
              {SPEED_OPTIONS.map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => handleSpeedChange(spd)}
                  className={`px-2 py-1 rounded text-[11px] transition-colors tabular-nums ${
                    playbackRate === spd
                      ? 'bg-[#222225] text-[#e5a00d] font-medium'
                      : 'text-[#85858b] hover:text-[#ededed]'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
            {onToggleTheater && (
              <button
                type="button"
                onClick={onToggleTheater}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#19191b] hover:bg-[#222225] border border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed] transition-colors"
                title={isTheater ? 'Show course outline' : 'Expand theater mode'}
              >
                {isTheater ? (
                  <Minimize2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                )}
                <span className="hidden md:inline">{isTheater ? 'Show rail' : 'Theater'}</span>
              </button>
            )}
          </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
