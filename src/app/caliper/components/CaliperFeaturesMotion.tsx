"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { subscribeToScroll } from "../../components/scroll";

export default function CaliperFeaturesMotion({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(
    () =>
      subscribeToScroll((scrollY) => {
        const section = sectionRef.current;
        if (!section) return;

        const progress = Math.max(0, Math.min(1, (scrollY - 220) / 420));
        const features = section.querySelectorAll<HTMLElement>("[data-caliper-feature]");

        features.forEach((feature, index) => {
          const baseOffset = index % 2 === 0 ? -180 : 180;
          feature.style.transform = `translate3d(${baseOffset * (1 - progress)}px, 0, 0)`;
          feature.style.opacity = `${0.25 + progress * 0.75}`;
        });
      }),
    []
  );

  return (
    <section ref={sectionRef} className="robot-features-section">
      {children}
    </section>
  );
}
