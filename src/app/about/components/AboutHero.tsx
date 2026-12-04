"use client";

import { RefObject } from "react";
import LightRays from "../../LightRays";
import ScrollIndicator from "../../components/ScrollIndicator";
import styles from "../about.module.css";
import TypewriterText from "./TypewriterText";
import { useLanguage } from "../../components/LanguageContext";
import { pageTranslations } from "../../components/pageTranslations";

type Props = {
  heroLayerRef: RefObject<HTMLDivElement | null>;
};

export default function AboutHero({ heroLayerRef }: Props) {
  const { lang } = useLanguage();
  const copy = pageTranslations[lang].about;
  return (
    <section className={styles.heroViewport} aria-labelledby="about-hero-title">
      <div ref={heroLayerRef} className={styles.hero}>
        <LightRays
          raysOrigin="top-center"
          raysColor="#FD7A1C"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <p className={styles.heroKicker}>{copy.heroKicker}</p>
          <h1 id="about-hero-title" className={styles.heroTitle}>
            {copy.heroTitle}
          </h1>
          <TypewriterText
            text={copy.heroText}
            speed={25}
            loop={false}
          />
        </div>

        <a className={styles.heroTransition} href="#about-story" aria-label={copy.transitionAria}>
          <span>{copy.transition}</span>
          <span className={styles.transitionTrack} aria-hidden="true">
            <span />
          </span>
          <small>05 SEC</small>
        </a>

        <ScrollIndicator targetId="about-story" />
      </div>
    </section>
  );
}
