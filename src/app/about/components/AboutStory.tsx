"use client";

import PixelStars from "../../components/starfooter";
import styles from "../about.module.css";
import { useLanguage } from "../../components/LanguageContext";
import { pageTranslations } from "../../components/pageTranslations";

export default function AboutStory() {
  const { lang } = useLanguage();
  const copy = pageTranslations[lang].about;
  return (
    <section
      id="about"
      className={styles.story}
      aria-labelledby="about-story-title"
      data-about-story
    >
      <PixelStars />
      <div className={styles.storyScrim} aria-hidden="true" />

      <div className={styles.storyContent}>
        <header className={styles.storyHeader}>
          <p className={styles.sectionEyebrow}>{copy.storyEyebrow}</p>
          <h2 id="about-story-title" className={styles.storyTitle}>
            {copy.storyTitle}
          </h2>
          <p className={styles.storyLead}>{copy.storyLead}</p>
        </header>

        <div className={styles.infoGrid}>
          <article className={styles.infoPanel}>
            <span className={styles.panelIndex}>01</span>
            <h3>{copy.visionTitle}</h3>
            <p>{copy.vision}</p>
          </article>

          <article className={styles.infoPanel}>
            <span className={styles.panelIndex}>02</span>
            <h3>{copy.missionTitle}</h3>
            <p>{copy.mission}</p>
          </article>
        </div>

        <section className={styles.editorialSection} aria-labelledby="what-we-do-title">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>{copy.whatEyebrow}</p>
            <h3 id="what-we-do-title">{copy.whatTitle}</h3>
          </div>
          <div className={styles.sectionCopy}>
            <p>{copy.whatText}</p>
            <p className={styles.teamNote}>{copy.teamNote}</p>
          </div>
        </section>

        <section className={styles.editorialSection} aria-labelledby="awards-title">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>{copy.awardsEyebrow}</p>
            <h3 id="awards-title">{copy.awardsTitle}</h3>
          </div>
          <div className={styles.awardsGrid}>
            {copy.awards.map((award, index) => (
              <article key={award.title} className={styles.awardItem}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h4>{award.title}</h4>
                <p>{award.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.editorialSection} aria-labelledby="values-title">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>{copy.valuesEyebrow}</p>
            <h3 id="values-title">{copy.valuesTitle}</h3>
          </div>
          <div className={styles.valuesGrid}>
            {copy.values.map((value, index) => (
              <article key={value.title} className={styles.valueItem}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h4>{value.title}</h4>
                  <p>{value.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <p className={styles.closingStatement}>
          {copy.closing}
        </p>
      </div>
    </section>
  );
}
