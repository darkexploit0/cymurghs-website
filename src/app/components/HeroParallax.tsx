"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { subscribeToScroll } from "./scroll";

export default function HeroParallax({ children }: { children: ReactNode }) {
  const heroSectionRef = useRef<HTMLDivElement>(null);

  useEffect(
    () =>
      subscribeToScroll((scrollY) => {
        const heroSection = heroSectionRef.current;
        if (!heroSection) return;

        heroSection.style.transform = `translate3d(0, ${scrollY * 0.5}px, 0)`;
        heroSection.style.opacity = `${Math.max(0, 1 - scrollY / window.innerHeight)}`;
      }),
    []
  );

  return (
    <div ref={heroSectionRef} className="home-hero">
      {children}
    </div>
  );
}
