"use client";

import { Award, ArrowDown, ArrowUpRight, Medal, Trophy } from "lucide-react";
import MenuBar from "../MenuBar";
import Footer from "../components/Footer";
import { useLanguage } from "../components/LanguageContext";
import { pageTranslations } from "../components/pageTranslations";
import { localizedPath } from "@/lib/site";
import styles from "./awards.module.css";

const copy = {
  tr: {
    eyebrow: "CYMURGHS // ÖDÜLLER",
    title: ["Üreten", "ve iz bırakan", "bir takım."],
    intro: "Ödüller; mühendislikte, takım çalışmasında ve STEM’i daha erişilebilir kılma yolunda birlikte verdiğimiz emeğin bir parçası.",
    explore: "Ödülleri incele",
    index: "TAKIM 7466 · CYMURGHS",
    sectionEyebrow: "SEZON SEZON",
    sectionTitle: "FIRST sahnesindeki başarılar",
    sectionText: "Aşağıdaki sezon kayıtları FIRST etkinlik sonuçlarına dayanır. Finalistlikler ayrıca belirtilmiştir.",
    seasons: [
      { year: "2026", title: "FIRST Leadership Award Finalist", note: "Marmara Regional · finalist" },
      { year: "2022", title: "Regional Chairman’s Award", note: "Istanbul Regional · Championship Qualifying" },
      { year: "2021", title: "Regional Chairman’s Award", note: "FIRST Dean’s List Finalist · Excellence in Engineering Award" },
      { year: "2020", title: "Judges’ Award", note: "Istanbul Regional" },
      { year: "2019", title: "Judges’ Award", note: "FIRST Dean’s List Finalist · Istanbul Regional" },
    ],
    legacyEyebrow: "TAKIM TARİHÇESİ",
    legacyTitle: "Diğer ödül başlıkları",
    legacyText: "Takım tarihçemizde yer alan sezon dışı yarışma başarıları ve mühendislikte öne çıkan çalışmalar.",
    legacy: [
      { title: "Innovation in Control", note: "Turkish Off-Season 2018 · PID kontrol uygulaması" },
      { title: "Rookie All-Star", note: "Ankara Off-Season · Tuku 8246 ile ortak takım" },
    ],
    ctaEyebrow: "BİRLİKTE ÜRETMEYE DEVAM",
    ctaTitle: "Hikâyemizin tamamını keşfet.",
    ctaText: "Takımın yolculuğunu, değerlerini ve topluluk çalışmalarını yakından tanı.",
    cta: "Hakkımızda",
  },
  en: {
    eyebrow: "CYMURGHS // AWARDS",
    title: ["A team that", "builds and", "makes an impact."],
    intro: "Our awards reflect the work we do together in engineering, teamwork, and making STEM more accessible.",
    explore: "Explore our awards",
    index: "TEAM 7466 · CYMURGHS",
    sectionEyebrow: "SEASON BY SEASON",
    sectionTitle: "Recognitions at FIRST events",
    sectionText: "Season results below are based on FIRST event records. Finalist honors are identified separately.",
    seasons: [
      { year: "2026", title: "FIRST Leadership Award Finalist", note: "Marmara Regional · finalist" },
      { year: "2022", title: "Regional Chairman’s Award", note: "Istanbul Regional · Championship Qualifying" },
      { year: "2021", title: "Regional Chairman’s Award", note: "FIRST Dean’s List Finalist · Excellence in Engineering Award" },
      { year: "2020", title: "Judges’ Award", note: "Istanbul Regional" },
      { year: "2019", title: "Judges’ Award", note: "FIRST Dean’s List Finalist · Istanbul Regional" },
    ],
    legacyEyebrow: "TEAM HISTORY",
    legacyTitle: "Additional recognitions",
    legacyText: "Off-season competition achievements and engineering highlights recorded in the team’s history.",
    legacy: [
      { title: "Innovation in Control", note: "Turkish Off-Season 2018 · PID control implementation" },
      { title: "Rookie All-Star", note: "Ankara Off-Season · joint team with Tuku 8246" },
    ],
    ctaEyebrow: "KEEP BUILDING TOGETHER",
    ctaTitle: "Explore the rest of our story.",
    ctaText: "Get to know our journey, values, and community work.",
    cta: "About us",
  },
  zh: {
    eyebrow: "CYMURGHS // 奖项",
    title: ["持续创造，", "为社区", "带来影响。"],
    intro: "这些荣誉记录了我们在工程实践、团队协作以及提升 STEM 可及性方面的共同努力。",
    explore: "查看团队荣誉",
    index: "团队 7466 · CYMURGHS",
    sectionEyebrow: "逐赛季记录",
    sectionTitle: "FIRST 赛事荣誉",
    sectionText: "以下赛季成绩依据 FIRST 赛事记录整理；入围荣誉已单独标明。",
    seasons: [
      { year: "2026", title: "FIRST Leadership Award 入围", note: "Marmara Regional · Finalist" },
      { year: "2022", title: "Regional Chairman’s Award", note: "Istanbul Regional · Championship Qualifying" },
      { year: "2021", title: "Regional Chairman’s Award", note: "FIRST Dean’s List 入围 · Excellence in Engineering Award" },
      { year: "2020", title: "Judges’ Award", note: "Istanbul Regional" },
      { year: "2019", title: "Judges’ Award", note: "FIRST Dean’s List 入围 · Istanbul Regional" },
    ],
    legacyEyebrow: "团队历史",
    legacyTitle: "其他荣誉记录",
    legacyText: "团队历史中记录的季后赛成绩与工程实践亮点。",
    legacy: [
      { title: "Innovation in Control", note: "Turkish Off-Season 2018 · PID 控制应用" },
      { title: "Rookie All-Star", note: "Ankara Off-Season · 与 Tuku 8246 联合组队" },
    ],
    ctaEyebrow: "继续携手创造",
    ctaTitle: "了解我们的更多故事。",
    ctaText: "认识我们的团队历程、价值观与社区项目。",
    cta: "关于我们",
  },
} as const;

export default function AwardsPageContent() {
  const { lang } = useLanguage();
  const text = copy[lang];
  const categories = pageTranslations[lang].about.awards;

  return (
    <div className={styles.page}>
      <MenuBar />
      <main>
        <section className={styles.hero} aria-labelledby="awards-title">
          <div className={styles.grid} aria-hidden="true" />
          <div className={styles.heroInner}>
            <div>
              <p className={styles.eyebrow}>{text.eyebrow}</p>
              <h1 id="awards-title" className={styles.title}>
                {text.title.map((line, index) => <span key={line} className={index === 1 ? styles.accent : undefined}>{line}{index < text.title.length - 1 && <br />}</span>)}
              </h1>
              <p className={styles.lead}>{text.intro}</p>
              <a className={styles.heroLink} href="#season-awards">{text.explore}<ArrowDown aria-hidden="true" size={16} /></a>
            </div>
            <aside className={styles.heroAside}>
              <Trophy size={24} aria-hidden="true" />
              <strong>7466</strong>
              <span>{text.index}</span>
            </aside>
          </div>
          <div className={styles.heroFoot}><span>01 — 05</span><span /><span>EFFORT · INNOVATION · IMPACT</span></div>
        </section>

        <section id="season-awards" className={styles.section} aria-labelledby="season-title">
          <header className={styles.sectionHead}>
            <div><p className={styles.eyebrow}>{text.sectionEyebrow}</p><h2 id="season-title">{text.sectionTitle}</h2></div>
            <p>{text.sectionText}</p>
          </header>
          <div className={styles.timeline}>
            {text.seasons.map((item, index) => <article className={styles.timelineItem} key={item.year}>
              <div className={styles.year}><span>{item.year}</span><i aria-hidden="true" /></div>
              <div className={styles.timelineCard}>
                {index === 0 ? <Medal size={21} aria-hidden="true" /> : <Award size={21} aria-hidden="true" />}
                <div><h3>{item.title}</h3><p>{item.note}</p></div>
              </div>
            </article>)}
          </div>
        </section>

        <section className={styles.legacy} aria-labelledby="legacy-title">
          <div className={styles.sectionHead}>
            <div><p className={styles.eyebrow}>{text.legacyEyebrow}</p><h2 id="legacy-title">{text.legacyTitle}</h2></div>
            <p>{text.legacyText}</p>
          </div>
          <div className={styles.legacyGrid}>
            {text.legacy.map((item) => <article className={styles.legacyCard} key={item.title}><span><Award size={20} aria-hidden="true" /></span><h3>{item.title}</h3><p>{item.note}</p></article>)}
          </div>
          <div className={styles.categoryGrid}>
            {categories.map((item, index) => <article className={styles.category} key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
          <div className={styles.cta}>
            <div><p className={styles.eyebrow}>{text.ctaEyebrow}</p><h2>{text.ctaTitle}</h2><p>{text.ctaText}</p></div>
            <a href={localizedPath("/about", lang)}>{text.cta}<ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
