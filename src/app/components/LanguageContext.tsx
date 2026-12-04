"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { localizedPath } from "@/lib/site";

export type Lang = "tr" | "en" | "zh";

type Dictionary = {
  menu: { home: string; about: string; blog: string; caliper: string; services: string; awards: string; contact: string; selectorAria: string; switchAria: string };
  hero: { titleLine1: string; titleLine2: string; description: string; cta1: string; cta2: string };
  team: { forEveryone: string; robotics: string; description: string; backToTop: string; top: string };
  scroll: { scrollDown: string };
  video: { sectionAria: string; play: string; pause: string };
  footer: { navAria: string; brandAlt: string; links: { href: string; label: string }[]; copy: string };
};

const DICTIONARY: Record<Lang, Dictionary> = {
  tr: {
    menu: {
      home: "Ana Sayfa",
      about: "Hakkımızda",
      blog: "Bloglar",
      caliper: "Caliper",
      services: "Hizmetler",
      awards: "Ödüller",
      contact: "İletişim",
      selectorAria: "Dil seçimi",
      switchAria: "Dili değiştir",
    },
    hero: {
      titleLine1: "FRC Robot Takımı 7466",
      titleLine2: "Cymurghs",
      description:
        "Türkiye'nin bağımsız FRC robot takımı Cymurghs 7466'nın robotik, STEM ve takım çalışmalarını keşfet.",
      cta1: "Neler Yapıyoruz",
      cta2: "Çalışmalarımız",
    },
    team: {
      forEveryone: "Herkes İçin",
      robotics: "Robotik",
      description:
        "FRC robot takımı 7466 Cymurghs olarak farklı şehirlerden öğrencileri robotik ve STEM etrafında buluşturuyoruz. Her sezon robot geliştiriyor; eğitim, konferans ve toplumsal erişim projeleriyle mühendisliği daha fazla gence ulaştırıyoruz.",
      backToTop: "BACK TO TOP",
      top: "TOP",
    },
    scroll: { scrollDown: "SCROLL DOWN" },
    video: {
      sectionAria: "Tanıtım videosu",
      play: "Videoyu oynat",
      pause: "Videoyu duraklat",
    },
    footer: {
      navAria: "Footer",
      brandAlt: "Cymurghs",
      links: [
        { href: "#home", label: "Ana Sayfa" },
        { href: "#about", label: "Hakkımızda" },
        { href: "/services", label: "Hizmetler" },
        { href: "/contact", label: "İletişim" },
      ],
      copy: "Team Cymurghs",
    },
  },
  en: {
    menu: {
      home: "Home",
      about: "About",
      blog: "Blog",
      caliper: "Caliper",
      services: "Services",
      awards: "Awards",
      contact: "Contact",
      selectorAria: "Language selector",
      switchAria: "Switch language",
    },
    hero: {
      titleLine1: "FRC Team 7466",
      titleLine2: "Cymurghs Robotics",
      description:
        "Discover Cymurghs, FRC robotics team 7466 from Türkiye, and our work in robotics, STEM education, and community outreach.",
      cta1: "What We Do",
      cta2: "Our Work",
    },
    team: {
      forEveryone: "For Everyone",
      robotics: "Robotics",
      description:
        "Cymurghs FRC Team 7466 brings students from different cities together through robotics and STEM. We build a new robot each season and run workshops, talks, and outreach projects that make engineering more accessible to young people.",
      backToTop: "BACK TO TOP",
      top: "TOP",
    },
    scroll: { scrollDown: "SCROLL DOWN" },
    video: {
      sectionAria: "Introduction video",
      play: "Play video",
      pause: "Pause video",
    },
    footer: {
      navAria: "Footer",
      brandAlt: "Cymurghs",
      links: [
        { href: "#home", label: "Home" },
        { href: "#about", label: "About" },
        { href: "/services", label: "Services" },
        { href: "/contact", label: "Contact" },
      ],
      copy: "Team Cymurghs",
    },
  },
  zh: {
    menu: {
      home: "首页",
      about: "关于我们",
      blog: "博客",
      caliper: "卡尺",
      services: "服务",
      awards: "奖项",
      contact: "联系",
      selectorAria: "语言选择",
      switchAria: "切换语言",
    },
    hero: {
      titleLine1: "FRC 机器人团队 7466",
      titleLine2: "Cymurghs Robotics",
      description:
        "了解来自土耳其的 Cymurghs FRC 机器人团队 7466，以及我们在机器人、STEM 教育和社区活动中的实践。",
      cta1: "我们的工作",
      cta2: "项目成果",
    },
    team: {
      forEveryone: "面向所有人",
      robotics: "机器人",
      description:
        "Cymurghs FRC 机器人团队 7466 汇聚不同城市的学生，共同开展机器人与 STEM 项目。我们每个赛季打造新机器人，并通过培训、讲座和社区活动，让更多年轻人接触工程。",
      backToTop: "返回顶部",
      top: "顶部",
    },
    scroll: { scrollDown: "向下滚动" },
    video: {
      sectionAria: "介绍视频",
      play: "播放视频",
      pause: "暂停视频",
    },
    footer: {
      navAria: "页脚",
      brandAlt: "Cymurghs",
      links: [
        { href: "#home", label: "首页" },
        { href: "#Caliper", label: "Caliper" },
        { href: "#about", label: "关于我们" },
        { href: "/services", label: "服务" },
        { href: "/contact", label: "联系" },
      ],
      copy: "Cymurghs 团队",
    },
  },
};

type LanguageContextValue = {
  lang: Lang;
  setLanguage: (next: Lang) => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
  initialLang = "tr",
}: {
  children: React.ReactNode;
  initialLang?: Lang;
}) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setLang(initialLang);
    const routeLocale = pathname.split("/")[1];
    const localeIsProvidedByRoute = routeLocale === "en" || routeLocale === "zh";
    if (initialLang !== "tr" || !localeIsProvidedByRoute) {
      document.documentElement.lang = initialLang;
    }
  }, [initialLang, pathname]);

  const setLanguage = (next: Lang) => {
    setLang(next);
    router.push(localizedPath(pathname, next));
  };

  const value = useMemo(
    () => ({
      lang,
      setLanguage,
      t: DICTIONARY[lang],
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}

