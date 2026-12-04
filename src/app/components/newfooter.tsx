"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Camera,
  Code,
  Play,
  Users,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { localizedPath } from "@/lib/site";

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/cymurghs/?hl=en",
    Icon: Camera,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCSktvl3F2j85QU-7_LKIjvw",
    Icon: Play,
  },
  { name: "GitHub", href: "https://github.com/Team7466", Icon: Code },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/cymurghs/?originalSubdomain=tr",
    Icon: Users,
  },
];

const footerCopy = {
  tr: {
    description:
      "Cymurghs FRC 7466 robot takımı; robotik, STEM ve toplumsal projeler.",
    explore: "Keşfet",
    community: "Topluluk",
    rights: "Tüm hakları saklıdır.",
  },
  en: {
    description:
      "Cymurghs FRC Team 7466 brings robotics and STEM to more young people.",
    explore: "Explore",
    community: "Community",
    rights: "All rights reserved.",
  },
  zh: {
    description: "Cymurghs FRC 7466 机器人团队，以机器人与 STEM 项目连接更多年轻人。",
    explore: "探索",
    community: "社区",
    rights: "保留所有权利。",
  },
} as const;

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const { lang, t } = useLanguage();
  const copy = footerCopy[lang];

  useEffect(() => {
    const element = footerRef.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const nextProgress =
        (viewportHeight - rect.top) / (viewportHeight - viewportHeight * 0.35);

      setProgress(Math.min(1, Math.max(0, nextProgress)));
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const groups = [
    {
      title: copy.explore,
      items: [
        { label: t.menu.home, href: localizedPath("/", lang) },
        { label: t.menu.about, href: localizedPath("/about", lang) },
        { label: t.menu.blog, href: localizedPath("/blog", lang) },
        { label: t.menu.caliper, href: localizedPath("/caliper", lang) },
        { label: t.menu.services, href: localizedPath("/services", lang) },
        { label: t.menu.awards, href: localizedPath("/awards", lang) },
        { label: t.menu.contact, href: localizedPath("/contact", lang) },
      ],
    },
    {
      title: copy.community,
      items: socials.map(({ name, href }) => ({ label: name, href, external: true })),
    },
  ];

  return (
    <section ref={footerRef} className="cym-footer__details w-full" aria-label={t.footer.navAria}>
      <div
        className="cym-footer__panel relative flex w-full flex-col justify-center overflow-hidden py-6 md:py-8"
        style={{
          opacity: 0.15 + progress * 0.85,
          transform: `translateY(${(1 - progress) * 60}px) scale(${0.96 + progress * 0.04})`,
          transition: "transform 0.1s linear, opacity 0.1s linear",
        }}
      >
        <div className="relative z-10 grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="animate-rise sm:col-span-2 md:col-span-1" style={{ animationDelay: "0ms" }}>
            <a href={localizedPath("/", lang)} className="inline-flex items-center gap-3 text-foreground">
              <Image
                src="/cymurghs.png"
                alt={t.footer.brandAlt}
                width={572}
                height={593}
                className="h-11 w-auto object-contain"
              />
              <span className="font-heading text-xl font-semibold tracking-tight">Cymurghs</span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {copy.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className="glass-social grid h-10 w-10 place-items-center rounded-full text-foreground/80 transition-all duration-300 hover:-translate-y-1 hover:text-foreground"
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          {groups.map(({ title, items }, groupIndex) => (
            <nav
              key={title}
              className="animate-rise"
              aria-label={title}
              style={{ animationDelay: `${(groupIndex + 1) * 90}ms` }}
            >
              <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
                {title}
              </h2>
              <ul className="mt-4 space-y-3">
                {items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target={"external" in item && item.external ? "_blank" : undefined}
                      rel={"external" in item && item.external ? "noreferrer" : undefined}
                      className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="relative z-10 mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {t.footer.copy}. {copy.rights}
          </p>
          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "auto"
                  : "smooth",
              })
            }
            className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            {t.team.backToTop}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}

