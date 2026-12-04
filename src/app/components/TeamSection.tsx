"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "./LanguageContext";
import { subscribeToScroll } from "./scroll";

export default function TeamSection() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    return subscribeToScroll((scrollY) => {
      const shouldShow = scrollY > 200;
      setShowBackToTop((current) => current === shouldShow ? current : shouldShow);
    });
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section id="team-section" className="team-section">
        <div className="team-container">
          <div className="team-content">
            <div className="team-text">
              <h2 className="team-title">
                Team<br />
                <span className="team-title-bold">Cymurghs</span>
              </h2>
              <div className="team-subtitle">
                <span>{t.team.forEveryone}</span>
                <span className="team-bullet">•</span>
                <span>{t.team.robotics}</span>
              </div>
              <p className="team-description">
                {t.team.description}
              </p>
            </div>
            <div className="team-graphic">
              <Image
                src="/cymurghs.png"
                alt="Cymurghs Logo"
                width={572}
                height={593}
                className="team-logo"
              />
            </div>
          </div>
        </div>
        {showBackToTop && (
          <div className="side-label right">
            <button onClick={scrollToTop} className="back-to-top">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 15l-6-6-6 6" />
              </svg>
              <span className="back-to-top__text-full">{t.team.backToTop}</span>
              <span className="back-to-top__text-short">{t.team.top}</span>
            </button>
          </div>
        )}
      </section>
    </>
  );
}

