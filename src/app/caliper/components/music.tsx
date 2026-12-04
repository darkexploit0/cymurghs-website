"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../components/LanguageContext";
import { pageTranslations } from "../../components/pageTranslations";

const BACKGROUND_VOLUME = 0.12;

export default function BackgroundMusic() {
  const { lang } = useLanguage();
  const copy = pageTranslations[lang].caliper;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const player = audioRef.current;

    if (!player) return;

    let isMounted = true;

    const syncState = () => {
      if (!isMounted) return;

      setIsPlaying(!player.paused);
      setIsMuted(player.muted);
    };

    function removeUnlockListeners() {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
    }

    async function playAudio() {
      try {
        await player!.play();
        removeUnlockListeners();
      } catch {
        // Browsers may require the first user interaction before audible playback.
      } finally {
        syncState();
      }
    }

    function unlockAudio(event: Event) {
      const target = event.target;

      if (target instanceof Element && target.closest(".music-controls")) return;

      void playAudio();
    }

    player.addEventListener("play", syncState);
    player.addEventListener("pause", syncState);
    player.addEventListener("volumechange", syncState);
    player.volume = BACKGROUND_VOLUME;
    syncState();

    window.addEventListener("pointerdown", unlockAudio);
    window.addEventListener("keydown", unlockAudio);
    window.addEventListener("touchstart", unlockAudio, { passive: true });

    void playAudio();

    return () => {
      isMounted = false;
      removeUnlockListeners();
      player.removeEventListener("play", syncState);
      player.removeEventListener("pause", syncState);
      player.removeEventListener("volumechange", syncState);
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      if (!audio.paused) {
        audio.pause();
      } else {
        await audio.play();
      }
    } catch {
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !audio.muted;
  };

  return (
    <>
      <audio ref={audioRef} loop preload="auto" playsInline>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      <div className="music-controls" aria-label={copy.musicAria}>
        <button
          type="button"
          onClick={toggleMusic}
          className="music-toggle"
          aria-label={isPlaying ? copy.pauseMusic : copy.playMusic}
          aria-pressed={isPlaying}
        >
          {isPlaying ? (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={toggleMute}
          className="music-toggle mute-toggle"
          aria-label={isMuted ? copy.unmute : copy.mute}
          aria-pressed={isMuted}
        >
          {isMuted ? (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M11 5 6 9H2v6h4l5 4z" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          ) : (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M11 5 6 9H2v6h4l5 4z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            </svg>
          )}
        </button>
      </div>
    </>
  );
}

