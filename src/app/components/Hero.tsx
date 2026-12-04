"use client";

import { useLanguage } from "./LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <div className="hero-content">
      <h1 className="hero-text">
        {t.hero.titleLine1}<br />
        {t.hero.titleLine2}
      </h1>
      
      <p className="hero-description">
        {t.hero.description}
      </p>
      
      <div className="hero-buttons">
        <button className="btn-cta">{t.hero.cta1}</button>
        <button className="btn-cta">{t.hero.cta2}</button>
      </div>
    </div>
  );
}

