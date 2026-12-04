"use client";

import {
  ArrowUpRight,
  Code,
  Camera,
  Users,
  Play,
  type LucideIcon,
} from "lucide-react";
import MenuBar from "../MenuBar";
import Footer from "../components/Footer";
import { useLanguage } from "../components/LanguageContext";
import styles from "./contact.module.css";

type ContactChannel = {
  icon: LucideIcon;
  name: string;
  category: string;
  description: string;
  action: string;
  href: string;
};

const content = {
  tr: {
    eyebrow: "CYMURGHS // İLETİŞİM",
    titleFirst: "Fikirler",
    titleSecond: "birlikte",
    titleThird: "hareket eder.",
    description:
      "Robotik, STEM ve gençlerin birlikte ürettiği projeler üzerine konuşalım. Öğrenci, mentor, eğitimci ya da kurum olarak bize ulaşabilirsin.",
    explore: "İletişim kanallarını keşfet",
    index: "TAKIMIN RİTMİ",
    number: "16",
    numberLabel: "şehir · tek takım",
    sectionEyebrow: "AÇIK KAPI, ORTAK HEDEF",
    sectionTitle: "Bize ulaşmanın yolu",
    sectionDescription:
      "Cymurghs’ü takip etmek, çalışmalarımızı görmek veya bir iş birliği başlatmak için sana en uygun kanalı seç.",
    channels: [
      {
        icon: Camera,
        name: "Instagram",
        category: "GÜNLÜK YAŞAM",
        description: "Takımın güncel çalışmalarını, etkinliklerini ve yolculuğunu takip et.",
        action: "Instagram’a git",
        href: "https://www.instagram.com/cymurghs/?hl=en",
      },
      {
        icon: Users,
        name: "LinkedIn",
        category: "İŞ BİRLİĞİ",
        description: "Takımımızı ve profesyonel çalışmalarımızı yakından tanı.",
        action: "LinkedIn’de buluşalım",
        href: "https://www.linkedin.com/company/cymurghs/?originalSubdomain=tr",
      },
      {
        icon: Play,
        name: "YouTube",
        category: "VİDEOLAR",
        description: "Robotlarımızı, sezonlarımızı ve takım hikâyemizi izle.",
        action: "YouTube kanalını aç",
        href: "https://www.youtube.com/channel/UCSktvl3F2j85QU-7_LKIjvw",
      },
      {
        icon: Code,
        name: "GitHub",
        category: "TEKNİK ÜRETİM",
        description: "Takımın teknik projelerine ve açık çalışmalarına göz at.",
        action: "GitHub profilini aç",
        href: "https://github.com/Team7466",
      },
    ],
    closing:
      "Türkiye’nin farklı şehirlerinden aynı hedefe yürüyen bir ekibiz.",
    closingLabel: "16 ŞEHİR · 1 TAKIM",
  },
  en: {
    eyebrow: "CYMURGHS // CONTACT",
    titleFirst: "Ideas",
    titleSecond: "move",
    titleThird: "together.",
    description:
      "Let’s talk robotics, STEM, and projects built by young people. Whether you’re a student, mentor, educator, or organization, we’d love to hear from you.",
    explore: "Explore contact channels",
    index: "THE TEAM’S RHYTHM",
    number: "16",
    numberLabel: "cities · one team",
    sectionEyebrow: "OPEN DOOR, SHARED GOAL",
    sectionTitle: "Find your way to us",
    sectionDescription:
      "Choose the channel that works for you to follow Cymurghs, see what we build, or start a conversation.",
    channels: [
      {
        icon: Camera,
        name: "Instagram",
        category: "DAY TO DAY",
        description: "Follow the team’s latest work, events, and journey.",
        action: "Visit Instagram",
        href: "https://www.instagram.com/cymurghs/?hl=en",
      },
      {
        icon: Users,
        name: "LinkedIn",
        category: "COLLABORATION",
        description: "Get to know our team and professional work.",
        action: "Connect on LinkedIn",
        href: "https://www.linkedin.com/company/cymurghs/?originalSubdomain=tr",
      },
      {
        icon: Play,
        name: "YouTube",
        category: "VIDEOS",
        description: "Watch our robots, seasons, and team stories.",
        action: "Visit our YouTube channel",
        href: "https://www.youtube.com/channel/UCSktvl3F2j85QU-7_LKIjvw",
      },
      {
        icon: Code,
        name: "GitHub",
        category: "BUILD IN PUBLIC",
        description: "Explore the team’s technical projects and open work.",
        action: "View our GitHub",
        href: "https://github.com/Team7466",
      },
    ],
    closing: "A team moving toward one goal from cities across Türkiye.",
    closingLabel: "16 CITIES · 1 TEAM",
  },
  zh: {
    eyebrow: "CYMURGHS // 联系我们",
    titleFirst: "让想法",
    titleSecond: "一起",
    titleThird: "向前。",
    description:
      "欢迎与我们交流机器人、STEM 教育和青年项目。无论你是学生、导师、教育工作者还是机构，我们都期待认识你。",
    explore: "查看联系渠道",
    index: "团队的节奏",
    number: "16",
    numberLabel: "座城市 · 一个团队",
    sectionEyebrow: "开放交流 · 共同目标",
    sectionTitle: "通过这些渠道找到我们",
    sectionDescription:
      "关注 Cymurghs、了解我们的项目，或开启合作交流。",
    channels: [
      {
        icon: Camera,
        name: "Instagram",
        category: "团队日常",
        description: "关注团队的最新工作、活动与成长历程。",
        action: "访问 Instagram",
        href: "https://www.instagram.com/cymurghs/?hl=en",
      },
      {
        icon: Users,
        name: "LinkedIn",
        category: "合作交流",
        description: "了解团队与我们的专业项目。",
        action: "在 LinkedIn 联系",
        href: "https://www.linkedin.com/company/cymurghs/?originalSubdomain=tr",
      },
      {
        icon: Play,
        name: "YouTube",
        category: "视频",
        description: "观看机器人、赛季记录与团队故事。",
        action: "访问 YouTube 频道",
        href: "https://www.youtube.com/channel/UCSktvl3F2j85QU-7_LKIjvw",
      },
      {
        icon: Code,
        name: "GitHub",
        category: "技术项目",
        description: "探索团队的技术项目与开源成果。",
        action: "查看 GitHub",
        href: "https://github.com/Team7466",
      },
    ],
    closing: "来自土耳其各地、朝着同一目标前进的团队。",
    closingLabel: "16 座城市 · 1 个团队",
  },
} as const;

export default function ContactPageContent() {
  const { lang } = useLanguage();
  const copy = content[lang];

  return (
    <div className={styles.page}>
      <MenuBar />

      <main>
        <section className={styles.hero} aria-labelledby="contact-title">
          <div className={styles.heroGrid} aria-hidden="true" />
          <div className={styles.heroGlow} aria-hidden="true" />

          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>{copy.eyebrow}</p>
              <h1 id="contact-title" className={styles.heroTitle}>
                {copy.titleFirst}
                <br />
                <span>{copy.titleSecond}</span>
                <br />
                {copy.titleThird}
              </h1>
              <p className={styles.heroDescription}>{copy.description}</p>
              <a className={styles.heroLink} href="#contact-channels">
                {copy.explore}
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>

            <aside className={styles.signalCard} aria-label={copy.index}>
              <div className={styles.signalTop}>
                <span className={styles.signalDot} />
                <span>{copy.index}</span>
              </div>
              <p className={styles.signalNumber}>{copy.number}</p>
              <p className={styles.signalLabel}>{copy.numberLabel}</p>
              <div className={styles.signalRule}>
                <span />
              </div>
              <p className={styles.signalNote}>CYMURGHS · FRC TEAM</p>
            </aside>
          </div>

          <div className={styles.heroFoot} aria-hidden="true">
            <span>01 — 04</span>
            <span />
            <span>SCROLL TO CONNECT</span>
          </div>
        </section>

        <section
          id="contact-channels"
          className={styles.channels}
          aria-labelledby="channels-title"
        >
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.eyebrow}>{copy.sectionEyebrow}</p>
              <h2 id="channels-title" className={styles.sectionTitle}>
                {copy.sectionTitle}
              </h2>
            </div>
            <p className={styles.sectionDescription}>{copy.sectionDescription}</p>
          </div>

          <div className={styles.channelGrid}>
            {copy.channels.map((channel, index) => {
              const Icon = channel.icon;

              return (
                <a
                  className={styles.channelCard}
                  href={channel.href}
                  key={channel.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className={styles.cardTop}>
                    <span className={styles.cardIndex}>
                      0{index + 1}
                    </span>
                    <ArrowUpRight aria-hidden="true" size={18} />
                  </div>
                  <Icon className={styles.channelIcon} aria-hidden="true" size={23} />
                  <p className={styles.channelCategory}>{channel.category}</p>
                  <h3 className={styles.channelName}>{channel.name}</h3>
                  <p className={styles.channelDescription}>
                    {channel.description}
                  </p>
                  <span className={styles.channelAction}>
                    {channel.action}
                    <span aria-hidden="true">↗</span>
                  </span>
                </a>
              );
            })}
          </div>

          <div className={styles.closing}>
            <span className={styles.closingLabel}>{copy.closingLabel}</span>
            <p>{copy.closing}</p>
            <span className={styles.closingMark} aria-hidden="true">
              C.
            </span>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

