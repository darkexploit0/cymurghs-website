"use client";

import { useEffect, useState } from "react";
import styles from "../about.module.css";

type TypewriterTextProps = {
  text: string;
  speed?: number;
  deleteSpeed?: number;
  pauseDuration?: number;
  loop?: boolean;
  className?: string;
  showCursor?: boolean;
};

export default function TypewriterText({
  text,
  speed = 100,
  deleteSpeed = 50,
  pauseDuration = 2000,
  loop = true,
  className = "",
  showCursor = true,
}: TypewriterTextProps) {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => setReduceMotion(motionQuery.matches);

    syncMotionPreference();
    motionQuery.addEventListener("change", syncMotionPreference);

    return () => motionQuery.removeEventListener("change", syncMotionPreference);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setDisplayText(text);
      setIsDeleting(false);
      setIsPaused(false);
      return;
    }

    let timeout: ReturnType<typeof setTimeout> | undefined;

    if (isPaused) {
      timeout = setTimeout(() => {
        setIsPaused(false);
        if (loop) setIsDeleting(true);
      }, pauseDuration);
    } else if (isDeleting) {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(text.substring(0, displayText.length - 1));
        }, deleteSpeed);
      } else {
        setIsDeleting(false);
      }
    } else if (displayText.length < text.length) {
      timeout = setTimeout(() => {
        setDisplayText(text.substring(0, displayText.length + 1));
      }, speed);
    } else if (loop) {
      setIsPaused(true);
    }

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [
    deleteSpeed,
    displayText,
    isDeleting,
    isPaused,
    loop,
    pauseDuration,
    reduceMotion,
    speed,
    text,
  ]);

  return (
    <div className={`${styles.typewriter} ${className}`.trim()} data-typewriter-text>
      <span className={styles.srOnly}>{text}</span>
      <span aria-hidden="true">
        {displayText}
        {showCursor && <span className={styles.typewriterCursor}>|</span>}
      </span>
    </div>
  );
}
