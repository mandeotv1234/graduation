import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface YouTubeMusicPlayerHandle {
  startPlayback: () => void;
}

interface YouTubeMusicPlayerProps {
  videoId: string;
}

interface YTPlayerInstance {
  playVideo: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      height: string | number;
      width: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No window'));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (apiPromise) {
    return apiPromise;
  }

  apiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const existingCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      existingCallback?.();
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        reject(new Error('YouTube IFrame API failed to initialize'));
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => reject(new Error('Failed to load YouTube IFrame API'));
      document.head.appendChild(script);
    }
  });

  return apiPromise;
}

/**
 * Invisible always-on YouTube background music player.
 * Uses a 200x200 off-screen iframe (never display:none/0x0) so Chromium/YouTube
 * reliably plays and loops audio on arrival and immediately upon first user gesture.
 */
export const YouTubeMusicPlayer = forwardRef<
  YouTubeMusicPlayerHandle,
  YouTubeMusicPlayerProps
>(function YouTubeMusicPlayer({ videoId }, ref) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const isPlayingRef = useRef(false);
  const wantPlayRef = useRef(true);

  const attemptUnmutedPlay = () => {
    const player = playerRef.current;
    if (!player) return;
    try {
      player.unMute();
      player.setVolume(80);
      player.playVideo();
    } catch {
      // Ignore if player is still initializing
    }
  };

  useImperativeHandle(ref, () => ({
    startPlayback() {
      wantPlayRef.current = true;
      attemptUnmutedPlay();
    },
  }));

  useEffect(() => {
    let disposed = false;

    const handleFirstGesture = () => {
      wantPlayRef.current = true;
      if (!isPlayingRef.current) {
        attemptUnmutedPlay();
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { passive: true });

    loadYouTubeIframeApi()
      .then((YT) => {
        if (disposed || !hostRef.current) return;
        const mountNode = document.createElement('div');
        hostRef.current.innerHTML = '';
        hostRef.current.appendChild(mountNode);

        playerRef.current = new YT.Player(mountNode, {
          width: 200,
          height: 200,
          videoId,
          playerVars: {
            autoplay: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            loop: 1,
            modestbranding: 1,
            playsinline: 1,
            playlist: videoId,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (disposed) return;
              if (wantPlayRef.current) {
                try {
                  event.target.unMute();
                  event.target.setVolume(80);
                  event.target.playVideo();
                } catch {
                  // Will start cleanly on the first user gesture (e.g. clicking Mở Thiệp)
                }
              }
            },
            onStateChange: (event) => {
              if (disposed) return;
              if (event.data === YT.PlayerState.PLAYING) {
                isPlayingRef.current = true;
              } else if (event.data === YT.PlayerState.ENDED) {
                isPlayingRef.current = false;
                try {
                  event.target.seekTo(0, true);
                  event.target.playVideo();
                } catch {
                  // Ignore seek errors
                }
              }
            },
          },
        });
      })
      .catch(() => {
        // Offline or blocked YouTube script fallback: fail silently without breaking UI
      });

    return () => {
      disposed = true;
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore destroy errors
        }
        playerRef.current = null;
      }
    };
  }, [videoId]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      data-testid="youtube-music-host"
      data-video-id={videoId}
      className="pointer-events-none fixed -top-[9999px] -left-[9999px] h-[200px] w-[200px] overflow-hidden opacity-0"
    />
  );
});
