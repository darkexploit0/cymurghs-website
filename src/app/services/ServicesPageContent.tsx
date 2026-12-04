"use client";

import { ArrowDown, ArrowUpRight, BookOpen, Blocks, HeartHandshake, Lightbulb } from "lucide-react";
import MenuBar from "../MenuBar";
import Footer from "../components/Footer";
import { useLanguage } from "../components/LanguageContext";
import { localizedPath } from "@/lib/site";
import styles from "./services.module.css";

const content = {
  tr: {
    eyebrow: "CYMURGHS // HİZMETLER",
    title: ["Mühendisliği", "herkes için", "erişilebilir kılıyoruz."],
    description: "FRC deneyimimizi robotik, STEM ve FIRST çalışmalarına dönüştürüyor; gençlerin fikirlerini deneyerek öğrenebileceği alanlar açıyoruz.",
    explore: "Çalışma alanlarımızı keşfet",
    index: "BİRLİKTE ÖĞREN, BİRLİKTE ÜRET",
    sectionEyebrow: "NE YAPIYORUZ?",
    sectionTitle: "Takımdan topluluğa",
    sectionDescription: "Türkiye’nin farklı şehirlerinden öğrencileri bir araya getiren takım deneyimimizi; eğitim, paylaşım ve dayanışma projeleriyle daha geniş topluluklarla buluşturuyoruz.",
    items: [
      { title: "Robotik eğitimleri", text: "Robotik ve mühendislik kavramlarını uygulamalı çalışmalarla tanıtıyor, gençleri fikirlerini çalışan sistemlere dönüştürmeye teşvik ediyoruz.", tag: "ÖĞREN · DENE · ÜRET" },
      { title: "STEM ve FIRST buluşmaları", text: "STEM, FIRST ve teknoloji üzerine konferanslar ve paylaşımlar düzenleyerek mühendislik yolculuğunu ve hayalleri somutlaştırma yollarını konuşuyoruz.", tag: "FİKİRDEN ETKİYE" },
      { title: "FLL takım mentorluğu", text: "FIRST LEGO League takımlarını robot tasarımı, programlama, takım çalışması ve FIRST değerleri yolculuklarında destekliyoruz.", tag: "BİLGİYİ PAYLAŞ" },
      { title: "Toplumsal erişim projeleri", text: "STEM’e erişimi artırmayı hedefleyen projeler geliştiriyor; farklı toplulukların teknoloji ve mühendislikle tanışmasına katkı sunuyoruz.", tag: "ROBOTİK HERKES İÇİN" },
    ],
    ctaEyebrow: "BİRLİKTE BİR ŞEYLER ÜRETELİM",
    ctaTitle: "Bir fikrin mi var?",
    ctaText: "Bir etkinlik, eğitim ya da topluluk projesi üzerine konuşmak için bize ulaş.",
    cta: "İletişime geç",
  },
  en: {
    eyebrow: "CYMURGHS // PROGRAMS",
    title: ["Making", "engineering", "accessible to all."],
    description: "We turn our FRC experience into robotics, STEM, and FIRST activities, creating space for young people to learn by building and experimenting.",
    explore: "Explore what we do",
    index: "LEARN TOGETHER, BUILD TOGETHER",
    sectionEyebrow: "WHAT WE DO",
    sectionTitle: "From team to community",
    sectionDescription: "We bring our experience as a student team spanning cities across Türkiye to wider communities through education, knowledge sharing, and outreach.",
    items: [
      { title: "Robotics workshops", text: "We introduce robotics and engineering through hands-on activities, encouraging young people to turn ideas into working systems.", tag: "LEARN · TRY · BUILD" },
      { title: "STEM and FIRST talks", text: "We host talks and knowledge-sharing sessions on STEM, FIRST, and technology, exploring engineering pathways and how ideas become real.", tag: "IDEAS INTO IMPACT" },
      { title: "FLL team mentoring", text: "We support FIRST LEGO League teams as they explore robot design, programming, teamwork, and FIRST values.", tag: "SHARE WHAT YOU KNOW" },
      { title: "Community outreach", text: "We create projects that aim to improve access to STEM and help more communities discover technology and engineering.", tag: "ROBOTICS FOR EVERYONE" },
    ],
    ctaEyebrow: "LET’S BUILD SOMETHING TOGETHER",
    ctaTitle: "Have an idea?",
    ctaText: "Get in touch to talk about an event, learning activity, or community project.",
    cta: "Contact us",
  },
  zh: {
    eyebrow: "CYMURGHS // 项目",
    title: ["让工程", "触手可及，", "人人皆可参与。"],
    description: "我们将 FRC 经验融入机器人、STEM 与 FIRST 活动，为年轻人创造动手实践、探索学习的机会。",
    explore: "了解我们的工作",
    index: "共同学习，共同创造",
    sectionEyebrow: "我们在做什么",
    sectionTitle: "从团队走向社区",
    sectionDescription: "我们通过教育、经验分享与社区项目，将跨越土耳其多座城市的学生团队经验带给更多人。",
    items: [
      { title: "机器人培训", text: "通过实践活动介绍机器人与工程，鼓励年轻人把想法变成可运行的系统。", tag: "学习 · 尝试 · 创造" },
      { title: "STEM 与 FIRST 分享", text: "围绕 STEM、FIRST 与科技举办讲座和交流，分享工程发展路径与创意实践。", tag: "让想法产生影响" },
      { title: "FLL 团队指导", text: "在 FIRST LEGO League 团队探索机器人设计、编程、团队协作和 FIRST 价值观的过程中提供支持。", tag: "分享知识" },
      { title: "社区项目", text: "开展旨在提升 STEM 可及性的项目，让更多社区接触科技与工程。", tag: "机器人属于每个人" },
    ],
    ctaEyebrow: "一起创造更多可能",
    ctaTitle: "你有一个想法吗？",
    ctaText: "欢迎联系我们，一起讨论活动、教育实践或社区项目。",
    cta: "联系我们",
  },
} as const;

const icons = [Blocks, Lightbulb, BookOpen, HeartHandshake];

export default function ServicesPageContent() {
  const { lang } = useLanguage();
  const copy = content[lang];

  return (
    <div className={styles.page}>
      <MenuBar />
      <main>
        <section className={styles.hero} aria-labelledby="services-title">
          <div className={styles.grid} aria-hidden="true" />
          <div className={styles.heroInner}>
            <div>
              <p className={styles.eyebrow}>{copy.eyebrow}</p>
              <h1 id="services-title" className={styles.title}>
                {copy.title.map((line, index) => <span key={line} className={index === 1 ? styles.accent : undefined}>{line}{index < copy.title.length - 1 && <br />}</span>)}
              </h1>
              <p className={styles.lead}>{copy.description}</p>
              <a className={styles.heroLink} href="#programs">{copy.explore}<ArrowDown aria-hidden="true" size={16} /></a>
            </div>
            <div className={styles.heroAside}>
              <span className={styles.pulse} aria-hidden="true" />
              <span>{copy.index}</span>
              <strong>7466</strong>
              <small>FIRST ROBOTICS COMPETITION</small>
            </div>
          </div>
          <div className={styles.heroFoot}><span>01 — 04</span><span /><span>CYMURGHS FRC TEAM</span></div>
        </section>

        <section id="programs" className={styles.programs} aria-labelledby="programs-title">
          <div className={styles.sectionHead}>
            <div><p className={styles.eyebrow}>{copy.sectionEyebrow}</p><h2 id="programs-title">{copy.sectionTitle}</h2></div>
            <p>{copy.sectionDescription}</p>
          </div>
          <div className={styles.cardGrid}>
            {copy.items.map((item, index) => {
              const Icon = icons[index];
              return <article className={styles.card} key={item.title}>
                <div className={styles.cardTop}><span>0{index + 1} / 04</span><Icon size={22} aria-hidden="true" /></div>
                <p className={styles.cardTag}>{item.tag}</p>
                <h3>{item.title}</h3>
                <p className={styles.cardText}>{item.text}</p>
                <span className={styles.cardRule} aria-hidden="true" />
              </article>;
            })}
          </div>
          <div className={styles.cta}>
            <div><p className={styles.eyebrow}>{copy.ctaEyebrow}</p><h2>{copy.ctaTitle}</h2><p className={styles.ctaText}>{copy.ctaText}</p></div>
            <a href={localizedPath("/contact", lang)}>{copy.cta}<ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
