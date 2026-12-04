"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageContext";
import { subscribeToScroll } from "./scroll";

const VIDEO_ID = "kEVAcYyrF9k";
const VIDEO_TITLE = "Team Cymurghs | 2021 Season Introduction Video";

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: string | HTMLElement,
        options: {
          videoId: string;
          width?: string | number;
          height?: string | number;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { data: number; target: YTPlayer }) => void;
          };
        }
      ) => YTPlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  getPlayerState: () => number;
}

type YTNamespace = NonNullable<Window["YT"]>;

const YT_PLAYING = 1;
const YT_PAUSED = 2;

let youtubeApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeAPI(): Promise<YTNamespace> {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (youtubeApiPromise) {
    return youtubeApiPromise;
  }

  youtubeApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const existingScript = document.getElementById(
      "youtube-iframe-api",
    ) as HTMLScriptElement | null;
    const script = existingScript ?? document.createElement("script");
    const previousReadyCallback = window.onYouTubeIframeAPIReady;
    let settled = false;
    let pollTimer: number | undefined;
    let timeoutTimer: number | undefined;

    const cleanup = () => {
      if (pollTimer !== undefined) window.clearInterval(pollTimer);
      if (timeoutTimer !== undefined) window.clearTimeout(timeoutTimer);
      script.removeEventListener("load", checkReady);
      script.removeEventListener("error", handleScriptError);
      if (window.onYouTubeIframeAPIReady === handleApiReady) {
        window.onYouTubeIframeAPIReady = previousReadyCallback;
      }
    };

    const checkReady = () => {
      const api = window.YT;
      if (!settled && api?.Player) {
        settled = true;
        cleanup();
        resolve(api);
      }
    };

    const handleApiReady = () => {
      try {
        previousReadyCallback?.();
      } finally {
        checkReady();
      }
    };

    const handleScriptError = () => {
      if (settled) return;
      settled = true;
      cleanup();
      if (!existingScript) script.remove();
      reject(new Error("YouTube IFrame API failed to load."));
    };

    script.addEventListener("load", checkReady, { once: true });
    script.addEventListener("error", handleScriptError, { once: true });
    window.onYouTubeIframeAPIReady = handleApiReady;

    if (!existingScript) {
      script.id = "youtube-iframe-api";
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.head.appendChild(script);
    }

    pollTimer = window.setInterval(checkReady, 50);
    timeoutTimer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      if (!existingScript) script.remove();
      reject(new Error("YouTube IFrame API did not become ready."));
    }, 15_000);

    checkReady();
  }).catch((error: unknown) => {
    youtubeApiPromise = null;
    throw error;
  });

  return youtubeApiPromise;
}

export default function VideoSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const [playerUnavailable, setPlayerUnavailable] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    return subscribeToScroll(() => {
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const sectionTop = rect.top;

      // Parallax: içerik scroll'dan daha yavaş hareket etsin (0.35 oranında gecikme)
      // Section viewport'a girerken içerik aşağıda kalır, scroll ile yukarı "yetişir"
      const maxParallax = viewportHeight * 0.4;
      const offset = Math.max(0, Math.min(sectionTop * 0.35, maxParallax));

      // Opacity: section görünür olurken fade-in (viewport ortasına geldikçe tam görünür)
      const opacityProgress = Math.max(
        0,
        Math.min(1, (viewportHeight * 0.6 - sectionTop) / (viewportHeight * 0.5))
      );

      // Scale: hafif zoom-in ile derinlik (0.92 → 1)
      const scaleProgress = Math.max(
        0,
        Math.min(1, (viewportHeight * 0.7 - sectionTop) / (viewportHeight * 0.6))
      );
      const content = contentRef.current;
      if (content) {
        content.style.transform = `translate3d(0, ${offset}px, 0) scale(${0.92 + scaleProgress * 0.08})`;
        content.style.opacity = `${opacityProgress}`;
      }
    });
  }, []);

  useEffect(() => {
    const container = playerContainerRef.current;
    if (!container) return;

    let mounted = true;

    loadYouTubeAPI()
      .then((YT) => {
        if (!mounted || !container) return;
        const player = new YT.Player("video-section-player", {
          videoId: VIDEO_ID,
          width: "100%",
          height: "100%",
          playerVars: {
            controls: 0,
            modestbranding: 1,
            rel: 0,
            showinfo: 0,
          },
          events: {
            onReady(event: { target: YTPlayer }) {
              if (mounted) {
                playerRef.current = event.target;
                setPlayerReady(true);
              }
            },
            onStateChange(event: { data: number }) {
              if (mounted) {
                setIsPlaying(event.data === YT_PLAYING);
              }
            },
          },
        });
      })
      .catch(() => {
        if (mounted) setPlayerUnavailable(true);
      });
    return () => {
      mounted = false;
      playerRef.current = null;
      setPlayerReady(false);
    };
  }, []);

  const togglePlayPause = useCallback(() => {
    const player = playerRef.current;
    if (!player || !playerReady) return;
    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  }, [isPlaying, playerReady]);

  return (
    <section
      ref={sectionRef}
      id="video-section"
      className="video-section"
      aria-label={t.video.sectionAria}
    >
      <div
        ref={contentRef}
        className="video-section__content"
        style={{ opacity: 0, transform: "translate3d(0, 0, 0) scale(0.92)" }}
      >
        <div className="video-section__wrapper">
          <div
            ref={playerContainerRef}
            className="video-section__player"
            id="video-section-player"
          />
          <button
            type="button"
            className="video-section__toggle"
            onClick={togglePlayPause}
            disabled={!playerReady}
            aria-label={isPlaying ? t.video.pause : t.video.play}
            title={isPlaying ? t.video.pause : t.video.play}
          >
            {isPlaying ? (
              <svg
                className="video-section__toggle-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg
                className="video-section__toggle-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M8 5v14l11-7L8 5z" />
              </svg>
            )}
          </button>
          {playerUnavailable ? (
            <a
              className="video-section__fallback"
              href={"https://www.youtube.com/watch?v=" + VIDEO_ID}
              target="_blank"
              rel="noopener noreferrer"
            >
              {VIDEO_TITLE} — YouTube’da aç
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}





