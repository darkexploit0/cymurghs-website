"use client";

import { useEffect, useRef, type ReactNode } from "react";
import MenuBar from "../../MenuBar";
import Footer from "../../components/Footer";
import { subscribeToScroll } from "../../components/scroll";
import AboutHero from "./AboutHero";
import styles from "../about.module.css";

export default function AboutPageShell({ children }: { children: ReactNode }) {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLElement>(null);

  useEffect(
    () =>
      subscribeToScroll((scrollY) => {
        const heroLayer = heroLayerRef.current;
        if (heroLayer) {
          const progress = Math.min(1, scrollY / Math.max(window.innerHeight, 1));
          heroLayer.style.transform = `translate3d(0, ${progress * 18}vh, 0) scale(${1 - progress * 0.035})`;
          heroLayer.style.opacity = `${Math.max(0, 1 - progress * 1.2)}`;
        }

        pageRef.current?.style.setProperty("--about-scroll", `${scrollY}px`);
      }),
    []
  );

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (window.scrollY > 16) return;

      storyRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    }, 5000);

    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div ref={pageRef} className={styles.page}>
      <MenuBar />
      <AboutHero heroLayerRef={heroLayerRef} />
      <main ref={storyRef} id="about-story" className={styles.storyAnchor}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
